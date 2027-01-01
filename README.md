# ColorVana — Online Reference Colouring Studio
**Tagline:** *Unleash Your Colors, Create Your Art.*

ColorVana is a complete, responsive, browser-based **Reference Colouring** web application. Every artwork shows a **coloured reference image on the left** and a **matching black-and-white outline canvas on the right** (with a clean mobile toggle button).

---

## 1. Exact Repository Structure
```text
colorvana/
├── index.html                           # Main homepage + Reference Colouring Studio
├── style.css                            # Responsive theme & studio layout
├── script.js                            # Dual-layer canvas engine & scanline flood fill
├── data/
│   └── artworks.json                    # Easy-to-edit gallery database (12 original artworks)
├── assets/
│   ├── rangoli/                         # Matching *-reference.svg & *-outline.svg pairs
│   ├── mandala/
│   ├── anime/
│   ├── abstract/
│   ├── nature/
│   ├── fantasy/
│   ├── fashion/
│   └── mixed/
├── ColorVana_Studio_Blogger_Embed.html  # Ready-to-paste full-width Blogger page iframe code
├── sitemap.xml                          # SEO sitemap template
├── robots.txt                           # Search crawler rules
└── README.md                            # This beginner guide
```

---

## 2. How to Run Locally (Zero Setup)
1. Unzip `ColorVana_Website.zip`.
2. Double-click **`index.html`** to open ColorVana in Chrome, Edge, Safari, or Firefox.
3. Click any artwork card's **Open & Colour** button to launch the Reference Colouring Studio.

*(Tip: `script.js` loads `data/artworks.json` when hosted online, and includes an automatic fallback so double-clicking `index.html` offline works without browser CORS errors.)*

---

## 3. How to Deploy to GitHub Pages (Step-by-Step)
1. Go to [GitHub](https://github.com) and sign in (or create a free account).
2. Click **New repository**. Name it **`colorvana`**, keep it **Public**, and click **Create repository**.
3. Click **uploading an existing file**.
4. Drag and drop **all files and folders inside `colorvana/`** (`index.html`, `style.css`, `script.js`, `data/`, `assets/`, `sitemap.xml`, `robots.txt`, `README.md`).
5. Click **Commit changes**.
6. Go to **Settings → Pages**.
7. Under **Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
8. Wait 1–2 minutes. Your live ColorVana link will be:
   `https://YOUR-USERNAME.github.io/colorvana/`

*(Important: Always embed the `github.io` link, NEVER the `github.com/.../blob/...` link, because GitHub blocks `github.com` inside iframes.)*

---

## 4. How to Integrate with Blogger
1. Open your [Blogger Dashboard](https://www.blogger.com) → **Pages → New Page**.
2. Title it **`ColorVana Studio`**.
3. Click the pencil icon at the top-left of the editor and switch to **HTML view**.
4. Open **`ColorVana_Studio_Blogger_Embed.html`** in Notepad, copy everything inside, and paste it into the Blogger page.
5. Replace `https://YOUR-USERNAME.github.io/colorvana/` with your real GitHub Pages URL.
6. Click **Publish**.
7. Create these four Blogger pages for SEO & trust:
   - **About Us** (`/p/about-us.html`)
   - **Contact Us** (`/p/contact-us.html`)
   - **Privacy Policy** (`/p/privacy-policy.html`)
   - **Terms and Conditions** (`/p/terms-and-conditions.html`)

---

## 5. How to Add New Artwork
1. Upload two matching images into the right folder inside `assets/` (for example `assets/rangoli/lotus-reference.png` and `assets/rangoli/lotus-outline.png`).
2. Open **`data/artworks.json`** and add a new entry inside the `[ ... ]` list:
```json
{
  "id": "rangoli-004",
  "title": "Lotus Courtyard Rangoli",
  "category": "Rangoli Designs",
  "difficulty": "Medium",
  "referenceImage": "assets/rangoli/lotus-reference.png",
  "outlineImage": "assets/rangoli/lotus-outline.png",
  "description": "Symmetrical lotus Rangoli designed for relaxing colouring.",
  "tags": ["rangoli", "lotus", "indian"],
  "trending": false,
  "featured": false
}
```
3. *(If you also want offline `file://` preview to include new items, add the same line to `FALLBACK_ARTWORKS` in `script.js`.)*

---

## 6. How to Create Matching Reference & Outline Pairs
- Use the **exact same canvas dimensions** (for example `800×800` or `1024×1024`).
- Use **thick, closed solid black lines** (`#000000` or `#111111`) on a pure white background (`#FFFFFF`) for the outline so the **Bucket Fill** tool stays cleanly inside each enclosed shape.
- Colour a duplicate copy of the exact same line art for the reference image — never move or crop lines between the two versions.

---

## 7. Enabling Adsterra Later (Disabled by Default)
ColorVana ships with **zero active ads**. To add authorised Adsterra display banners later on **ColorVana only** (never on your separate children's website):
1. Open `index.html` and locate `<div class="ad-slot-wrapper" id="adsterra-banner-slot">`.
2. Paste your authorised Adsterra display banner code inside that `<div>`.
3. In `style.css`, change `.ad-slot-wrapper { display: none; }` to `display: block;`.
4. Avoid popunders, forced redirects, or ads overlapping the colouring canvas.

---

## 8. SEO Setup
- Replace `YOUR-USERNAME` inside `sitemap.xml` and `robots.txt` with your GitHub username.
- Submit `https://YOUR-USERNAME.github.io/colorvana/sitemap.xml` in Google Search Console.
- Keep descriptions clear and accurate without keyword stuffing.

---

## 9. Testing Checklist
- [ ] Homepage loads cleanly on desktop, tablet, and phone
- [ ] All 8 categories filter the gallery correctly
- [ ] Search bar filters by title, category, difficulty, and tags
- [ ] Every card opens the matching Reference + Outline pair in the Studio
- [ ] Bucket Fill stays strictly inside enclosed black outlines without leaking
- [ ] Brush, Pencil, and Eraser work without damaging black outlines
- [ ] Undo, Redo, and Reset (with confirmation) work properly
- [ ] Zoom In, Zoom Out, and Fit (100%) work properly
- [ ] Download PNG exports a clean composite with crisp outlines
- [ ] Mobile toggle switches smoothly between Coloured Reference and Canvas
- [ ] GitHub Pages live link works and Blogger iframe fills screen width without horizontal scroll
