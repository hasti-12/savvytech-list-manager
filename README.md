# SavvyTech List Manager

A fast, typed list manager built with React + TypeScript. Create, edit, and delete items with smooth UX and local persistence.

## Why this stack
- **Vite**: Lightning-fast dev server and optimized builds
- React 18 + TypeScript: modern, typed UI development
- Zustand: minimal, predictable state with clean CRUD actions
- Zod + React Hook Form: robust validation and DX
- Tailwind CSS: rapid styling with a consistent design system
- Framer Motion: subtle animations without extra weight
- React Hot Toast: instant feedback

## Features
- Typed CRUD (create, edit, delete)
- LocalStorage persistence (data survives refresh)
- Polished UI: hero header, empty state, confirm dialog
- Accessible inputs with validation errors
- Toasts for create/edit/delete

## Quick Start
```bash
# Install deps
npm install

# Start dev server (Vite)
npm start
# or
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview
```
If PowerShell blocks scripts:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; npm start
```

## Project Structure
```
src/
  components/
    ui/            # Button, Input, Textarea, ConfirmDialog
    ItemModal.tsx  # Create/Edit modal (react-hook-form + zod)
    ListItem.tsx   # Single list item card
  store/           # Zustand store (items, loading, error + CRUD)
  services/        # StorageService (LocalStorage read/write)
  hooks/           # useListItems (selector)
  types/           # Type aliases (no interface/any)
  utils/           # date utils, validation, classnames helper
  App.tsx          # Main page (hero, list, modals, toasts)
  index.tsx        # Root mount + global Toaster
```

## How it works
1) On startup the store hydrates items from LocalStorage via `StorageService.getItems()`.
2) Actions (`addItem`, `updateItem`, `deleteItem`) update in-memory state (reactive UI) and persist to LocalStorage.
3) Forms are validated by Zod; success/error toasts notify the user.

## Store API (Zustand)
- `items: ListItem[]`, `loading: boolean`, `error: string | null`
- `addItem(data: { title; subtitle; date? })`
- `updateItem(data: { id } & Partial<{ title; subtitle; date }>)`
- `deleteItem(id: string)`
- `clearError()`

## Customization
- Colors/theme: `tailwind.config.js` (primary = emerald, gradient → teal)
- Toast style/position: `src/index.tsx`
- Dialogs/forms/texts: `src/components/`

## Conventions
- Type aliases only (no `interface`, no `any`)
- Dates are safely formatted (invalid inputs won’t crash)
- Icons via `react-icons/lu`

## Troubleshooting
- Toast not visible: ensure `Toaster` is mounted in `index.tsx` and no overlay covers UI (it uses high z-index).
- PowerShell policy: use the command above to bypass for this session.
