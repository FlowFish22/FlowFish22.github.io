# Mainak Kar's website

Personal website of Mainak Kar, post-doctoral researcher in numerical analysis at
Institut de Mathématiques de Marseille (I2M).

**Online at [flowfish22.github.io](https://flowfish22.github.io/)**

## Which file to edit?

| File | Content |
| --- | --- |
| `index.html` | The page: about, research, publications, talks, posters, code, teaching, contact |
| `site.css` | The colours of this site |
| `files/` | Photo and PDFs |
| `sitemap.xml`, `robots.txt` | For search engines |
| `fancyui/` | Style and menu. **Do not edit.** |

## Edit the site on github.com

1. Open the file, then click the pencil at the top right.
2. Change the text.
3. Click "Commit changes". The site is up to date a few minutes later.

To see the result before publishing: download the folder ("Code", then
"Download ZIP"), edit the file and open it with a double-click.

## Add a publication, a talk or a poster

Copy an `<article>` block of `index.html` and change the text. The
`<p class="date">` line is optional. The left menu updates itself: one line per
`<h2>` title.

## Add a PDF

1. Open the `files` folder, then "Add file" and "Upload files".
2. Link it in the page: `<a href="files/slides.pdf">Slides</a>`

Avoid spaces and accents in file names. Case matters: `Slides.pdf` and
`slides.pdf` are two different files.

## Write formulas

Formulas are written in LaTeX, directly in the page:

```html
<p>Let $\rho$ be the density and $p(\rho) = a \rho^\gamma$ the pressure.</p>
$$\partial_t \rho + \operatorname{div}(\rho u) = 0$$
```

- `$...$` inside a sentence, `$$...$$` for a centred formula.
- Write `\lt` instead of `<`: the browser would read `$a<b$` as a tag.
- A mistyped formula shows in red, the rest of the page still works.
- No formula in `<h2>` titles: the menu cannot display them.

## Change the photo

Replace these files, keeping the same names:

- `files/profile.jpg` and `files/profile.webp`: the photo of the page, square, about 900 x 900 pixels.
- `files/profile-wide.webp`: the whole picture, shown on computers when the mouse is over the photo, 2352 x 1568 pixels.
  The face crop is set in `site.css` (`.photo img`). To drop the effect, delete the `<source media=...>` line in `index.html`
  and everything from the "Photo:" comment to the end of `site.css`.
- `files/share.jpg`: the preview shown when the link is shared, 1200 x 630 pixels.

No WebP version? Delete the `<source ...>` lines above the photo in `index.html`.

## Help search engines find the site

- Link to https://flowfish22.github.io/ from your GitHub profile, your I2M page, ORCID and HAL.
- The title and the description shown in Google are at the top of `index.html`.
- After adding a publication, add it to the `application/ld+json` block too, and
  change the date in `sitemap.xml`.

## If something breaks

If the page looks wrong, a tag is probably not closed: each `<article>` needs
its `</article>`, each `<section>` its `</section>`. "History" shows every
earlier version of a file.
