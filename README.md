# OIBSIP – Oasis Infobyte Web Development Internship (Level 1)

A collection of three beginner-friendly front-end projects built with **HTML, CSS and vanilla JavaScript** as part of the Oasis Infobyte Web Development & Designing internship, Level 1.

Every project is a static site: no frameworks, no build step, no dependencies to install.

## Projects

| # | Project | Tech | What it demonstrates |
|---|---------|------|----------------------|
| 1 | [Landing Page](./LochanaRajesh_Task1) – *Brew Haven* | HTML, CSS | Responsive layout, sticky navbar, hero, cards, footer |
| 2 | [Personal Portfolio](./LochanaRajesh_Task2) | HTML, CSS | Multi-section portfolio, skills, project cards, contact details |
| 3 | [Temperature Converter](./LochanaRajesh_Task3) | HTML, CSS, JavaScript | DOM handling, input validation, conversion logic |

## Folder structure

```
OIBSIP/
├── LochanaRajesh_Task1/
│   ├── index.html
│   └── style.css
├── LochanaRajesh_Task2/
│   ├── index.html
│   └── style.css
├── LochanaRajesh_Task3/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

---

## Task 1 – Landing Page (Brew Haven)

A responsive landing page for a fictional premium coffee roaster.

**Sections**
- **Navbar** – logo and anchor links (Home, About, Why Us, Our Coffee, Contact)
- **Hero** – headline, tagline and a call-to-action button
- **About** – brand story with image and key stats (12+ origins, 48h roast to ship, 100% Arabica)
- **Why Choose Us** – three feature cards (Freshly Roasted, Ethically Sourced, Delivered to Your Door)
- **Our Coffee** – three signature blends: Midnight Espresso, Golden Morning, Highland Pour-Over
- **Footer** – contact details and social links

**Highlights**
- Mobile menu built with a pure-CSS checkbox toggle, so no JavaScript is needed
- Responsive grid layouts with breakpoints at 992px, 768px and 480px
- Google Fonts: *Playfair Display* (headings) and *Inter* (body)
- Lazy-loaded images (from Unsplash) with descriptive `alt` text
- Semantic HTML and meta description for SEO

## Task 2 – Personal Portfolio

A single-page portfolio presenting background, skills, projects and contact info.

**Sections**
- **Hero** – introduction, role and "View My Work" / "Contact Me" buttons
- **About Me** – education and interests
- **Skills** – grouped into *Data Analytics* (Python, SQL, Power BI, Data Analysis, Data Visualization) and *Web Development* (HTML5, CSS3, JavaScript, Front-End Development, UI/UX Designing)
- **Projects** – Restaurant Data Analysis, Brew Haven Landing Page, Personal Portfolio Website
- **Contact** – email, LinkedIn and GitHub links

**Highlights**
- Same pure-CSS responsive navigation pattern as Task 1
- Card-based skills and projects grids that collapse to fewer columns on smaller screens
- Google Font: *Poppins*
- `prefers-reduced-motion` support for accessibility
- External links open with `rel="noopener noreferrer"`

## Task 3 – Temperature Converter

A small web app that converts a temperature between **Celsius, Fahrenheit and Kelvin**, showing all three results at once.

**How to use**
1. Type a temperature value.
2. Choose the unit you are converting *from*.
3. Click **Convert**. The Celsius, Fahrenheit and Kelvin cards update, and the source unit is highlighted.

**Validation**
- Empty input shows a prompt to enter a value
- Non-numeric input is rejected (only values like `25`, `-10.5`, `+3`, `.5` are accepted)
- Values below absolute zero (−273.15 °C, −459.67 °F, 0 K) show an error naming the minimum for that unit

**Formulas used**

| Conversion | Formula |
|------------|---------|
| °C → °F | `(C × 9/5) + 32` |
| °F → °C | `(F − 32) × 5/9` |
| °C → K | `C + 273.15` |
| K → °C | `K − 273.15` |

Results are rounded to 2 decimal places, trailing zeros are removed, and `-0` is avoided. Error messages use `role="alert"` and results use `aria-live="polite"` so screen readers announce them.

---

## How to run

No installation is required.

1. Download or clone the repository.
2. Open the `index.html` file inside any task folder in a web browser.

```bash
# Optional: serve locally with Python
cd OIBSIP
python -m http.server 8000
# then visit http://localhost:8000/LochanaRajesh_Task1/
```

An internet connection is needed to load Google Fonts and the Unsplash images in Task 1. Without it, the pages fall back to system fonts.

## Skills practised

- Semantic HTML5 and accessible markup
- CSS Flexbox and Grid, custom properties, media queries
- Mobile-first, responsive design
- DOM manipulation and event handling in JavaScript
- Form validation and error handling
- Clean, commented, dependency-free code

## Author

**Lochana Rajesh**
B.Tech Artificial Intelligence and Data Science, SNS College of Engineering

- Email: [lochana.r06@gmail.com](mailto:lochana.r06@gmail.com)
- LinkedIn: [linkedin.com/in/lochanarajesh](https://www.linkedin.com/in/lochanarajesh/)
- GitHub: [github.com/Lochanarajesh](https://github.com/Lochanarajesh)

## Acknowledgements

Built during the **Oasis Infobyte** Web Development & Designing internship. Images courtesy of [Unsplash](https://unsplash.com); fonts from [Google Fonts](https://fonts.google.com).
