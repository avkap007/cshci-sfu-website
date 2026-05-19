import "../styles/main.css";
import publications from "../data/publications.json";
import team from "../data/team.json";
import { initPublicationsCarousel } from "./carousel.js";
import { publicationCard, teamMember } from "./components.js";
import { renderFooter, renderHeader, site } from "./layout.js";

const path = window.location.pathname;

document.getElementById("site-header").innerHTML = renderHeader(path);
document.getElementById("site-footer").innerHTML = renderFooter();

const hero = document.getElementById("hero");
if (hero) {
  hero.style.backgroundImage = `linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.15)), url('${site.heroImage}')`;
}

const intro = document.getElementById("intro-text");
if (intro) {
  intro.innerHTML = site.intro.replace(
    "Learning, Empowering & Advancing Research on Novel Interactions",
    "<strong>Learning, Empowering & Advancing Research on Novel Interactions</strong>",
  );
}

const featured = publications.filter((p) => p.featured);
const carouselRoot = document.getElementById("publications-carousel");
if (carouselRoot) {
  initPublicationsCarousel(carouselRoot, featured, { demoMode: true });
}

const pi = team.find((m) => m.category === "pi");
const members = team.filter((m) => m.category !== "pi");

const piSlot = document.getElementById("team-pi");
if (piSlot && pi) {
  piSlot.innerHTML = teamMember(pi, { large: true });
}

const teamGrid = document.getElementById("team-grid");
if (teamGrid) {
  teamGrid.innerHTML = members.map((m) => teamMember(m)).join("");
}

document.querySelectorAll("[data-publications-grid]").forEach((grid) => {
  grid.innerHTML = publications.map((p) => publicationCard(p)).join("");
});
