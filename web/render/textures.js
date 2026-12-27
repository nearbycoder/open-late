// Loads the material scans into two texture arrays, so the whole city is one draw call.
import * as THREE from 'three'
export const LAYERS = ['brick', 'asphalt', 'tin', 'tar', 'plaster', 'wood', 'sidewalk', 'leather']
export const layer = Object.fromEntries(LAYERS.map((n, i) => [n, i]))
async function pixels(url, size) {
  const img = new Image()
  img.src = url
  await img.decode()
  const c = document.createElement('canvas')
  c.width = c.height = size
  const x = c.getContext('2d', { willReadFrequently: true })
  x.drawImage(img, 0, 0, size, size)
  return x.getImageData(0, 0, size, size).data
}
export async function loadTextures(base, size, anisotropy) {
  const make = async (suffix, srgb) => {
    const data = new Uint8Array(size * size * 4 * LAYERS.length)
    await Promise.all(LAYERS.map(async (n, i) => data.set(await pixels(`${base}${n}${suffix}.webp`, size), i * size * size * 4)))
    const t = new THREE.DataArrayTexture(data, size, size, LAYERS.length)
    t.format = THREE.RGBAFormat
    t.type = THREE.UnsignedByteType
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.minFilter = THREE.LinearMipmapLinearFilter
    t.magFilter = THREE.LinearFilter
    t.generateMipmaps = true
    t.anisotropy = anisotropy
    t.needsUpdate = true
    return t
  }
  const [albedo, normal] = await Promise.all([make('', true), make('-n', false)])
  return { albedo, normal }
}
