# Vijay Inder Singla — Landing Page

Clean single-page profile site. Deep navy + tricolour theme, Congress symbol, photo
carousel of recent public interactions, current positions, and social links.

## Structure
```
vis-landing/
├── index.html            # the page
├── css/styles.css        # styles
├── js/main.js            # hero carousel
├── assets/
│   ├── congress.svg      # Congress roundel (logo/favicon)
│   └── photos/           # p01.jpg … p27.jpg (web-optimised, ~3:2)
├── _headers              # Cloudflare cache + security headers
├── _redirects
├── robots.txt
└── site.webmanifest
```

## Preview locally
```bash
cd vis-landing
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy to Cloudflare Pages
- **Dashboard:** Workers & Pages → Create → Pages → Upload assets → drag the
  `vis-landing` folder → Deploy.
- **Wrangler CLI:**
  ```bash
  npx wrangler pages deploy vis-landing --project-name vis-landing
  ```

## Social links
- X — https://x.com/vijayindrsingla?s=21
- Facebook — https://www.facebook.com/VijayInderSinglaMP
- Instagram — https://www.instagram.com/vijayindersingla

## Update photos
Replace/add `assets/photos/pNN.jpg` (keep sequential numbering) and set `TOTAL`
at the top of `js/main.js`.
