import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const origen = resolve(__dirname, '../public/icon.svg')
const TAMANOS = [192, 512]

for (const tamano of TAMANOS) {
  const destino = resolve(__dirname, `../public/icon-${tamano}.png`)
  await sharp(origen).resize(tamano, tamano).png().toFile(destino)
  console.log(`Generado: ${destino}`)
}
