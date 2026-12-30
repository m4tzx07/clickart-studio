# Project architecture

- Keep the existing static HTML, CSS and JavaScript site; use Vite to serve the preview and produce deployable output without changing its presentation.

- Store served logo media through Lovable Assets and reference the same pointer URL in static HTML and CSS; keep the favicon as a small local file in public so Vite serves it unchanged.
