=== PlexBlocks - Advanced Button Group for Block Editor ===
Contributors: conicplex, husenmemon, sajilmemon
Tags: buttons, button group, cta, gutenberg, block editor
Requires at least: 6.3
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Build clean button groups and CTA rows with built-in SVG icons, presets, mobile stacking, and per-button styling in the WordPress block editor.

== Description ==

Need to put two or more buttons side by side—like "Get Started" and "Watch Demo"—without struggling with theme CSS or messy spacing?

**PlexBlocks - Advanced Button Group for Block Editor** gives you a parent **Button Group** block and individual **Button Item** blocks inside the WordPress Gutenberg editor. You can arrange buttons in a row or column, match their widths, join them into a connected bar, add icons, and style each button the way you want.

It is made for real-world websites like business homepages, landing pages, pricing tables, download sections, and contact banners—simple to set up and easy to maintain.

### Two Clean Blocks That Work Together

* **Button Group:** Controls the overall layout—direction, alignment, gap between buttons, wrapping, equal widths, mobile stacking, and connected grouping.
* **Button Item:** Lets you edit the button text, link, SEO attributes, preset, variant, size, icon, and colors for each button separately.

### Layout Controls for Any Section

* **Row or Column Direction:** Place buttons side by side in a row or stack them one below the other in a column.
* **Flexible Alignment:** Align the group to Left, Center, Right, or Space Between.
* **Gap & Wrapping:** Set the exact gap (0px to 40px) between buttons and choose whether buttons wrap to the next line when space is tight.
* **Equal Width Buttons:** Make every button in the group take the same width with a single toggle.
* **Connected Group Mode:** Join buttons together with zero gap and rounded outer corners on the first and last buttons—great for toggle-style or split action bars.
* **Stack on Mobile:** Turn on one toggle so buttons automatically stack at full width on mobile screens (`781px` and below).

### Ready-Made Presets, Variants & Sizes

Save time with built-in styling options for each Button Item:

* **Design Presets:** Pick from **Solid**, **Soft**, **Outline**, or **Dark** in one click.
* **Button Variants:** Switch between **Fill**, **Outline**, and **Ghost** styles.
* **Sizes & Full Width:** Choose **Small**, **Medium**, or **Large**, or make any individual button span 100% width.

### Built-in Local SVG Icons (No Extra Font Files)

* **8 Ready-to-Use Icons:** Arrow Right, Arrow Up Right, Download, Mail, Phone, Cart, Play, and Check.
* **Quick Icon Search:** Filter icons by name right inside the sidebar.
* **Position & Size:** Show the icon on the Left or Right side of the label, and adjust icon size (`10px` to `36px`).
* **Pure Inline SVG:** No heavy icon font libraries or extra external CSS files are loaded on your site.

### Link & SEO Controls

* **Optional URL:** Add a link when needed; if no URL is added, the button stays as a clean `<span>` element.
* **Open in New Tab:** Opens the link in a new tab and automatically adds `noopener noreferrer` for safety.
* **SEO Attributes:** Easily add `nofollow` or `sponsored` (`rel`) flags with simple toggles.

### Detailed Style Controls Per Button

Fine-tune every button right from the block sidebar:

* **Colors:** Set Background, Text, Border, Hover background, and Hover text colors.
* **Typography:** Adjust font size (`10px` to `32px`) and font weight (`300` to `900`).
* **Spacing & Borders:** Customize vertical padding, horizontal padding, border width (`0px` to `8px`), border radius (`0px` to `999px` pill shape), and custom box shadow.

### Lightweight & Built for WordPress Standards

* Uses CSS custom properties (CSS variables) for clean styling.
* Zero jQuery or extra JavaScript loaded on the frontend.
* Works smoothly with both classic themes and Full Site Editing (FSE) block themes.

== Installation ==

Setting up PlexBlocks Advanced Button Group takes just a minute:

