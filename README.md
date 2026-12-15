# Product Listing Page

A mock e-commerce product listing page built with Next.js, React and TypeScript,
using the [Fake Store API](https://fakestoreapi.com) as its data source. It renders
a responsive product grid (image, title, price, rating, Add to Cart), filters
products by category without a page refresh, loads more products as you scroll,
and inserts configuration-driven full-width content (a promo banner) between
product rows.

## Getting started

```bash
npm install
```

### Environment variables

The API base URL is read from an environment variable — nothing is hard-coded.

1. Copy the example file:

   ```bash
   cp .env.example .env.local
   ```

2. Adjust the value if needed:

   | Variable              | Description                                        | Default                     |
   | --------------------- | -------------------------------------------------- | --------------------------- |
   | `NEXT_PUBLIC_API_URL` | Base URL of the Fake Store API, no trailing slash. | `https://fakestoreapi.com`  |

   The `NEXT_PUBLIC_` prefix exposes the value to the browser, where products
   are fetched. It is also used to allow the API's image host in `next.config.ts`.
   Restart the dev server after changing `.env.local`.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build` (production build), `npm run start` (serve the
build), `npm run lint` (ESLint).

## Configuration

Rich grid content is driven by `config/rich-grid.ts`: each entry sets the
component `type`, the `afterRow` insertion position, and `repeat` (insert again
every `afterRow` rows). Registered component types live in
`components/ProductGrid/rich-registry.ts`; adding a type requires no changes to
the grid itself.

## AI tools used

Built with Qwen Code as an agentic coding partner; conventions for the session
were provided via local instruction files.