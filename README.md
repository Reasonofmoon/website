<a id="readme-top"></a>

<div align="center">

# Read Master — Brand Website

**Responsive brand website for Read Master (리드마스터), a literacy-focused English and Korean essay academy in Okgil-dong, Bucheon.**

[![Live](https://img.shields.io/badge/demo-live-brightgreen)](https://website-one-orcin-65.vercel.app)
![Static](https://img.shields.io/badge/stack-HTML%20%2F%20CSS%20%2F%20JS-blue)
![Vercel](https://img.shields.io/badge/deploy-Vercel-black?logo=vercel)

**English** · [한국어](./README.ko.md)

[Live site](https://website-one-orcin-65.vercel.app)

</div>

---

## ✨ Page sections

| Section id | Content |
|---|---|
| `section-change` | Brand message: children who finish reading also finish their exams |
| `section-evidence` | Evidence from learning science and an analysis of 434 questions from 18 local school exams |
| `section-programs` | Placement by reading level and the 4-step roadmap (READ START · BUILD · LOGIC · MASTER) |
| `section-reviews` | Reviews policy (no made-up testimonials) |
| `section-contact` | Entry literacy diagnosis sign-up |

Brand facts (name, branches, taglines, overview) are kept in [`website.json`](./website.json).

## 🚀 Quick Start

```bash
git clone https://github.com/Reasonofmoon/website.git
cd website
npm start        # runs `npx serve .`
```

No build step: the site is `index.html`, `styles.css` and `script.js`, with images in `assets/`.

## ☁️ Deployment

The repo deploys to Vercel as a static site. [`vercel.json`](./vercel.json) enables clean URLs and long-term caching for `/assets/*`.

> [!NOTE]
> `.vercelignore` keeps the two hashed resource folders (`9Er5bELrhIx3Au_ruqHOck/`, `bMVd8Xl6PJb73_NKdae4qQ/`) and `*.zip` files out of the deployment.

<details>
<summary><b>Project structure</b></summary>

```text
website/
├── index.html      # Single-page site
├── styles.css
├── script.js
├── assets/         # Classroom photos used on the site
├── website.json    # Brand profile data
├── vercel.json     # Clean URLs + asset caching
└── package.json    # `npm start` → static server
```

</details>

<div align="center">

<a href="#readme-top">⬆ Back to top</a>

</div>
