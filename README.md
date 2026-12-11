# Strona firmowa – Oskar Poprawski

Strona firmowa w Vue 3 + Vite, publikowana automatycznie na GitHub Pages.

## Edycja treści

Wszystkie dane firmy (nazwa, usługi, kontakt, NIP, REGON, adres) są w pliku `src/company.js`.

## Praca lokalnie

```bash
npm install
npm run dev      # podgląd na http://localhost:5173
npm run build    # wersja produkcyjna w katalogu dist/
```

## Publikacja

Każdy push na gałąź `main` uruchamia workflow `.github/workflows/deploy.yml`, który buduje stronę i publikuje ją na GitHub Pages.
W ustawieniach repozytorium (Settings → Pages) źródłem musi być **GitHub Actions**.
