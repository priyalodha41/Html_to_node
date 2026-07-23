
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
// Tell Express where our .ejs template files live
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const siteData = {
  siteName: "Priya Codes",
  tagline: "Fresher Full-Stack Developer | Python, MERN & Web Scraping",
  skills: [
    "HTML5 & CSS3",
    "JavaScript (ES6+)",
    "React & Node.js (MERN)",
    "Python & Web Scraping (BeautifulSoup, Playwright)",
    "Express.js & EJS",
    "Docker basics",
  ],
  projects: [
    {
      title: "Web Scraper Suite",
      desc: "Python scrapers using Requests, BeautifulSoup & Playwright with CSV/JSON pipelines.",
    },
    {
      title: "E-commerce CLI App",
      desc: "Multi-file Python CLI with login, cart, stock validation and payment handling.",
    },
    {
      title: "HTML to Node Migration",
      desc: "This very project — a static 3-page site rebuilt with Express + EJS.",
    },
  ],
};


app.get("/", (req, res) => {
  res.render("index", {
    pageTitle: "Home",
    siteData,
  });
});

app.get("/about", (req, res) => {
  res.render("about", {
    pageTitle: "About",
    siteData,
  });
});


app.get("/contact", (req, res) => {
  res.render("contact", {
    pageTitle: "Contact",
    siteData,
    submitted: false,
  });
});


app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("New contact form submission:");
  console.log({ name, email, message });

  res.render("contact", {
    pageTitle: "Contact",
    siteData,
    submitted: true,
    name,
  });
});

app.use((req, res) => {
  res.status(404).send("<h1>404 - Page Not Found</h1><a href='/'>Go Home</a>");
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
