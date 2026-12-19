# Updating portfolio content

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
