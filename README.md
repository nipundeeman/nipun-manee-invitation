# Wedding invitation website

A phone-first animated wedding invitation. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

**To change anything, edit `config.js`.** It holds the names, date, text, colours, fonts, photos, videos, music, map and RSVP.

## Put it on GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `our-wedding`.
2. Choose **Add file > Upload files**. Drag in everything **inside** this folder, so that `index.html` is at the top level of the repository. Commit.
3. Open **Settings > Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/our-wedding/`.

The repository and the site are public, so anyone with the address can see the phone numbers and photos you add.

To edit later, open `config.js` on GitHub, click the pencil, change the text and commit.

## Before you share it

- [ ] Names, parents, date and times in `config.js`
- [ ] Venue name, address and `mapQuery`
- [ ] Submit a test RSVP and confirm it appears in the Google Sheet linked to the form
- [ ] The title, description and `og:image` address at the top of `index.html`. WhatsApp cannot read `config.js`, so its link preview comes from here. Replace `assets/share-preview-v3.jpg` (1200 x 630) to change the preview image.

## A personal link for each guest

Add the guest's name after `?to=`. Write a space as `%20` and `&` as `%26`:

    https://YOUR-USERNAME.github.io/our-wedding/?to=Mr%20%26%20Mrs%20Silva&guests=2

`guests` is the most seats that guest can choose. Add `?open` to skip the envelope while you are editing.

## Use your own photos and videos

Put files in `assets/`, then set the path in `config.js`. An empty `""` keeps the built-in animated drawing. See `AI-PHOTO-PROMPTS.md` for prompts you can paste into an AI image or video tool.

| Where | Setting | Good size |
|---|---|---|
| First screen | `hero.image`, `hero.video` | 1080 x 1220 |
| Gallery | `gallery.items` | 900 x 1150 |
| Book cover, chapters | `story.coverImage`, `chapters[].image` | 600 px wide |
| Dress code | `dressCode.image`, `dressCode.video` | 800 x 720 |
| Venue | `venue.image`, `venue.video` | 1200 x 820 |
| Envelope seal (replaces the bow) | `opening.sealImage` | 600 x 600 transparent PNG |

Use MP4 (H.264) for videos. Aim for under 300 KB a photo and 4 MB a video so it opens quickly on mobile data.

## Make the hero picture move

Set `hero.image` and leave `hero.video` as `""`. The page then moves the sea, palms, veil and drapes, and flickers the lanterns. The people stay still.

Every picture is different, so match the areas under `hero.motion` in `config.js` to yours:

1. Open your site with `?open&guide` at the end of the address to see the areas drawn on the picture.
2. Change the numbers (percentages of the picture) until each shape covers the right part.
3. Use `strength` to make a movement stronger or weaker.

The picture must be in `assets/`. This effect works on GitHub Pages or a local web server; if you double-click `index.html`, only the slow zoom shows.

## RSVP

GitHub Pages cannot store replies by itself. Choose one `rsvp.method`:

- **`whatsapp`**: opens WhatsApp with the reply written; the guest presses send. Use the country code and no `+`, such as `94771234567`.
- **`formspree`**: replies arrive by email. Make a form at formspree.io and paste its address into `formspreeUrl`.
- **`googleform`**: replies go to a Google Form and its Sheet. Make a form with four *short answer* questions. Choose **Get pre-filled link**, fill it in and copy the link; it contains the `entry.123456` field names. The `url` is the form address ending in `/formResponse`. Google does not confirm delivery to the page, so send a test reply and check that it arrives.

## Music

With `music.file` empty, the page plays a soft built-in melody with sea waves. To use a song, add an MP3 to `assets/` that you have the right to use. Music starts when the guest taps the bow, because phones block sound before that.

## If the page shows an error

A message about `config.js` means a missing quote `"` or comma `,` near your last change.
