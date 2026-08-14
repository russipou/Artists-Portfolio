# Art & Soul — portfolio website

A single-page, sophisticated portfolio site for a Judaic artist: scroll
reveals, a hover-zoom gallery with lightbox, sticky nav with scroll-spy, and
a contact section. Pure HTML/CSS/JS — no build step, no framework.

```
art-and-soul/
  index.html
  css/style.css
  js/script.js
  assets/images/       ← placeholder artwork + the Webelop logo
```

## 1. Replace the placeholder images

Every image in `assets/images/` is a stand-in so the layout looks right out
of the box. Swap in the real photos **using the same filenames** and
everything just works — no HTML edits needed:

| File | Used for |
|---|---|
| `hero-image.svg` | The photo next to "About the Author" |
| `artwork-1.svg` … `artwork-8.svg` | The 8 gallery pieces |

You can replace `.svg` with `.jpg`/`.png` files of the same name — just
update the `src` and `data-full` attributes in `index.html` to match the new
extension (a quick find-and-replace).

Each gallery `<button>` also has a `data-caption="..."` attribute — that's
the text shown in the hover overlay and the lightbox. Edit those directly in
`index.html` to match the real piece names.

## 2. Edit the text

- Bio text and signature name: inside `<section class="hero">` in `index.html`
- Contact phone / email / location: inside `<section class="contact-section">`
- Site title and meta description: the `<title>` and `<meta name="description">` tags at the top of `index.html`
- Social links: the Instagram and email `href`s in the header

## 3. Wire up the contact form

The form currently just shows a "message sent" confirmation — it doesn't
actually send anywhere yet. The easiest options:

- **[Formspree](https://formspree.io)** — add `action="https://formspree.io/f/yourFormId"` and `method="POST"` to the `<form>` tag, remove the JS `preventDefault` block in `js/script.js`, done.
- **[EmailJS](https://www.emailjs.com)** — keep the JS-driven flow, just call their SDK inside the `submit` handler in `js/script.js` instead of the `setTimeout` placeholder.

## 4. Run it locally

No build tools needed — just open `index.html` in a browser, or serve it
properly (recommended, avoids some browser file:// quirks):

```bash
npx serve .
# or
python3 -m http.server 8000
```

## 5. Put it on GitHub

```bash
git init
git add .
git commit -m "Initial commit"
```

Create a new repo on GitHub, then:

```bash
git remote add origin https://github.com/your-username/your-repo.git
git push -u origin main
```

## 6. Free hosting with GitHub Pages

1. In the repo on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**,
   branch `main`, folder `/ (root)`.
3. Save. Your site will be live at `https://your-username.github.io/your-repo/`
   within a minute or two.

## Colors & fonts

All design tokens live at the top of `css/style.css` under `:root` —
change the teal/gold hex values or swap the Google Fonts links in
`index.html`'s `<head>` to reskin the whole site from one place.

---

Built by [Webelop](https://webelop.example) — smart websites for small
businesses. The footer credit and logo are in `index.html` under
`<footer class="site-footer">`; update the link there to your real site
before shipping.
