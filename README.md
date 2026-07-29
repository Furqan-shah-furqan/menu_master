# MenuMaster — Apple Red Dining Edition

A local-first restaurant booking and ordering website with a clean red-and-white Apple-inspired interface.

## Run on Windows

Double-click `START_MENU.bat`.

## Run on macOS or Linux

Open Terminal in this folder and run:

```bash
./start-menu.sh
```

You can also open `index.html` directly, although the included local server scripts are recommended.

## Included experience

- Compact red-and-white Apple-style UI with 35px rounded surfaces
- Animated five-dish hero carousel
- Collapsible animated sidebar controlled from the top-left button
- 40 local transparent food images without artificial black backplates
- Dedicated food-detail pages with ingredients, nutrition, preparation time and price
- Local 3D-style SVG icons
- Table-first booking and multi-item ordering flow
- Live Pending, Ready and Completed order timing
- Two-hour customer edit/delete window
- Orders page and complete admin dashboard
- Local browser persistence, backup and restore
- Responsive desktop, tablet and mobile layouts
- Invisible page scrollbars while retaining scrolling

All app data remains in the browser through `localStorage`.

## Fluid navigation and scrollbar update

- Light, thin page scrollbars on Home, Orders, Story, admin, and long dialogs.
- Dish preview pages remain fully scrollable with the scrollbar hidden.
- Larger Home carousel and menu-card food imagery without enlarging the card shells.
- Larger dish-preview imagery with a restrained hover lift and shadow response.
- Forward and reverse page transitions now use the View Transition API where supported, with a smooth CSS fallback.
- Dish-preview back navigation returns to the menu section with a reverse transition.
