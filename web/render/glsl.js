// Shader chunks shared by everything in the scene.

// The language leaves some sums undefined, and graphics drivers really do differ on them: a power
// of anything below nought, a ramp that runs backwards or has no width, the direction of nothing.
// A dot product a hair over one is enough to do it. So nothing here calls the built-in ones
// (tests/shaders.mjs looks): it calls these, which have an answer for everything.
// It also says how finely to read textures: left alone, some drivers read a depth map too coarsely and draw stripes.
export const sure = /* glsl */`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray; precision highp sampler2DShadow;
float raise(float x, float e) { return pow(max(x, 0.), e); }
vec3 raise(vec3 x, vec3 e) { return pow(max(x, vec3(0.)), e); }
float root(float x) { return sqrt(max(x, 0.)); }
float wide(float d) { return abs(d) < 1e-6 ? 1e-6 : d; }
float ramp(float a, float b, float x) { float t = clamp((x - a) / wide(b - a), 0., 1.); return t * t * (3. - 2. * t); }
vec2 ramp(float a, float b, vec2 x) { return vec2(ramp(a, b, x.x), ramp(a, b, x.y)); }
vec2 ramp(vec2 a, vec2 b, vec2 x) { return vec2(ramp(a.x, b.x, x.x), ramp(a.y, b.y, x.y)); }
vec3 ramp(float a, float b, vec3 x) { return vec3(ramp(a, b, x.x), ramp(a, b, x.y), ramp(a, b, x.z)); }
vec2 unit(vec2 v) { return v * inversesqrt(max(dot(v, v), 1e-20)); }
vec3 unit(vec3 v) { return v * inversesqrt(max(dot(v, v), 1e-20)); }
float angle(float y, float x) { return abs(x) + abs(y) < 1e-9 ? 0. : atan(y, x); }
`

// The light field: three horizontal slices through the city, each texel holding the light
// arriving there and the direction it mostly comes from. Lights are splatted into it once a
// frame (see lights.js), so a surface costs the same to shade with two signs up or fifty.
export const field = /* glsl */`
uniform sampler2D uFieldA, uFieldB;
uniform vec4 uField;     // world x, z of the corner, then 1/size
uniform vec3 uSlices;    // heights of the slices
void readField(vec3 p, out vec3 rgb, out vec3 dir) {
  vec2 uv = clamp((p.xz - uField.xy) * uField.zw, 0.004, 0.996);
  float h = p.y < uSlices.y ? clamp((p.y - uSlices.x) / (uSlices.y - uSlices.x), 0., 1.) : 1. + clamp((p.y - uSlices.y) / (uSlices.z - uSlices.y), 0., 1.);
  float lo = min(floor(h), 1.), f = h - lo;
  vec2 a = vec2(uv.x, (uv.y + lo) / 3.), b = vec2(uv.x, (uv.y + lo + 1.) / 3.);
  rgb = mix(texture(uFieldA, a).rgb, texture(uFieldA, b).rgb, f);
  dir = mix(texture(uFieldB, a).xyz, texture(uFieldB, b).xyz, f);
}
`
export const noise = /* glsl */`
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hash31(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + 1.), f.x), f.y);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash31(i), hash31(i + vec3(1, 0, 0)), f.x), mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), f.x), mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
`
// Sun and sky. At night the "sun" is a dim moon behind cloud; at dawn it is the real thing.
export const sky = /* glsl */`
uniform vec3 uSunDir, uSunColor, uSkyUp, uSkyDown, uFogColor, uSunHaze;
uniform float uTime, uRain, uFogDensity, uFogTop;
uniform highp sampler2D uShadow;
uniform mat4 uShadowMatrix;
uniform float uShadowOn;
float sunlight(vec3 p, vec3 n) {
  if (uShadowOn < .5) return 1.;
  vec4 s = uShadowMatrix * vec4(p + n * .12, 1.);
  vec3 q = s.xyz * .5 + .5;
  if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1. || q.z > 1.) return 1.;
  vec2 px = 1. / vec2(textureSize(uShadow, 0));
  float sum = 0.;
  // A wide, rotated kernel: the light is low and the air is wet, so edges are soft.
  float a = hash21(gl_FragCoord.xy) * 6.283;
  mat2 r = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 8; i++) {
    float t = (float(i) + .5) / 8.; float b = float(i) * 2.4;
    vec2 o = r * vec2(cos(b), sin(b)) * root(t) * 2.6 * px;
    sum += step(q.z - .0016, texture(uShadow, q.xy + o).r);
  }
  return sum / 8.;
}
vec3 fogged(vec3 c, vec3 p) {
  float d = distance(p, cameraPosition);
  float h = exp(-max(p.y, 0.) / uFogTop);
  float f = 1. - exp(-d * uFogDensity * (.35 + .65 * h));
  // Towards a low sun the air itself lights up.
  vec3 air = uFogColor + uSunHaze * raise(max(dot(p - cameraPosition, uSunDir) / max(d, 1e-3), 0.), 5.);
  return mix(c, air, f);
}
`
// Shading for ordinary solid things: diffuse and one glossy lobe from the light field, sun
// with shadows, and sky from above.
export const shade = /* glsl */`
float ggx(float nh, float a) { float a2 = a * a; float d = nh * nh * (a2 - 1.) + 1.; return a2 / (3.1416 * d * d + 1e-5); }
vec3 shadeSurface(vec3 p, vec3 n, vec3 ng, vec3 v, vec3 albedo, float rough, float metal, float ao) {
  vec3 rgb, dir;
  readField(p + ng * .7, rgb, dir);
  float lum = dot(rgb, vec3(.35, .5, .15)) + 1e-4;
  float len = length(dir) + 1e-5;
  float focus = clamp(len / lum, 0., 1.);
  vec3 l = dir / len;
  float nl = max(dot(n, l), 0.);
  vec3 f0 = mix(vec3(.045), albedo, metal);
  vec3 h = unit(l + v);
  float a = max(rough * rough, .02);
  float nh = max(dot(n, h), 0.), vh = max(dot(v, h), 0.), nv = max(dot(n, v), 1e-3);
  vec3 fr = f0 + (1. - f0) * raise(1. - vh, 5.);
  vec3 spec = fr * ggx(nh, a) * (.25 / mix(1., max(nl * nv, .1), .5)) * nl;
  vec3 dif = albedo * (1. - metal);
  vec3 c = rgb * (dif * mix(.42, nl * 1.25 + .08, focus) + min(spec, vec3(6.)) * focus) * ao;
  float s = max(dot(n, uSunDir), 0.);
  if (s > 0.) {
    s *= sunlight(p, ng);
    vec3 hs = unit(uSunDir + v);
    c += uSunColor * s * (dif + (f0 + (1. - f0) * raise(1. - max(dot(v, hs), 0.), 5.)) * min(ggx(max(dot(n, hs), 0.), a) * .25, 4.));
  }
  vec3 amb = mix(uSkyDown, uSkyUp, n.y * .5 + .5);
  c += amb * ao * (dif + f0 * (1. - rough) * 2. + raise(1. - nv, 4.) * .12 * (1. - rough));
  return c;
}
`
export const texset = /* glsl */`
uniform sampler2DArray uAlbedo, uNormal;
`
