# Component specs: Chrome-inspired browser UI

All values reference tokens in `tokens.json` / `tokens.css`. Icons: Lucide (outline,
20px default). Keyboard and screen reader behaviour is part of every spec.

## Tab
  variants  regular, active, pinned, muted/loading
  sizes     height 40px; min-width 80px; max-width 240px (icon-only 40px when pinned)
  states    default, hover (surface-raised), selected (bg + shadow-card), focus-visible (2px accent ring), close affordance on hover/selected, 60-char title truncates with ellipsis and full title in tooltip
  tokens    bg surface (active: bg), text text / text-muted, radius lg lg (top corners), font xs/500, gap space-2
  a11y      role="tab" in a tablist, aria-selected, arrow-key navigation, accessible label includes title and state
  used on   S01

## IconButton
  variants  ghost, toggled, disabled
  sizes     sm 32px, md 36px (hit target 36px, icon 20px)
  states    default, hover (rgba text .08), active (rgba text .12), focus-visible (2px accent ring), disabled (opacity .38), loading (label kept for screen readers)
  tokens    bg transparent, text text-muted / text on hover, radius pill, motion fast
  a11y      real <button>, aria-label required, aria-pressed for toggles, tooltip on hover and focus
  used on   S01, S02, S03, S05, S06

## Omnibox (address/search field)
  variants  idle, focused, suggestions open, secure/site-controls
  sizes     height 36px, full width of toolbar minus icon buttons; 390px: flex-1 min 0
  states    default, hover (surface-raised), focus-visible (2px accent ring + surface-raised), filled (URL truncated from the left), suggestions popover (shadow-pop), error (danger border), disabled
  tokens    bg surface / surface-raised on focus, border border-input, text text, radius pill, font sm, space-3 inline padding
  a11y      <input type="text"> with visible or aria label "Address and search bar", combobox + listbox for suggestions, arrow keys + Enter, announces site-control state
  used on   S02, S04

## Button
  variants  primary, secondary, ghost, danger
  sizes     sm 32px, md 36px, lg 40px
  states    default, hover, active, focus-visible (2px accent ring), disabled, loading (label preserved for screen readers)
  tokens    primary bg accent / text on-accent; secondary bg surface / text text / border border; radius pill, font sm/500, space-4 inline padding
  a11y      real <button>, visible focus, loading keeps the label for screen readers
  used on   S04, S06, S07, S08

## MenuRow
  variants  command, checkbox, submenu, destructive, shortcut-labelled
  sizes     min-height 40px, horizontal padding space-4, icon 20px, gap space-3
  states    default, hover (surface-raised), active, focus-visible (2px inset accent ring), disabled (opacity .38), checked
  tokens    bg transparent, text text / danger, radius md, font sm, shadow-pop on the menu container
  a11y      role="menuitem" / "menuitemcheckbox", arrow-key navigation, aria-keyshortcuts when a shortcut is shown
  used on   S05, S06

## ShortcutTile
  variants  shortcut, folder, add-shortcut
  sizes     square 64px tile + 12px label, grid gap space-2
  states    default, hover (shadow-card + surface-raised), focus-visible (2px accent ring), dragging, long label wraps to 2 lines then ellipsis
  tokens    bg surface, text text-muted, radius lg, font xs
  a11y      real <button> or <a> with alt text on any image, descriptive aria-label with the site name
  used on   S04

## Card (feed / settings group)
  variants  feed-card, settings-section
  sizes     padding space-4, gap space-2; max width layout-max-content
  states    default, hover (shadow-pop for interactive cards), focus-visible (2px accent ring), empty (illustration + fresh empty-state copy), loading (skeletons, not spinners)
  tokens    bg surface-raised, border border, shadow-card, radius lg, text text / text-muted
  a11y      semantic <section> with heading; interactive children are keyboard reachable in DOM order
  used on   S04, S06, S08

## SettingsRow
  variants  toggle, select, text-field, link, controlled-by-policy
  sizes     min-height 48px (two-line 64px), label gap space-3; mobile stacks at 390px
  states    default, hover, focus-visible (2px accent ring), disabled, error (danger text beneath field), long label wraps
  tokens    bg bg / surface, border border, text text / text-muted, radius md, font sm
  a11y      explicit <label for> on every control, aria-describedby for error text, role="status" for saved confirmation
  used on   S06, S08

## Dialog / Bubble
  variants  site-permissions, confirmation, form
  sizes     width min(400px, calc(100vw - 32px)), padding space-6, gap space-4
  states    default, loading (skeletons in content, buttons disabled), error (danger message), overflow scroll on short viewports
  tokens    bg surface-raised, border border, shadow-pop, radius xl, font base / text-muted for body
  a11y      role="dialog" aria-modal="true" with accessible name, focus trapped and restored, Escape closes, focus starts on the first control
  used on   S02, S07

## Toggle
  variants  on, off, disabled
  sizes     track 40x24px, thumb 18px
  states    default, hover, focus-visible (2px accent ring), on (accent track), off (border-input track), disabled (opacity .38)
  tokens    accent / border-input, surface-raised thumb, motion base
  a11y      real <button role="switch" aria-checked>, labelled by its settings row, Space/Enter toggles
  used on   S07, S08
