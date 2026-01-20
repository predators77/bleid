# e-svitlo (MVP)

МVP сайту "як energy-ua": область → місто → вулиця → будинок → сторінка графіка + сторінка черги.

## Запуск локально

1) Встанови Node.js 18+
2) Встанови залежності:

```bash
npm install
```

3) Запуск:

```bash
npm run dev
```

Відкрий: http://localhost:3000

## Де лежать дані

- `data/places.zakarpat.json` — міста/вулиці/будинки + графік
- `data/regions.json` — список областей

## Деплой на Vercel

1) Заливаєш репо на GitHub
2) Vercel → New Project → Import
3) Deploy

