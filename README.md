# PlexBlocks - Advanced Button Group for Block Editor

**Version:** 1.0.0 | **Requires WordPress:** 6.3+ | **Tested up to:** 7.2 | **Requires PHP:** 7.4+ | **License:** GPLv2 or later

A clean and lightweight WordPress block plugin for creating button groups and call-to-action rows right inside the Gutenberg block editor—without writing custom CSS.

## What You Get

This plugin adds two blocks under the **PlexBlocks** category:

- **Button Group (`plexblocks/button-group`)**: Parent container that manages layout, spacing, alignment, equal widths, connected grouping, and mobile stacking.
- **Button Item (`plexblocks/button-item`)**: Individual button block with inline text editing, link settings, presets, variants, sizes, built-in SVG icons, and full color/spacing controls.

## Features

### Group Layout Controls
- **Direction**: Arrange buttons in a **Row** or **Column**.
- **Alignment**: Left, Center, Right, or Space Between.
- **Gap & Wrap**: Adjust spacing between buttons (`0` to `40px`) and toggle line wrapping.
- **Equal Width**: Make all buttons inside the group share the same width.
- **Connected Group**: Join buttons together with zero gap and rounded outer corners on the first and last button.
- **Stack on Mobile**: Automatically stack buttons full-width on screens `781px` and below.

### Button Presets, Variants & Sizes
- **Presets**: One-click **Solid**, **Soft**, **Outline**, and **Dark** styles.
- **Variants**: **Fill**, **Outline**, and **Ghost**.
- **Sizes**: **Small**, **Medium**, and **Large**, plus a **Full width** toggle.

### Built-in Inline SVG Icons
- **8 Built-in Icons**: Arrow Right, Arrow Up Right, Download, Mail, Phone, Cart, Play, and Check.
- **Searchable Picker**: Quickly filter icons by name in the block sidebar.
- **Icon Position & Size**: Place the icon on the Left or Right and adjust its size (`10` to `36px`).
- **No External Font Bloat**: Pure inline SVGs with zero extra font files or external network calls.

### Link & SEO Options
- Optional URL field (renders as `<span>` if empty, `<a>` when a URL is set).
- **Open in new tab** (`target="_blank"` with automatic `noopener noreferrer`).
- **Add `nofollow`** and **Add `sponsored`** toggles.

### Detailed Per-Button Styling
- Colors for Background, Text, Border, Hover background, and Hover text.
- Font size (`10` to `32px`), font weight (`300` to `900`), vertical/horizontal padding, border width, border radius (`0` to `999px`), and custom box shadow.

## Developer Credits

PlexBlocks is developed and maintained by the team at [ConicPlex](https://conicplex.com). We build clean, lightweight WordPress blocks and plugins to help websites look neat and work well for everyday businesses.

## Credits & 3rd Party Services

[ConicPlex](https://conicplex.com/): PlexBlocks - Advanced Button Group for Block Editor includes an optional deactivation feedback form on the Plugins screen. No data is sent automatically on activation, updates, deactivation (if skipped), or uninstallation, and no administrator email address is collected. Only if you select a feedback reason and click "Submit & Deactivate", an HTTPS request is sent to ConicPlex containing your selected feedback, site URL, plugin name, plugin text domain, plugin version, WordPress version, site language, and site timezone. [Privacy Policy](https://conicplex.com/privacy-policy/), [Terms & Conditions](https://conicplex.com/terms-conditions/).

## Changelog

### 1.0.0
- Initial release with **Button Group** and **Button Item** blocks.
- Added group layout controls (row/column direction, alignment, gap, wrap, equal width, connected group, and stack on mobile).
- Added per-button presets (Solid, Soft, Outline, Dark), variants (Fill, Outline, Ghost), sizes (Small, Medium, Large), and full-width toggle.
- Added 8 built-in inline SVG icons with a searchable picker, left/right position, and size control.
- Added link and SEO controls (open in new tab with `noopener noreferrer`, `nofollow`, `sponsored`) plus color, border, typography, padding, and shadow settings.
- Added an optional deactivation feedback modal on the Plugins screen.

## Upgrade Notice

### 1.0.0
Initial release of PlexBlocks - Advanced Button Group for Block Editor.

## License

GPL-2.0+ — see `readme.txt` for details.
