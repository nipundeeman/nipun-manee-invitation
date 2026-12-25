# Prompts for AI photos and videos

1. Paste a prompt into any AI image tool. To make the couple look like you, attach a clear photo of both of you.
2. Save the pictures in `assets/` with the file names below.
3. To animate one, upload it to an AI image-to-video tool with the matching movement prompt. Save it as MP4.
4. Set the paths in `config.js`.

**Add this to the end of every image prompt, so the set matches:**

> Soft romantic watercolour and fine digital painting, warm golden light, ivory, sand, aqua and gold palette, elegant, detailed, no text, no watermark.

| File | Image prompt | Movement prompt |
|---|---|---|
| `hero.jpg` (portrait 8:9) | Sri Lankan bride in an ivory lace gown and long veil facing a groom in a black tuxedo, full length, under a wooden beach arch with white drapes and roses, palm trees both sides, calm turquoise sea, gold lanterns on the sand, plain pale ivory sky at the top | Locked camera. Veil and drapes move in a light breeze, waves roll in, lantern flames flicker, the couple lean gently closer. Seamless loop, 6 seconds. |
| `photo1.jpg` (portrait 4:5) | The same couple walking barefoot hand in hand along the wet shore at sunset, laughing | Slow walk toward the camera, water washing over the sand |
| `photo2.jpg` (portrait 4:5) | Close view of two hands with wedding rings resting on a white rose bouquet, beach behind | Petals tremble softly, light sparkles on the rings |
| `photo3.jpg` (portrait 4:5) | The same couple dancing under string lights on a beach at dusk | Slow turn, lights twinkle, dress flows |
| `photo4.jpg` (portrait 4:5) | Two gold rings in an open pearl seashell on fine sand, small starfish | Slow push in, light glides over the pearl |
| `venue.jpg` (landscape 3:2) | Elegant colonial beach hotel with palm trees and flower gardens on a plain ivory background | Palms sway, warm windows glow |
| `dress.jpg` (landscape 10:9) | Wooden clothes rail with a sage green summer dress, white linen shirt, beige trousers and straw hat on a plain ivory background | Clothes sway gently |

## Example settings

    hero: { ..., image: "assets/hero.jpg", video: "assets/hero.mp4" },

    items: [
      { video: "assets/photo1.mp4", image: "assets/photo1.jpg", caption: "Golden hour" },
      { image: "assets/photo2.jpg", caption: "The promise" }
    ]

Still photos also move: `animations.photoSlowZoom` gives them a slow zoom.
