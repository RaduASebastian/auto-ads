# Platforma Anunțuri Auto 

Aplicație React (Vite) pentru gestionarea anunțurilor auto: **adăugare, editare, ștergere**, cu **filtrare** și **sortare**, **validare**, **toasts** și **tema light/dark**. Datele sunt salvate în **LocalStorage**. Layout **responsive** (mobil/tabletă/desktop).

## Demo Live
resplendent-twilight-addab2.netlify.app
---

## Funcționalități
- CRUD complet (Create/Read/Update/Delete)
- Filtrare: text (brand/model) + preț minim/maxim
- Sortare: după dată, an sau preț (asc/desc)
- Validare formular (câmpuri obligatorii + numerice corecte)
- Notificări Toast (success/error)
- Tema **Light/Dark** (persistă între sesiuni)
- Layout **responsive** (1–3 coloane)
- Hook-uri personalizate: `useLocalStorage`, `useToasts`

## Tehnologii
- **HTML5**, **CSS3** (Grid/Flex + variabile CSS)
- **JavaScript (ES6+)**
- **React** (componente funcționale, `useState`, `useEffect`, `useMemo`)
- **Vite** (dev server & build)

---

## Rulare local
```bash
npm install
npm run dev
