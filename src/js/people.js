import "../styles/main.css";
import team from "../data/team.json";
import { teamMember } from "./components.js";
import { renderFooter, renderHeader } from "./layout.js";

document.getElementById("site-header").innerHTML = renderHeader(window.location.pathname);
document.getElementById("site-footer").innerHTML = renderFooter();

const pi = team.find((m) => m.category === "pi");
const postdocs = team.filter((m) => m.category === "postdoc");
const phd = team.filter((m) => m.category === "phd");
const msc = team.filter((m) => m.category === "msc");

function renderSection(title, members, { largeFirst = false } = {}) {
  if (!members.length) return "";
  return `
    <section class="mb-16">
      <h2 class="mb-8 text-2xl font-bold">${title}</h2>
      <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        ${members
          .map((m, i) => teamMember(m, { large: largeFirst && i === 0 && members.length === 1 }))
          .join("")}
      </div>
    </section>
  `;
}

const content = document.getElementById("people-content");
if (content) {
  content.innerHTML = `
    ${pi ? `<section class="mb-16 flex justify-center">${teamMember(pi, { large: true })}</section>` : ""}
    ${pi?.bio ? `<section class="mx-auto mb-16 max-w-3xl text-center leading-relaxed text-neutral-700"><p>${pi.bio}</p></section>` : ""}
    ${renderSection("Postdoctoral researchers", postdocs)}
    ${renderSection("Graduate students", [...phd, ...msc])}
  `;
}
