# The Hill Serenity

The website of The Hill Serenity, a guest house in Chafi, Nainital district, Uttarakhand.

Live site: https://devansh75008.github.io/the-hill-serenity/

## Changing the content

Open `content.js`. It holds the rate, room types, amenities, guest questions, nearby places, trip plans and seasons.
Anything set to `null`, or an empty list, is left off the site. Fill it in and it appears.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page and its fixed text |
| `content.js` | Facts you are likely to change |
| `site.js` | Calendar, booking request, filters and trip plans |
| `styles.css` | Colours, type and layout |
| `assets/site/`, `assets/fonts/` | Images and fonts the site uses |

There is no build step and nothing loads from other websites. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

Fonts: Libre Baskerville and Inter, SIL Open Font License.
