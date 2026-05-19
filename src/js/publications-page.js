import "../styles/main.css";
import publications from "../data/publications.json";
import { publicationCard } from "./components.js";
import { renderFooter, renderHeader } from "./layout.js";

document.getElementById("site-header").innerHTML = renderHeader(window.location.pathname);
document.getElementById("site-footer").innerHTML = renderFooter();

const grid = document.getElementById("publications-list");
if (grid) {
  const byYear = [...publications].sort((a, b) => b.year - a.year);
  grid.innerHTML = byYear.map((p) => publicationCard(p)).join("");
}
