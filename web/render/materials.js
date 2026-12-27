// The materials: solid city stuff, wet ground, shop interiors, neon tube.
import * as THREE from 'three'
import * as G from './glsl.js'

// Tangent frame from screen derivatives, so nothing needs stored tangents.
const bump = /* glsl */`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p); vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 a = cross(dp2, n), b = cross(n, dp1);
  vec3 t = a * du1.x + b * du2.x, bt = a * du1.y + b * du2.y;
  float m = inversesqrt(max(max(dot(t, t), dot(bt, bt)), 1e-12));
  return mat3(t * m, bt * m, n);
}`
const head = 'precision highp float; precision highp sampler2DArray;'
export function solid(shared, extra = {}) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: { ...shared, uGlow: { value: 1 }, uTintAll: { value: new THREE.Color(1, 1, 1) }, uKey: { value: new THREE.Vector3() }, uKeyColor: { value: new THREE.Color(0, 0, 0) }, uFlame: { value: new THREE.Vector4() }, ...extra.uniforms },
    defines: extra.defines ?? {},
    side: extra.side ?? THREE.FrontSide,
    vertexShader: /* glsl */`
      in vec4 aMat; in vec4 aTint;
      out vec3 vP, vN; out vec2 vUv; flat out float vLayer; out vec3 vInfo; out vec4 vTint;
      #ifdef SWAY
      uniform float uTime;
      #endif
      void main() {
        #ifdef USE_INSTANCING
        mat4 m = modelMatrix * instanceMatrix;
        #else
        mat4 m = modelMatrix;
        #endif
        vec4 w = m * vec4(position, 1.);
        #ifdef SWAY
        w.xz += vec2(sin(uTime * 1.3 + w.x), cos(uTime * 1.1 + w.z)) * .025 * smoothstep(0., 2., position.y);
        #endif
        vP = w.xyz; vN = mat3(m) * normal; vUv = uv; vLayer = aMat.x; vInfo = aMat.yzw; vTint = aTint;
        #ifdef USE_INSTANCING_COLOR
        vTint.rgb *= instanceColor;
        #endif
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: head + G.noise + G.field + G.sky + G.texset + bump + G.shade + /* glsl */`
      in vec3 vP, vN; in vec2 vUv; flat in float vLayer; in vec3 vInfo; in vec4 vTint; out vec4 o;
      uniform float uGlow, uClip, uWet, uAwake; uniform vec3 uTintAll;
      #ifdef LAMP
      uniform vec3 uKey, uKeyColor; uniform vec4 uFlame;
      vec3 lamp(vec3 at, vec3 rgb, vec3 p, vec3 n, vec3 v, vec3 albedo, float rough, float metal) {
        vec3 l = at - p; float d2 = dot(l, l); l /= sqrt(d2); vec3 h = normalize(l + v), f0 = mix(vec3(.04), albedo, metal); float a = max(rough * rough, .02);
        vec3 fr = f0 + (1. - f0) * pow(1. - max(dot(v, h), 0.), 5.);
        return rgb / (.35 + d2) * max(dot(n, l), 0.) * (albedo * (1. - metal) + min(fr * ggx(max(dot(n, h), 0.), a) * .25, vec3(4.)));
      }
      #endif
      void main() {
        if (uClip > .5 && vP.y < .02) discard;
        vec3 ng = normalize(vN), v = normalize(cameraPosition - vP);
        vec3 tex = texture(uAlbedo, vec3(vUv, vLayer)).rgb;
        vec3 nr = texture(uNormal, vec3(vUv, vLayer)).rgb;
        vec2 t = nr.xy * 2. - 1.;
        vec3 n = normalize(cotangent(ng, vP, vUv) * vec3(t, sqrt(max(1. - dot(t, t), .05))));
        // Dirt gathers low on walls and streaks down from the top.
        float grime = vnoise(vec2(vP.x + vP.z, vP.y * .35) * 1.7) * .5 + vnoise(vec2(vP.x + vP.z, vP.y * .08) * 5.) * .5;
        vec3 albedo = tex * vTint.rgb * uTintAll * mix(.72, 1.12, grime);
        float rough = clamp(nr.z * vInfo.x, .06, 1.);
        // Rain sits on anything that faces up.
        float up = smoothstep(.6, .95, ng.y) * uWet;
        #ifdef DRY
        up = 0.;
        #endif
        float pool = up * smoothstep(.96, .995, ng.y) * smoothstep(.52, .74, vnoise(vP.xz * .7) + vnoise(vP.xz * 2.3) * .3 - .1);
        rough = mix(rough, .16, up * .45 + pool * .45); albedo *= 1. - .3 * up;
        n = normalize(mix(n, ng, pool * .8));
        float ao = vTint.a * mix(.55, 1., smoothstep(-.1, 1.4, vP.y));
        // Windows come on one at a time as the street wakes: their glow is stored below zero,
        // as how awake it has to be.
        float glow = vInfo.z;
        if (glow < 0.) { glow = smoothstep(-glow, -glow + .03, uAwake); albedo *= mix(.05, .6, glow); rough = .2; glow *= 1.05 + .5 * vnoise(vP.xy * 1.3 + vP.z); }
        vec3 c = shadeSurface(vP, n, ng, v, albedo, rough, vInfo.y, ao);
        // Standing water up on the roofs holds a little of the sky.
        c += uSkyUp * (pool * .22 + up * .12) * (.35 + pow(1. - max(dot(n, v), 0.), 2.) * 2.2);
        c += tex * vTint.rgb * glow * uGlow;
        #ifdef LAMP
        c += lamp(uKey, uKeyColor, vP, n, v, albedo, rough, vInfo.y) * ao + lamp(uFlame.xyz, vec3(1., .5, .22) * uFlame.w, vP, n, v, albedo, rough, vInfo.y);
        #endif
        o = vec4(fogged(c, vP), 1.);
      }`
  })
}

// The street. Planar reflections, sharper where water has pooled, dragged long by the
// roughness of the asphalt between.
export function ground(shared) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: { ...shared, uPaths: { value: null }, uPathOn: { value: 0 }, uPathTint: { value: new THREE.Vector3(1, 1, 1) }, uPathSize: { value: new THREE.Vector2(26, 16) } },
    vertexShader: /* glsl */`in vec4 aMat; in vec4 aTint; in vec2 aTile; out vec2 vTile; out vec3 vP; out vec3 vN; out vec2 vUv; flat out float vLayer; out float vWater; out vec4 vTint;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vUv = uv; vLayer = aMat.x; vWater = aMat.w; vTint = aTint; vTile = aTile; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: head + G.noise + G.field + G.sky + G.texset + bump + G.shade + /* glsl */`
      in vec3 vP; in vec3 vN; in vec2 vUv; flat in float vLayer; in float vWater; in vec4 vTint; out vec4 o;
      in vec2 vTile; uniform sampler2D uPaths; uniform float uPathOn; uniform vec3 uPathTint; uniform vec2 uPathSize;
      uniform sampler2D uMirror; uniform mat4 uMirrorMatrix; uniform float uClip, uWet;
      // Rings where drops land.
      vec2 rings(vec2 p, float t) {
        vec2 sum = vec2(0.);
        for (int k = 0; k < 2; k++) {
          vec2 q = p * (k == 0 ? 1.6 : 2.3) + float(k) * 7.3, i = floor(q), f = fract(q) - .5;
          float h = hash21(i), a = fract(t * (.8 + h * .5) + h * 9.);
          vec2 c = f - (vec2(hash21(i + 3.1), hash21(i + 8.7)) - .5) * .5;
          float d = length(c), r = a * .42;
          sum += normalize(c + 1e-4) * sin((d - r) * 60.) * exp(-abs(d - r) * 34.) * (1. - a);
        }
        return sum;
      }
      void main() {
        if (uClip > .5) discard;
        vec3 ng = normalize(vN), v = normalize(cameraPosition - vP);
        vec3 tex = texture(uAlbedo, vec3(vUv, vLayer)).rgb, nr = texture(uNormal, vec3(vUv, vLayer)).rgb;
        vec2 t = nr.xy * 2. - 1.;
        vec3 n = normalize(cotangent(ng, vP, vUv) * vec3(t * 1.1, 1.));
        float low = vnoise(vP.xz * .22 + 4.) * .6 + vnoise(vP.xz * .9) * .3 + vnoise(vP.xz * 3.1) * .1;
        float pool = smoothstep(.47, .6, low + (tex.r - .3) * -.22 + uRain * .07) * step(.6, ng.y);
        float rough = mix(.36 + nr.z * .22, .045, pool);
        vec2 ring = uRain > .02 ? rings(vP.xz, uTime) * smoothstep(0., .35, uRain) : vec2(0.);
        if (vWater > .5) {
          pool = 1.; rough = .1; tex = vec3(.02, .03, .045);
          vec2 q = vP.xz; float a = uTime;
          n.xz = vec2(vnoise(q * .9 + a * .5) - vnoise(q * .9 + vec2(.4, 0) + a * .5), vnoise(q * .8 - a * .4) - vnoise(q * .8 + vec2(0, .4) - a * .4)) * .5 + vec2(vnoise(q * 2.6 - a) - .5, vnoise(q * 2.6 + a + 9.) - .5) * .10;
          n.y = 1.; n = normalize(n);
        } else n = normalize(mix(n, vec3(0, 1, 0), pool * .93));
        n = normalize(n + vec3(ring.x, 0., ring.y) * (.05 + pool * .16));
        vec3 albedo = tex * vTint.rgb * mix(1., .5, uWet) * mix(1., .55, pool);
        float ao = vTint.a;
        vec3 c = shadeSurface(vP, n, ng, v, albedo, max(rough, .3), 0., ao);
        // Look up the mirrored city. Roughness picks a blurrier mip, and stretches the lookup
        // along the view the way wet asphalt drags a light out into a stripe.
        vec4 m = uMirrorMatrix * vec4(vP.x, 0., vP.z, 1.);
        vec2 uv = m.xy / m.w * .5 + .5;
        vec2 off = n.xz * (vWater > .5 ? .16 : .05 + .05 * pool) * vec2(1., 1.7);
        float lod = rough * 5., drag = rough * .11 + .003;
        // Open water draws a light out into a long broken streak.
        if (vWater > .5) { float away = smoothstep(18., 90., distance(vP, cameraPosition)); drag += .045 * away; lod += 1.2 * away; off *= mix(1., .45, away); }
        vec3 r = vec3(0.); float total = 0.;
        for (int i = 0; i < 7; i++) {
          float k = float(i) / 3. - 1.; float w = exp(-k * k * 1.6);
          r += textureLod(uMirror, uv + off + vec2(0., k * drag), lod).rgb * w; total += w;
        }
        r /= total;
        float nv = max(dot(n, v), 0.);
        float f = .045 + .955 * pow(1. - nv, 5.);
        f = mix(f * (1. - rough * .55) + .34, f + .66, pool);
        c += min(r, vec3(9.)) * f * (vWater > .5 ? 1.05 : .95) * mix(.8, 1., ao);
        // How far a sign can be seen, as light creeping along the ground towards it. The
        // texture holds steps to go in red and strength in green.
        if (uPathOn > .01 && vWater < .5) {
          vec2 q = texture(uPaths, vTile / uPathSize).rg; float steps = q.r * 32.;
          float band = fract(steps * .8 + uTime * .7), line = smoothstep(.0, .12, band) * smoothstep(.5, .12, band);
          c += uPathTint * q.g * uPathOn * (.05 + .30 * line);
        }
        o = vec4(fogged(c, vP), 1.);
      }`
  })
}

