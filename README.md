# DevBlog | CSEC Dev Bootcamp

A multi-page React blog built for the CSEC Dev Bootcamp (Session 4: Hooks, Routing and Forms).

**Live demo:** https://react-blog-app-65kr.vercel.app/

## Pages

- `/` Post list (featured post + grid)
- `/posts/:id` Post detail (works when opened directly)
- `/new` New post form
- `/about` About
- `*` 404 page

## Requirements covered

- Shared navbar with a highlighted active link (`NavLink`)
- Detail page reads its id with `useParams`
- Posts load with `useEffect` from an API, with loading, error (with retry), and empty states
- Controlled form with labels and per-field validation; a valid submit adds the post and navigates home with no page reload
- Responsive layout for mobile

## Notes

- New posts are stored in React state, so they reset on refresh (the public API can't save them)
- Author names and tags shown on API posts are generated for display

## Tech

React (Vite), React Router, plain CSS

## Run locally

```bash
npm install
npm run dev
```
