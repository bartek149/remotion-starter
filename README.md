# Remotion Starter

Remotion z React i TypeScript. Kompozycja `Main` w `src/Root.tsx` ma czarne tło,
rozdzielczość 1920 × 1080, 30 kl./s i trwa 5 sekund.

## Uruchomienie

Zainstaluj Node.js 24 i w katalogu sklonowanego repozytorium uruchom:

```powershell
npm.cmd ci
npm.cmd run dev
```

Otwórz adres wypisany w terminalu i wybierz kompozycję `Main`. Na macOS i Linuxie
użyj `npm` w miejsce `npm.cmd`.

## Sprawdzenie i eksport

`npm run check` sprawdza TypeScript i ESLint. `npm run render` zapisuje film do
`out/main.mp4`. Przy pierwszym eksporcie Remotion może pobrać przeglądarkę.
