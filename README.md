# Lab 2 & 3: Responsive Personal Portfolio Website

## Description

A modern, responsive personal portfolio for Priyansh, a first-year Computer Science Engineering student. The website uses semantic HTML5 and a separate CSS3 stylesheet, with no frameworks or JavaScript. It includes a hero, about section, skills grid and learning-level table, three project cards, accessible contact form, and footer.

The styling demonstrates selectors, the CSS box model, colors, Google Fonts, transitions, transforms, animations, positioning, Flexbox, CSS Grid, and responsive media queries. The page also includes a skip link, descriptive image text, labeled form fields, and reduced-motion support.

## Files

- `index.html` — page structure and content
- `style.css` — all page styling and responsive rules
- `images/profile.svg` — illustrated profile artwork; replace it with your own portrait if you prefer

## View the website

1. Open the project folder (or a downloaded copy of this repository) in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and select **Open with Live Server**.
4. Live Server opens the page in your browser. Save a file in VS Code to see the browser refresh.

## View responsive behavior

Use the browser's responsive design mode (in Chrome, open DevTools with **F12** and click **Toggle device toolbar**) and try these viewport widths:

- **390 px** — mobile layout; hero content and portrait stack vertically, and project cards use one column.
- **768 px** — tablet layout; the skills and project cards adjust to fewer columns.
- **1280 px** — desktop layout; the hero uses two columns and the cards use the full grid.

The CSS switches to tablet styling at **900 px and below**, and mobile styling at **640 px and below**. These are the responsive breakpoints defined in `style.css`; the widths above are suggested viewports for checking each layout.

## Before submitting

- Replace the sample GitHub and LinkedIn URLs in the footer with your profile links.
- Replace `hello@example.com` with your preferred contact email.
- The contact form has required-field and email-format validation in the browser. Connect a form service or server endpoint if you need it to deliver messages.
- If using a personal photo, save it in `images/` and update both image paths in `index.html`.

## GitHub submission

This portfolio is published in the [`project1` repository](https://github.com/priyanshmaddheshia/project1). Share that repository link with your faculty through the channel they specified. The `index.html` file is at the repository root.

## JavaScript quiz assignment

The separate browser-console quiz is in [`quiz-game/quiz.js`](quiz-game/quiz.js), with run instructions in [`quiz-game/README.md`](quiz-game/README.md).

## PayFlex fintech website

The PayFlex website source is in [`game/fintech/`](game/fintech/), with `index.html`, `style.css`, and `script.js`.

