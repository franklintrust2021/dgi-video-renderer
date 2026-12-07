# DGI Video (Remotion)

Composición vertical **1080×1920, 30 fps, 10–12 s** para Reels / TikTok / Estados.

## Comandos

```bash
npm install
npm run dev                       # editor visual de Remotion
npm run audio                     # sintetiza la música del payload.json
npm run preparar                  # descarga el fondo Pixabay o usa degradado
npx remotion render src/index.ts VideoDGI out/video.mp4 --props=payload.json
```

Para una demo sin fondo externo:

```bash
npx remotion render src/index.ts VideoDGI out/demo.mp4 --props=ejemplo-payload.json
```

## Plantillas

- `impacto`: video + overlay, titular palabra por palabra y CTA pulsante.
- `tarjeta`: fondo desenfocado, tarjeta central con entrada spring y progreso.
- `split`: mitad superior video nítido, mitad inferior sólida con textos.

El workflow `.github/workflows/render-video.yml` genera `payload.json` desde el
input base64 de `dgi-api`, prepara el fondo/audio y sube el MP4 al callback.
