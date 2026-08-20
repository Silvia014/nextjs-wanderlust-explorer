# Wanderlust Explorer

A multi-page React + Next.js app for Wanderlust Labs' MVP: browse, search, filter,
and save experiences from a 100-item local dataset. Built with Next.js 16
(App Router), TypeScript, and Tailwind CSS v4, mobile-first.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run build   # production build
npm run lint     # eslint
```

## Pages

| Route                  | Purpose                                                        |
|-------------------------|------------------------------------------------------------------|
| `/`                      | Home — hero + CTA into the explorer                              |
| `/experiences`           | Explorer — search, filters, results grid, all synced to the URL |
| `/experiences/[id]`     | Detail — full info for one experience, read from the local dataset by ID |
| `/favorites`            | Favorites — experiences the user has hearted this session        |
| `/profile`              | Profile — simulated user + saved-favorites count                 |

## How the pieces fit together

- **Dataset** — `src/data/experiences.ts` holds a static, hand-generated array of
  100 `Experience` objects (see `src/types/experience.ts` for the interface):
  `id`, `title`, `description`, `category`, `destination`, `price`, `rating`,
  `durationHours`, `imageUrl`. It was produced with a small seeded generator
  script for variety, then baked into a plain TypeScript literal — there's no
  runtime generation, so it reads and type-checks like any other static file.
- **`useExperiences`** (`src/hooks/useExperiences.ts`) — the custom hook that
  owns search/category/destination state, regex-filters the dataset
  (`new RegExp(term, "i")` against `title`), and syncs the active filters to
  the URL query string with `useRouter` + `usePathname`, so
  `/experiences?search=vela&category=Adventure&destination=Kotor%2C%20Montenegro`
  is always a valid, shareable, prefilled view. On mount it seeds its state
  from `useSearchParams`, so a pasted link lands already filtered.
- **`useFavorites`** (`src/hooks/useFavorites.tsx`) — a `useState` for the
  favorited IDs, lifted into a small Context provider mounted once in the
  root layout. This is the one spot where "props drilling" wasn't practical:
  since Favorites is its own route, sharing a single in-memory `useState`
  across `/experiences`, `/favorites`, and `/profile` needs something above
  all three pages. The Context is just a thin pass-through for that same
  `useState` — no external store, no `localStorage` (favorites intentionally
  reset on a full reload, per spec).
- **Components** — `Navbar`, `SearchBar`, `FilterBar`, `ExperienceCard` are all
  presentational; they take props/hooks and render, no fetching or routing
  logic baked in beyond `usePathname` for the active nav link.
- **`useEffect`** is used in two places: syncing the URL when filters change
  (`useExperiences`), and updating `document.title` to match the open
  experience on the detail page.

## Design References

Before building, I looked at three real interfaces that match the "clean
discovery UI with cards, search, and filters" brief, plus one historical
reference for the visual motif:

1. **GetYourGuide search results page** — the pattern of a persistent search
   bar, a filter rail (category, price, duration, rating), a live result
   count, and a photo-forward card per activity is basically the blueprint
   for `/experiences`. ([overview of the GYG search UI](https://www.thetraveler.org/step-by-step-guide-to-booking-tours-on-getyourguide/))
2. **Airbnb's listing/experience cards** — rounded photo card, a heart-shaped
   save toggle in the top-right corner, and a lean meta block (title,
   location, price, rating) underneath. I borrowed the card anatomy and the
   heart-toggle placement, but swapped Airbnb's single coral accent for the
   navy/gold/rust palette below. ([Airbnb card system breakdown](https://superdesign.dev/blog/airbnb-design-system))
3. **Vintage airmail envelope stripes** — the red/navy diagonal stripe border
   used on mid-century airmail envelopes became the app's signature edge
   treatment (`.airmail-edge` in `globals.css`), used under the navbar, on
   the hero, and on the detail page's photo. ([history of the airmail stripe border](https://philatelythings.wordpress.com/2016/02/21/air-mail-images-iconography/))

### Design system

- **Palette** — Voyage Navy `#16233A` (nav, hero, text), Airmail Cream
  `#F7F2E4` (page background), Brass Gold `#C6A15B` (CTAs, ratings, price),
  Stamp Rust `#C1502E` (favorites, active category), Pine Green `#33513C`
  (secondary/nature accent).
- **Type** — a serif display face for headlines (set in italics for warmth),
  a neutral sans for body copy, and a monospace face for anything
  data-shaped: prices, ratings, destinations, category stamps — like fields
  on a ticket.
- **Signature elements** — the diagonal airmail stripe as a recurring edge;
  experience cards styled like ticket stubs with a perforated "tear line"
  between the photo and the details; the category badge rendered as a
  slightly rotated rubber stamp.

## Known constraints (by design)

- No external state library — all state is native `useState`/`useContext`.
- No `localStorage` — favorites are session-only, as specified.
<<<<<<< HEAD
- Images are placeholder URLs (`picsum.photos`) rather than real photography.
=======
- Images are placeholder URLs (`picsum.photos`) rather than real photography.
>>>>>>> accd86c9a9bfcdbe1fdec1fc56995f66c66cecdf
