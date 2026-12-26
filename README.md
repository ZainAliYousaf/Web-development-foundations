# Web Development Foundations

A curated collection of university web-development coursework, coding practices, and practical projects from the web development course.

The repository preserves the selected original HTML, CSS, JavaScript, Node.js, and SQL source files while organizing them by learning area and project type.

## Repository Structure

```text
01-html-css-practice/
  lecture-01/ ... lecture-05/
  midterm-practice/
02-javascript-practice/
  javascript-fundamentals/
  dom-and-mini-exercises/
03-frontend-projects/
  bmw-showroom/
  personal-portfolio/
  travel-website/
  hotel-management/
04-full-stack-projects/
  ecommerce/
  hospital-management/
```

## Technologies

- HTML5 and CSS3
- JavaScript (DOM, forms, objects, and browser-based exercises)
- Node.js and Express
- MySQL and SQL

## Projects

### Frontend
- **BMW Showroom:** Multi-page static car showroom website.
- **Personal Portfolio:** A basic personal portfolio website.
- **Travel Website:** Multi-page travel website.
- **Hotel Management:** Basic HTML/CSS practice project.

### Full-stack
- **E-commerce:** Express/MySQL-oriented project with frontend pages, backend server, and SQL table scripts.
- **Hospital Management System:** Express/MySQL-oriented project with patient, doctor, and appointment routes.

These are coursework and learning projects, not production-ready applications.

## Running the practice files

For static HTML/CSS/JavaScript exercises, open the relevant `.html` file in a browser. VS Code Live Server can also be used.

For Node.js projects:
1. Install a current Node.js LTS release and MySQL.
2. Open the relevant project folder in a terminal.
3. Install dependencies with `npm install`.
4. Create a local `.env` file using `.env.example` as a reference.
5. Configure your own MySQL database and credentials.
6. Start the project using the scripts available in its `package.json`, or the entry point documented in the code.

Database schema scripts for the E-commerce project are in `04-full-stack-projects/ecommerce/database/`.

## Notes

- Original coursework code is retained; it has not been rewritten or silently corrected.
- Dependency folders (`node_modules`), editor history, nested Git metadata, nested archives, and local environment files were excluded.
- Personal photos were excluded from the portfolio practice folder for privacy. Add your own image locally if the page expects one.
- Some image assets in the BMW project have no file extension in the original archive; browsers may not display every such asset consistently.
- Review `CODE_REVIEW.md` for validation notes and known limitations.
