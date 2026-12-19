# Oydin Landing Page

Startup va mahsulot taqdimoti uchun tayyorlangan static veb-sayt (`HTML5 + CSS3 + Vanilla JS`). Hech qanday build bosqichi talab qilinmaydi.

## Lokal ishga tushirish

```bash
python3 -m http.server 8080
```

So'ng brauzerda `http://localhost:8080` manzilini oching.

## GitHub Pages orqali bepul deploy

1. GitHub'da yangi repository yarating.
2. Loyihani GitHub'ga yuklang (`git remote add origin ... && git push -u origin main`).
3. Repository ichida **Settings -> Pages -> Build and deployment -> Source** qismidan **GitHub Actions** ni tanlang.
4. `.github/workflows/deploy-pages.yml` workflow avtomatik ishga tushib saytni nashr qiladi.

## Vercel orqali bepul deploy

1. [vercel.com](https://vercel.com) saytiga GitHub akkauntingiz bilan kiring.
2. **Add New -> Project** tugmasini bosib ushbu repository ni tanlang.
3. **Framework Preset** ni `Other` holatida qoldirib **Deploy** ni bosing.