// A shop behind glass: one quad, but the shader walks a ray into an imaginary room with a
// back wall, a counter, hanging lamps and as many customers as are really inside.
export function interior(shared) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: { ...shared, uDaylight: { value: 0 } },
    vertexShader: /* glsl */`
      in vec4 aShop;   // open, trade, people 0..1, seed
      in vec2 aSize;
      out vec3 vP, vR, vN; out vec2 vL; flat out vec4 vShop; flat out vec2 vSize; out vec3 vEye;
      void main() {
        mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position.xy * vec2(aSize.x, aSize.y), 0., 1.);
        vP = w.xyz; vR = normalize(m[0].xyz); vN = normalize(m[2].xyz);
        vL = position.xy * aSize; vShop = aShop; vSize = aSize;
        vec3 e = vP - cameraPosition; vEye = vec3(dot(e, vR), e.y, -dot(e, vN));
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: head + G.noise + G.field + G.sky + G.shade + /* glsl */`
      in vec3 vP, vR, vN; in vec2 vL; flat in vec4 vShop; flat in vec2 vSize; in vec3 vEye; out vec4 o; uniform float uDaylight;
      float person(vec2 q, float h) { float hd = length((q - vec2(0., h)) * vec2(1., .9)) - .14; vec2 b = q - vec2(0., h * .42); b.x *= 1. + max(b.y, 0.) * .4; float bd = max(abs(b.x) - .21 + b.y * .06, abs(b.y) - h * .43); return min(hd, bd); }
      void main() {
        vec3 d = normalize(vEye); vec2 p = vL; // p.x from the middle, p.y from the floor
        float W = vSize.x * .5, H = vSize.y, D = 3.4, open = vShop.x, trade = vShop.y, seed = vShop.w;
        vec3 warm = trade < 1.5 ? vec3(1., .50, .20) : trade < 2.5 ? vec3(1., .62, .24) : trade < 3.5 ? vec3(1., .66, .40) : vec3(1., .5, .42);
        vec3 wall = trade < 1.5 ? vec3(.62, .25, .16) : trade < 2.5 ? vec3(.5, .30, .14) : trade < 3.5 ? vec3(.26, .38, .46) : vec3(.5, .24, .3);
        // Ray against the room.
        vec3 ro = vec3(p, 0.); vec3 inv = 1. / (abs(d) + 1e-4) ;
        float tx = (d.x > 0. ? W - ro.x : ro.x + W) * inv.x, ty = (d.y > 0. ? H - ro.y : ro.y) * inv.y, tz = D * inv.z;
        float t = min(tx, min(ty, tz)); vec3 q = ro + d * t;
        vec3 c; float shelf = 0.;
        if (t == tz) {
          c = wall;
          vec2 g = vec2(q.x * 1.1 + seed * 7., q.y * 1.9); vec2 i = floor(g), f = fract(g);
          // Shelves of jars and bottles, or framed pictures in a tea room.
          float item = step(.18, f.x) * step(f.x, .3 + hash21(i) * .5) * step(f.y, .25 + hash21(i + 3.) * .5) * step(1.05, q.y) * step(q.y, H - .5);
          c = mix(c, wall * .35 + vec3(hash21(i + 1.), hash21(i + 5.) * .8, hash21(i + 9.) * .5) * .45, item);
          c *= 1. - .6 * step(f.y, .07) * step(1., q.y) * step(q.y, H - .5);
        } else if (t == ty) c = d.y > 0. ? wall * .4 : mix(vec3(.30, .17, .09), vec3(.18, .1, .06), step(.5, fract(q.x * 2.)));
        else c = wall * .8;
        float lit = 0.; 
        for (int i = 0; i < 3; i++) { vec3 l = vec3((float(i) - 1.) * W * .62, H - .55, 1.4); lit += .5 / (.45 + dot(q - l, q - l)); }
        c *= warm * lit;
        // Things in the room are flat cut-outs at a few depths, nearest first.
        for (int k = 0; k < 3; k++) {
          float z = .7 + float(k) * .95; float tt = z * inv.z; if (tt > t) break;
          vec2 s = ro.xy + d.xy * tt; if (abs(s.x) > W || s.y < 0. || s.y > H) continue;
          float cell = 1.05, id = floor(s.x / cell + float(k) * .37), hs = hash21(vec2(id, float(k) + seed * 13.));
          vec2 r = vec2((fract(s.x / cell + float(k) * .37) - .5) * cell, s.y);
          float sway = trade > 1.5 && trade < 2.5 ? sin(uTime * 3.6 + hs * 6.) * .10 : sin(uTime * .8 + hs * 6.) * .02;
          r.x += sway * s.y * .5 + (hs - .5) * .3;
          if (hs < vShop.z * 1.15) {
            float seated = trade > 1.5 && trade < 2.5 ? 1.5 : 1.12 + hs * .25;
            float e = person(r, seated);
            if (e < 0.) { vec3 coat = vec3(.12, .07, .08) + vec3(hs, fract(hs * 7.), fract(hs * 13.)) * .14; c = coat * warm * (.35 + smoothstep(-.07, 0., e) * .7); break; }
          }
          if (k == 0 && s.y < .82 && (trade < 1.5 || trade > 2.5)) { c = vec3(.34, .18, .09) * warm * (.5 + step(.74, s.y) * 1.2); break; }
        }
        for (int i = 0; i < 3; i++) { // the lamps themselves
          vec3 l = vec3((float(i) - 1.) * W * .62, H - .55, 1.4); float tt = l.z * inv.z; vec2 s = ro.xy + d.xy * tt - l.xy;
          c += warm * (smoothstep(.2, .13, length(s)) * 5. + .05 / (.06 + dot(s, s)) * .35);
        }
        if (trade > 1.5 && trade < 2.5) { float a = uTime * .5; c += .5 * vec3(1., .7, .3) * smoothstep(.4, 1., sin(q.x * 2. + a) * sin(q.y * 2.3 - a * .7) * sin(q.z * 2. + a * 1.3)); }
        c *= mix(1., .35, uDaylight) * open;
        // Glass and its glazing bars.
        vec3 v = normalize(cameraPosition - vP), rgb, dir; readField(vP + vN * .8, rgb, dir);
        float fr = .04 + .96 * pow(1. - max(dot(v, vN), 0.), 5.);
        c += (rgb * .35 + uSkyUp * 2.) * fr;
        vec2 b = abs(fract(vec2(vL.x / (vSize.x / 4.) , vL.y / 1.55)) - .5); float bar = max(smoothstep(.465, .475, b.x), smoothstep(.482, .488, b.y));
        vec3 frame = shadeSurface(vP, vN, vN, v, vec3(.05, .035, .04), .5, .3, 1.);
        c = mix(c, frame, bar);
        o = vec4(fogged(c * 1.15, vP), 1.);
      }`
  })
}

// Real neon: a white-hot core seen through coloured gas, a rim where the glass wall is
// thickest, and dark reflective glass when there is no current.
export const tubeLook = /* glsl */`
vec3 tube(vec3 n, vec3 v, vec3 gas, float lit, vec3 around) {
  float f = max(dot(n, v), 0.);
  float core = smoothstep(.45, 1., f), rim = pow(1. - f, 3.);
  vec3 hot = mix(gas, vec3(dot(gas, vec3(.34))) + gas * .5, .55) + .22;
  vec3 on = gas * (.9 + .8 * f) * 1.5 + hot * pow(core, 6.) * .75;
  vec3 off = vec3(.012, .014, .018) + around * (.05 + .5 * rim) + gas * .012 + vec3(.05, .055, .07) * rim + pow(max(dot(reflect(-v, n), normalize(vec3(.2, .9, .3))), 0.), 40.) * .2;
  return mix(off, on, clamp(lit, 0., 1.)) * (lit > 1. ? .6 + .4 * lit : 1.);
}`
