# MagicBricks Property Portal

A responsive, front-end real estate discovery portal inspired by Indian property marketplaces. It is implemented with semantic HTML, custom CSS and vanilla JavaScript; it has no build step or runtime dependencies.

## Run locally

Open `index.html` in a modern browser, or serve this directory with any static file server. All three application files are in the project root:

- `index.html` — page structure, dialogs and sections
- `styles.css` — design tokens, responsive layout and component styling
- `script.js` — property data, rendering, search and interactions

The hero photo currently loads from Unsplash. If offline, the CSS background falls back to its charcoal color and the property cards use locally generated inline SVG illustrations.

## Features

- Sticky multi-tier navigation, city selector, local account state, and a two-step free property listing flow.
- Six search modes (Buy, Rent, PG, Plot, Commercial and New Projects), locality suggestions, type and budget controls, BHK filters, quick collections, sorting and live counts.
- Search refinements include comma-separated locality terms, furnished/availability/area filters, 4+ BHK matching, unit-price and area sorting, keyboard-navigable suggestions, and removable active-filter chips.
- 28+ example listings across seven Indian markets, responsive list/map views, approximate map pins, property detail views, shortlist, lead and site-visit forms, and comparison of up to three properties.
- Recently viewed properties are saved in local storage, deduplicated and ordered by latest view, capped at six, and removable with Clear history.
- Home-loan EMI calculator with principal/interest visualization, property valuation estimate, locality price trends, and buy-versus-rent estimate.
- Featured project carousel, expandable legal and home-buying guides, activity dashboard, and multi-column footer.
- Shortlists, recently viewed properties, account label, inquiries, site visits and posted listings persist in browser `localStorage`. This is a front-end demonstration: it does not connect to a real estate database, authenticate accounts, submit actual leads, or provide verified market/financial advice. Contact details displayed after a lead form are clearly marked as demo data.

## Branding & logo assets

- `assets/images/magicbricks-logo.png` contains the supplied full MagicBricks logo.
- `assets/images/magicbricks-logo-horizontal.png` is the responsive horizontal lockup used in the header, hero, login dialog and footer.
- `assets/images/magicbricks-mark.png` is the house-mark icon used for the favicon, touch icon and compact mobile header.
- Use relative paths from `index.html`; keep logo images inside their aspect-preserving containers.

## Notes

The city/locality rates, project details, properties, RERA identifiers and calculator assumptions are sample demonstration data; verify all details with the relevant owner, developer, financial institution or authority before relying on them. The portal does not collect or transmit form data to a server. Data is stored only in the current browser profile and can be cleared by removing this site's local storage.
