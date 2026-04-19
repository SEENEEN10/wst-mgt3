# Seeneen · Green Energy — منظومة معالجة النفايات المتكاملة

A single-page, fully responsive Arabic (RTL) landing page for **Seeneen — Green Energy**, presenting an integrated waste-processing and green-energy platform.

Design follows the MWAN (National Waste Management Center) brand guidelines:

- **Primary palette:** Deep Blue `#002b3c` + Growth Green `#009f45`
- **Secondary palette:** Light Blue `#208EB3`, Light Green `#7BBF5E`, Orange `#FA7F2D`, Yellow `#FEC824`
- **Typography:** IBM Plex Sans Arabic (Bold / Medium / Regular / Light)
- **Voice:** Authoritative, trustworthy, progressive, collaborative, environmentally-aware

## Sections

Thirteen processing-unit sections plus hero, conclusion and contact:

1. **النفايات الطبية** (Medical waste)
2. **الإطارات** (Tires)
3. **الزيوت العطرية** (Essential oils)
4. **النخيل / نوى التمر** (Palm & date-pit)
5. **المسالخ** (Slaughterhouse waste)
6. **الإلكترونيات** (E-waste)
7. **الخشب** (Wood) — thermal treatment → 5 outputs
8. **البلاستيك** (Plastic) — thermal treatment → 3 outputs
9. **تفل الزيتون** (Olive pomace) — thermal treatment → 3 outputs
10. **المخلفات الإنشائية** (Construction) — thermal treatment → 2 outputs
11. **الجلود** (Leather) — thermal treatment → carbon char
12. **المواد الغذائية المنتهية** (Expired food) — thermal treatment → fertilizer + fats

The last six units all use **المعالجة الحرارية (Pyrolysis)** as the core process.

## Files

| File | Purpose |
|---|---|
| `index.html` | Markup + critical inline CSS (paints instantly) |
| `styles.css` | Full stylesheet (mobile-first, ~19 KB) |
| `app.js` | Vanilla JS — nav, scroll-spy, reveal, counters, modal, WhatsApp submit |
| `.nojekyll` | Tells GitHub Pages not to run Jekyll (serves files as-is) |

**No build step. No framework. No bundler.** Just static files.

## Performance

- Critical CSS inlined → first paint without waiting for `styles.css`
- Only one external stylesheet (Google Fonts) + one script (deferred)
- All icons are **inline SVG** — no icon-font dependency
- Animated only via CSS + `IntersectionObserver` (no scroll listeners driving layout)
- Respects `prefers-reduced-motion`
- Mobile-first layout down to 360 px; desktop up to 1280 px

## Partnership & Investment CTA

The floating call-to-action button opens a modal form titled **طلب شراكة واستثمار**. On submit, a pre-formatted WhatsApp message is opened at `wa.me/966599343529` starting with:

```
*طلب شراكة واستثمار — Seeneen · Green Energy*
```

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `seeneen-site`) and push these files to `main`.
2. Repo → **Settings → Pages** → *Source:* `Deploy from a branch` → *Branch:* `main` / `(root)`.
3. Wait ~60 seconds. Your site will be live at
   `https://<username>.github.io/seeneen-site/`.

For a custom domain:

1. Add a `CNAME` file in the repo root containing your domain.
2. In your DNS provider, add an `A` record for each GitHub Pages IP
   (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`)
   — or a `CNAME` pointing to `<username>.github.io`.
3. Back in **Settings → Pages**, enter the domain and enable *Enforce HTTPS*.

## Local preview

Any static server will do. From this folder:

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then open <http://localhost:8000>.

## Customising

- **Phone / WhatsApp number:** edit all `wa.me/966599343529` occurrences in `index.html` and `app.js`.
- **Email:** search/replace `dsinai@calx.sa`.
- **Brand colors:** edit CSS custom properties at the top of the inline `<style>` block in `index.html` (`--blue-deep`, `--green`, etc.).
- **Fonts:** swap the Google Fonts `<link>` to another family and update `font-family` in the inline CSS.
- **Logo:** the Seeneen mark is embedded as inline SVG in the nav, the contact card, and the favicon `data:` URL.

---

© 2026 Seeneen · Green Energy. All rights reserved.