= From WordPress Dashboard =
1. Go to **Plugins > Add New Plugin** in your WordPress admin.
2. Search for **PlexBlocks Advanced Button Group**.
3. Click **Install Now**, and then **Activate**.

= Manual Upload =
1. Download the plugin `.zip` file.
2. In your WordPress admin, open **Plugins > Add New Plugin > Upload Plugin**.
3. Select the `.zip` file, click **Install Now**, and then **Activate Plugin**.

= How to Use =
1. Open any post or page in the WordPress block editor.
2. Click the **+** icon and search for **Button Group** (under the **PlexBlocks** category).
3. It adds a group with two buttons ready to edit.
4. Click on any button to change its text, URL, preset, icon, or colors, or select the outer **Button Group** block to adjust alignment, gap, and mobile stacking.

== Frequently Asked Questions ==

= Can I give each button inside the group a different color and style? =
Yes. The outer Button Group handles layout (direction, alignment, gap, connected mode), while every Button Item has its own preset, variant, size, icon, and color settings.

= Do I need to write any CSS? =
No. All common controls—colors, hover colors, padding, border width, border radius, font size, font weight, and box shadow—are available directly in the block sidebar.

= Will the buttons look proper on mobile phones? =
Yes. You can turn on **Wrap buttons** for natural wrapping, or enable **Stack on mobile** on the Button Group so buttons stack neatly at full width on screens `781px` and below.

= Do the icons slow down my website? =
No. Icons are rendered as small inline SVGs directly in the HTML, so your site does not load external icon fonts or extra icon stylesheets.

= Can I add nofollow or sponsored to affiliate or partner links? =
Yes. Each Button Item has simple toggles for **Open in new tab**, **Add nofollow**, and **Add sponsored**.

= What happens if I deactivate the plugin? =
A small optional feedback box will ask why you are deactivating so we can improve the plugin. You can always click **Skip & Deactivate** if you do not want to share anything.

== Screenshots ==

1. Button Group block in the WordPress block editor with two styled CTA buttons.
2. Button Group layout controls for direction, alignment, gap, equal width, and mobile stacking.
3. Button Item settings with presets, icon picker, link options, and custom colors.
4. Examples of connected, outline, soft, and solid button groups on the frontend.

== Developer Credits ==

PlexBlocks is developed and maintained by the team at [ConicPlex](https://conicplex.com). We build clean, lightweight WordPress blocks and plugins to help websites look neat and work well for everyday businesses.

== Credits & 3rd Party Services ==

[ConicPlex.com](https://conicplex.com/): PlexBlocks - Advanced Button Group for Block Editor includes an optional deactivation feedback form on the Plugins screen. No data is sent automatically on activation, updates, deactivation (if skipped), or uninstallation, and no administrator email address is collected. Only if you select a feedback reason and click "Submit & Deactivate", an HTTPS request is sent to ConicPlex containing your selected feedback, site URL, plugin name, plugin text domain, plugin version, WordPress version, site language, and site timezone. [Privacy Policy](https://conicplex.com/privacy-policy/), [Terms & Conditions](https://conicplex.com/terms-conditions/).

== Changelog ==

= 1.0.0 =
* Initial release with Button Group and Button Item blocks.
* Added group layout controls (row/column direction, alignment, gap, wrap, equal width, connected group, and stack on mobile).
* Added per-button presets (Solid, Soft, Outline, Dark), variants (Fill, Outline, Ghost), sizes (Small, Medium, Large), and full-width option.
* Added 8 built-in inline SVG icons with searchable picker, position, and size controls.
* Added link and SEO controls (open in new tab with noopener noreferrer, nofollow, sponsored) and full color, border, typography, padding, and shadow settings.
* Added optional deactivation feedback modal on the Plugins screen.

== Upgrade Notice ==

= 1.0.0 =
Initial release of PlexBlocks - Advanced Button Group for Block Editor.
