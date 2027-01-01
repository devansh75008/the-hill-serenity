# The Hill Serenity

The website of The Hill Serenity, a guest house in Chafi, Nainital district, Uttarakhand.

Live site: https://devansh75008.github.io/the-hill-serenity/

## Changing the content

Open `content.js`. It holds the contact details, room facts, hosts, festivals, dishes and nearby places.
Any value set to `null` shows a "To confirm" tag on the site. Replace it with text in quotes and the tag goes away.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page and its fixed text |
| `content.js` | Facts you are likely to change |
| `site.js` | Animations, festival scene, thali, map and enquiry |
| `styles.css` | Colours, type and layout |
| `assets/site/`, `assets/fonts/` | Images and fonts the site uses |

There is no build step and nothing loads from other websites. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

Fonts: Gotu and Mukta by Ek Type, SIL Open Font License.
