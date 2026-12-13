# Personal Resume and Bio-data Website

A responsive four-page personal portfolio for Gouramma Mantur, built as a college programming assignment. The site presents a resume and bio-data using semantic HTML, CSS styling, JavaScript, and jQuery.

## Assignment objective

> Construct a Website (multiple Web pages) containing Resume and Bio-data by using relevant HTML elements and appropriate styling for presentation with CSS/jQuery/JavaScript. Host the Website on a cloud platform.

This project meets the multiple-page and front-end requirements and is prepared for optional GitHub Pages hosting. Hosting is a separate action: no repository is created and nothing is uploaded or published by this project.

## Technologies used

- HTML5 for the four semantic web pages and the educational qualification table.
- CSS3 for layout, color, typography, responsive breakpoints, animation, and visual states.
- JavaScript for date handling, navigation, and scrolling behavior.
- jQuery 3.7.1, loaded from the official jQuery CDN, for navigation, DOM updates, and scrolling.

No UI frameworks, build tools, PHP, or database are required. jQuery is loaded from its official CDN as required by the assignment; otherwise, the site uses system fonts and makes no external font requests. The contact page uses a clickable email link instead of a message form.

## Website pages

- `index.html` — introduction, about section, education, skills, featured NudiNova AI project, and contact links.
- `resume.html` — career objective, education table, skills, academic project, academic results, strengths, languages, and declaration. Use **Print / Save as PDF** to create a shareable copy.
- `biodata.html` — organized academic and personal details, languages, hobbies, strengths, and declaration.
- `contact.html` — approved email, GitHub, and LinkedIn contact links.

## Features

- Responsive layouts for desktop, laptop, tablet, and mobile screens, with a mobile navigation menu and current-page highlighting.
- Lightweight page entrance and scroll-reveal effects, with reduced-motion support.
- A custom CSS project visualization for NudiNova AI; it is illustrative, not a screenshot of the application.
- Resume and bio-data displayed as static personal information; visitors do not need to enter details to read them.
- Clickable email, GitHub, and LinkedIn links; the email link opens the visitor's default email application.
- Back-to-top control, smooth scrolling, keyboard skip link, and reduced-motion support.
- No project repository URL or additional achievements were supplied; the site links to the existing GitHub profile and lists the provided academic results without presenting them as awards.

## Folder structure

```text
personal-portfolio/
├── index.html
├── resume.html
├── biodata.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
├── certificates/
└── README.md
```

The `images/` folder is reserved for an optional profile photo. No photo was provided, so the current pages use a text monogram instead.
The `certificates/` folder is for certificate files you decide to include. Only add certificates you want public.

## Run locally

1. Open the `personal-portfolio` folder in VS Code.
2. Open `index.html` in a browser, or use VS Code's Live Preview / Live Server extension if already installed.
3. Use the navigation to open Resume, Bio-data, and Contact.

The pages are static and do not require a build step. Internet access is needed for the jQuery CDN.

When printing the resume, disable **Headers and footers** in the browser's print settings to omit the browser-added date, time, URL, and page number.

## Add certificate files

1. Copy your certificate PDF files into the project's `certificates/` folder. Use clear file names such as `java-fundamentals.pdf`.
2. In `resume.html`, add a **Certifications** section and a link for each certificate, for example:

   ```html
   <section class="document-section">
     <h2>Certifications</h2>
     <ul>
       <li><a href="certificates/java-fundamentals.pdf">Java Fundamentals — Issuer, Year</a></li>
     </ul>
   </section>
   ```

3. Replace the example label with the certificate's actual title, issuer, and year. Do not add a certificate that you have not earned.
4. Open the link locally to check it. If you later publish the site, the certificate files will also be public, so remove personal IDs or other private details first.
5. To include a certificate in the ATS resume PDF, print the resume page; optionally print the certificate PDF separately and combine the PDFs using a trusted local PDF tool.

## GitHub Pages deployment (manual; only if you choose)

Nothing in this project uploads or publishes files automatically. Inspect the pages and decide whether you are comfortable making their contents public before proceeding.

### Public information notice

The site displays the name, college and academic details, school percentages, objective, skills, project description, email address, and the supplied GitHub and LinkedIn profile links. The phone number, home address, and date of birth are not included. Anyone who can access a public deployment may see and copy the displayed information. Do not publish information you later decide to keep private; edit it out first.

### Create a repository and upload

1. Sign in to GitHub yourself and create a repository. For a free GitHub Pages site, make the repository public unless your GitHub plan supports Pages from private repositories.
2. Choose a repository name such as `personal-portfolio`.
3. Upload the contents of this project folder to the repository root using GitHub's web upload interface, or use Git locally if you are comfortable with it. Do not upload private documents, credentials, or unrelated files.
4. Review the repository files and visibility before enabling Pages.

### Enable GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select the `main` branch and `/ (root)` folder, then save.
4. Wait for the Pages deployment to finish. GitHub will show the published URL in **Settings → Pages**. For a repository named `personal-portfolio`, it commonly follows `https://YOUR-USERNAME.github.io/personal-portfolio/`.
5. Open that URL and check all four pages and the contact form.

GitHub's interface can change, so follow the current labels shown in repository settings. Enabling Pages makes the site available according to the repository and account visibility settings; it is not done on your behalf.

## Personal information notes

Only information confirmed for this assignment is included, including the supplied PUC and SSLC institutions and percentages. Add certificates or achievements only after supplying their accurate details.
