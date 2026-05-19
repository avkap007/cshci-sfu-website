import "../styles/main.css";
import teaching from "../data/teaching.json";
import { renderFooter, renderHeader } from "./layout.js";

document.getElementById("site-header").innerHTML = renderHeader(window.location.pathname);
document.getElementById("site-footer").innerHTML = renderFooter();

const intro = document.getElementById("teaching-intro");
if (intro) intro.textContent = teaching.intro;

const courses = document.getElementById("teaching-courses");
if (courses) {
  courses.innerHTML = teaching.courses
    .map(
      (c) => `
      <article class="rounded-lg border border-neutral-200 p-6">
        <h2 class="text-xl font-bold">${c.code} — ${c.title}</h2>
        <p class="mt-3 text-neutral-700">${c.description}</p>
      </article>
    `,
    )
    .join("");
}

const programs = document.getElementById("teaching-programs");
if (programs) {
  programs.innerHTML = teaching.programs
    .map(
      (p) => `
      <article class="rounded-lg bg-learn-gray p-6">
        <h2 class="text-lg font-bold">${p.title}</h2>
        <p class="mt-2 text-neutral-700">${p.description}</p>
      </article>
    `,
    )
    .join("");
}
