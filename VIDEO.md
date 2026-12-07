# Video di sfondo

`hero-loop.mp4` — loop di 13 s, 1600x900, senza audio, ~1,3 MB.

È un estratto di 6,5 s del girato originale riprodotto **avanti e indietro**: così la fine
coincide con l'inizio e il loop non ha stacchi. Il poster (`static/CSS/IMG/hero-poster.jpg`)
è il primo frame, quindi poster e video combaciano.

## Se sostituisci il video

Mantieni: MP4/H.264, 1600x900, senza audio, 10-20 s, sotto i 3 MB.

```bash
ffmpeg -ss 66 -t 6.5 -i sorgente.mp4 \
  -filter_complex "[0:v]scale=1600:-2,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[out]" \
  -map "[out]" -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p \
  -movflags +faststart hero-loop.mp4

# poster dal primo frame
ffmpeg -ss 0.1 -i hero-loop.mp4 -frames:v 1 -vf scale=1280:720 -q:v 4 \
  ../CSS/IMG/hero-poster.jpg
```

## Comportamento

Il video **non** viene caricato su schermi sotto i 768 px, né con `save-data`,
reti lente o `prefers-reduced-motion`: in quei casi resta il poster.
La logica è in `src/components/Hero.jsx`.
