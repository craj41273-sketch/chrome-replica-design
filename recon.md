# Recon: Chrome browser (desktop + mobile)

Sources: public product announcements of the Material You / Chrome Refresh 2023
redesign and public UI walkthroughs. No source code, private APIs or copied assets.

## Screens / surfaces

| ID | Surface | Purpose | Components |
| --- | --- | --- | --- |
| S01 | Browser window shell | Tab strip + toolbar + content viewport | Tab, new-tab button, window controls |
| S02 | Toolbar / Omnibox | Navigate, search, site controls, extensions, profile, overflow | Omnibox field, site-info button, icon button, avatar |
| S03 | Bookmarks bar | Saved links and folders | Bookmark chip, folder button, overflow |
| S04 | New Tab page | Search, shortcut tiles, feed cards, Customize Chrome | Search field, shortcut tile, card, side-panel trigger |
| S05 | Overflow menu | Browser commands grouped with icons | Menu row, submenu, separator, shortcut label |
| S06 | Side panel | Bookmarks, reading list, history, Customize Chrome | Panel header, tab list, settings row, colour swatch |
| S07 | Permission / site dialog | Site controls and prompts | Dialog, toggle, primary/secondary button |
| S08 | Settings page | Preferences in grouped sections | Section, settings row, toggle, select, text field |

## Flows
- Navigate: type in omnibox -> suggestions dropdown -> load page.
- Tab management: open, switch, pin, close, new tab.
- Customize appearance: New Tab -> Customize Chrome -> palette / theme -> side panel.
- Site controls: site-info button -> permissions dialog -> allow/block.
- Menu commands: overflow -> icon-labelled rows -> submenu.

## States to design
Default, hover, active/pressed, focus-visible, disabled, loading, selected tab,
incognito/dark theme, long URL or 60-character tab title, 390px and 1440px widths.

## Notes
- Typography in the original uses proprietary Google Sans / Roboto variants;
  rebuild with an open equivalent (Inter + system UI).
- Rounded corners across tabs, omnibox, menus, tiles and side panel.
- Outline-style icons; use an open icon set (Lucide).
- Surface tinting follows the user's palette; record the accent as a role and
  swap its value in `/replica-brand`.
