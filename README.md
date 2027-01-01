# The Hill Serenity

The website of The Hill Serenity, a homestay in Chafi, Nainital district, Uttarakhand.

Live site: https://devansh75008.github.io/the-hill-serenity/

## Changing the site

The text, photos, distances and contact details are at the top of `app.jsx`. After editing it, rebuild `app.js`:

```
npm install
npm run build
```

To see it locally, run `python3 -m http.server` and open http://localhost:8000.

## How booking works

The reservation form writes the guest's request and opens WhatsApp. The house confirms the room and rate there.
The site does not check live availability, take payments or have guest accounts.

## Files

| File | What it is |
| --- | --- |
| `app.jsx` | The page, its text and its behaviour |
| `app.js` | Built from `app.jsx`. Do not edit it by hand |
| `tools/make_sound.py` | Makes the background sound, `assets/site/hill-ambience.mp3` |
| `styles.css` | Look, layout and slide animations |
| `assets/site/`, `assets/fonts/`, `assets/vendor/` | Images, fonts and libraries the site uses |
