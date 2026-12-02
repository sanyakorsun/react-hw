# Library Manager 📚

Екзаменаційний проєкт (Варіант 2) — SPA «Інформаційна система бібліотекаря»
на **React 19 + TypeScript + Vite**. Реалізовано **просунутий рівень (+10 балів)**:
локальний `json-server` + `axios` + **TanStack Query v5** (`useQuery`, `useMutation`, `invalidateQueries`).

## Функціонал

- **/books** — список книг, пошук (назва / автор / видавництво), сортування (назва / автор / кількість примірників),
  додавання, редагування та видалення (з підтвердженням; видалення заблоковано, якщо книга зараз видана).
- **/visitors** — список відвідувачів, пошук (ПІБ / телефон), сортування (ID / ПІБ), одна модалка для створення й редагування.
- **/cards** — картки видачі: ПІБ і назва книги замість ID, пошук і сортування, видача книги (у списку лише `copies > 0`,
  `copies − 1`), повернення (кнопка ↩, `returnDate` = сьогодні, `copies + 1`).
- **/statistics** — Топ-5 книг і Топ-5 відвідувачів (`useMemo`).
- **`*`** — сторінка 404; на корені router є `ErrorBoundary`.
- Пошук і сортування зберігаються в URL: `/books?sort=title&q=кобзар` (`useSearchParams`).
- Стани інтерфейсу: **loading** (скелетон), **error** (з кнопкою «Спробувати ще раз»), **empty**,
  а також блокування кнопок під час збереження (`isSubmitting` / `isPending`).

## Як працюють дані

- `db.json` — «база» json-server з колекціями `books`, `visitors`, `cards` (стартові дані вже всередині).
- `src/api/` — axios-клієнт і модулі `booksApi`, `visitorsApi`, `cardsApi`.
- `useLibraryData` — три `useQuery` (кеш, `staleTime` 30 с).
- `useLibraryMutations` — `useMutation` для CRUD. **Видача** створює картку та робить `PATCH /books/:id` (`copies − 1`),
  **повернення** оновлює картку та збільшує `copies` на 1; після цього викликається `invalidateQueries` для `books` і `cards`,
  тож усі сторінки оновлюються синхронно.
- Налаштований `ReactQueryDevtools` (іконка в кутку екрана у режимі розробки).

## Стек

React 19 · TypeScript (strict, без `any`) · Vite · React Router (Data Mode: `createBrowserRouter` + `RouterProvider`) ·
react-hook-form + zod + @hookform/resolvers · axios · TanStack Query v5 · json-server · CSS Modules.

## Структура

```text
src/
├── api/          axios-клієнт, queryClient, booksApi / visitorsApi / cardsApi
├── layouts/      RootLayout (NavLink + Outlet)
├── pages/        Books, Visitors, Cards, Statistics, NotFound, Error
├── components/   Modal, ConfirmDialog, FormField, TableToolbar, LoadingState, ErrorState, *FormDialog, NewCardDialog
├── hooks/        useLibraryData, useLibraryMutations, useListParams
├── schemas/      Zod-схеми форм
├── types/        Book, Visitor, LoanCard
├── utils/        id, date, errors
├── styles/       index.css, ui.module.css
├── router.tsx
└── main.tsx
```

## Запуск

```bash
npm install
cp .env.example .env     # (необов'язково) адреса API, за замовчуванням http://localhost:3001
npm run dev:all          # одночасно json-server (порт 3001) і Vite
```

Або у двох терміналах: `npm run server` та `npm run dev`.

Інші команди:

```bash
npm run build      # tsc -b && vite build
npm run lint       # eslint
npm run db:reset   # повернути db.json до початкових даних (з db.seed.json)
```
