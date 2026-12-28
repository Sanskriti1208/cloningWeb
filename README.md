# BST Innovation Lab Website

A responsive, framework-free HTML/CSS/JavaScript implementation based on the supplied BST Innovation Lab brief and exported assets.

## Run locally
1. Keep all files in the same folder.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Internet access is used only to load the Manrope font from Google Fonts. A local/system sans-serif fallback is defined.

## Included interactions
- Responsive navigation with hamburger menu on tablet/mobile.
- Smooth in-page navigation.
- Single-open FAQ accordion with plus/minus indicator.
- Stats count-up animation triggered by IntersectionObserver.
- Hover lift effects on build and join cards.
- Reduced-motion preference support.

## Notes
The provided Figma URL was not accessible in this environment. The layout and copy are therefore a faithful implementation of the supplied written specification, colour/type/layout sheet, and provided logo/cube exports—not a verified pixel-for-pixel comparison against the full Figma canvas. Replace the sample copy if the Figma contains exact text not present in the brief.


## Beginner-friendly code choices
- Class names use camelCase, for example `heroCopy` and `faqQuestion`.
- There are no `<span>` tags or ARIA attributes.
- Main page sections use an `id` for navigation and styling instead of also having a `class`.
- `<b>` makes text visually bold. `<strong>` is a semantic tag that means the text is important; it is not a numbering feature. The number counters are ordinary elements whose text is updated by JavaScript.


## CSS notes
The CSS has been kept in separate, readable blocks with one property per line. It uses simple colour variables, class selectors, IDs for the main sections, and two responsive breakpoints. The custom radius variables and unused content-width variable have been removed.
