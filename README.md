# Mainak Kar's website

https://flowfish22.github.io/

## Which file to edit?

| File | Content |
| --- | --- |
| `index.html` | The page: about, research, publications, talks, posters, code, teaching, contact |
| `site.css` | The colours of this site |
| `files/` | PDFs and the side figure |
| `tools/figure.mjs` | The computation that draws the side figure |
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

## Change the side figure

The figure is `files/dam-break.svg`. To use a photo instead, add it to `files/`
and change the `<img src=...>` line at the top of `index.html`. To redraw the
figure with other parameters, edit `tools/figure.mjs` and run
`node tools/figure.mjs`.

## If something breaks

If the page looks wrong, a tag is probably not closed: each `<article>` needs
its `</article>`, each `<section>` its `</section>`. "History" shows every
earlier version of a file.
