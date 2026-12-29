# irfanbulut.github.io

Source of <https://irfanbulut.github.io>, a personal academic website built with
[Jekyll](https://jekyllrb.com) and the [Academic Pages](https://github.com/academicpages/academicpages.github.io)
theme. GitHub Pages rebuilds the site on every push to `master`.

## Editing content

| What | Where |
|---|---|
| Name, employer, profile links | `_config.yml` |
| Home page and CV | `_pages/about.md`, `_pages/cv.md` |
| Menu | `_data/navigation.yml` |
| Papers | one file per paper in `_publications/` |
| Supervised theses and projects | one file per project in `_supervision/` |

To add a paper or a project, copy an existing file and edit it. The publications page, the CV and
the home page pick up new papers automatically. For papers, `category` is `books`, `manuscripts`
(journals) or `conferences`, and `link` is the DOI link; leave `link` out if there is none yet.

## Previewing locally

With Docker, from this folder:

```bash
docker build -t irfan-site .
```

```bash
docker run --rm -p 4000:4000 -v "$PWD":/usr/src/app irfan-site
```

Then open <http://localhost:4000>.

## Layout

- `_layouts/`, `_includes/`: page templates
- `assets/`: one stylesheet, one small script and the icon fonts; there is no build step
- `images/`: profile photo and favicon

Changes are recorded in [CHANGELOG.md](CHANGELOG.md). The theme is MIT licensed, see [LICENSE](LICENSE).
