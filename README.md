# Team Directory: props in practice

Class session: Week 7, Day 3 (Wednesday): Components & Props

## What it does

A team directory that shows each member's role, city, skills and whether they are available. It uses only props (no state). It also shows the total and available counts, and Frontend and Backend sections made from filtered copies of the same data.

## Component tree

```
App
└── TeamDirectory          (src/pages/TeamDirectory.jsx)
    └── Panel              (title + children)
        └── MemberGrid
            └── MemberCard (one per member, key={member.id})
                ├── StatusBadge
                └── ActionButton
```

## Props each component takes

| Component | Props |
| --- | --- |
| `TeamDirectory` | none; it reads `team` from `src/data/team.js` and defines `handleSelect(person)` |
| `Panel` | `title`, `children` |
| `MemberGrid` | `members` (array), `onSelect` (function). Shows "No team members yet." when `members` is empty |
| `MemberCard` | `name`, `role` (default "Team member"), `city` (default "Kigali"), `available`, `skills` (default `[]`), `onSelect` |
| `StatusBadge` | `available` (boolean): green "Available" or red "Busy" |
| `ActionButton` | `variant` ("primary" or "secondary"), `children`, and any normal button props (`onClick`, `aria-label`, …) |

Claudine Ingabire has no `role` or `skills` in the data, so her card shows the defaults ("Team member" and "No skills listed yet").

**View profile:** `TeamDirectory` defines `handleSelect(person)`, which logs the name to the console. It is passed down as `onSelect` through `MemberGrid` to `MemberCard`.

## Why ActionButton uses `{ variant, children, ...buttonProps }`

`variant` is only for choosing the colours, so I take it out before spreading. If it reached the `<button>`, React would warn about an unknown HTML attribute. Every other prop (like `onClick` or `aria-label`) goes into `...buttonProps` and is passed to the button. `type="button"` comes before the spread so a caller can change it, and `className` comes after it so the button always keeps its styling.

## How to run

```bash
npm install
npm run dev
```

Open the browser console and click **View profile** to see the selected name.

## Author

Teta Aline
