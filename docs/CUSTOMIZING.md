# Customising the site

Open any file with Notepad or VS Code. Save, then commit and push with GitHub Desktop.

- **Your name and text:** edit `index.html`. Search for "Babatunde" and the About paragraphs.
- **Contact form email:** open `script.js`, find `OWNER_EMAIL` and put your email address between the quotes. Until then the form shows a clear "not connected" message.
- **Projects:** in `index.html` copy one `<li class="project">` block. Change the title, text, tags and the GitHub link. The `data-tags` values (`html css js api`) feed the filter buttons.
- **Skills:** change the `data-level` number (30, 60, 65, 80 or 85) and the label on each skill.
- **Colours:** at the top of `style.css`, edit the values under `:root` (light) and `:root[data-resolved="dark"]` (dark).
- **Resume:** replace `resume.pdf` with your own file, keeping the same name.
- **Icons:** replace the PNG files in `assets/icons/` with your own, keeping sizes 192, 512 and a 512 maskable version with extra padding.
- **Social image:** replace `assets/og-image.png` (1200 x 630).
- **After big changes:** open `sw.js` and change `VERSION` (for example to `v2`) so visitors get the new files.
