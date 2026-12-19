![Vercel Deploy](https://deploy-badge.vercel.app/vercel/wichayutdew?style=plastic)
[![codecov](https://codecov.io/gh/wichayutdew/portfolio/graph/badge.svg?token=tJ5l4KnkAe)](https://codecov.io/gh/wichayutdew/portfolio)

# bun-react-template

To install dependencies:

```bash
bun install
```

To start a development server:

```bash
bun dev
```

To run for production:

```bash
bun start
```

This project was created using `bun init` in bun v1.3.14. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

## Updating portfolio content

Projects, article links, and the CV come from the public `portfolio-blob` store.
Project cards share a built-in folder icon.

- **Projects and articles:** Download the current
  [portfolio-content.json](https://wcpthd3ccsncxtvk.public.blob.vercel-storage.com/portfolio-content.json),
  edit the lists, and keep its revision and `cv.path` while editing.
- **CV:** Export your updated CV as a PDF. Its public pathname stays `cv.pdf`.
- **Dashboard:** In Vercel, open the `portfolio-blob` store and upload the
  updated file under the same name. Leave the random suffix off, set the cache
  lifetime to 60 seconds, and confirm the overwrite. Keep a copy of the current
  file if you may need to restore it.
- **Restore:** Upload a saved copy over the current file in the dashboard.

The public files use a 60-second cache lifetime. Reload the site after the
update propagates. If the JSON is unavailable or invalid, the site shows an
unavailable message for the affected content.
