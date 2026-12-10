# Portfolio de Mathias (Yurri)

Le code source de [yurri.fr](https://yurri.fr), fait avec Next.js et Tailwind, exporté en statique et hébergé sur mon serveur maison.

```powershell
npm install
npm run dev     # http://localhost:3000
npm run build   # génère le site statique dans out/
```

- Tout le texte est dans `lib/content.ts`.
- Le CV est la page `/cv`. Pour régénérer `public/cv.pdf` après une modif (une fois le site en ligne) :
  `& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --no-pdf-header-footer --print-to-pdf="public\cv.pdf" https://yurri.fr/cv/`
- `github-profile/` contient le README de mon profil GitHub (à copier dans le repo `YurriDev/YurriDev`).

Design inspiré du portfolio de [Vince Linise](https://vincelinise.com) ([code source](https://github.com/ecnivtwelve/vincelinise.com)).
