import site from "../data/site.json";

function isActive(href, currentPath) {
  if (href === "/") return currentPath === "/" || currentPath.endsWith("/index.html");
  return currentPath.endsWith(href.replace(/^\//, ""));
}

export function renderHeader(currentPath = "/") {
  const nav = site.nav
    .map(({ label, href }) => {
      const active = isActive(href, currentPath);
      return `<a href="${href}" class="${active ? "font-semibold text-black" : "text-neutral-600 hover:text-black"}">${label}</a>`;
    })
    .join("");

  return `
    <header class="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <a href="/" class="flex min-w-0 items-center gap-4">
          <span class="shrink-0 text-2xl font-bold tracking-tight">${site.labName}</span>
          <span class="hidden text-xs leading-snug text-neutral-600 sm:block lg:max-w-xs xl:max-w-sm">${site.tagline}</span>
        </a>
        <nav class="flex shrink-0 items-center gap-5 text-sm md:gap-8 md:text-base" aria-label="Main">${nav}</nav>
      </div>
    </header>
  `;
}

export function renderFooter() {
  return `
    <footer class="bg-black text-white">
      <div class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
          <span class="text-3xl font-bold tracking-tight">${site.labName}</span>
          <p class="max-w-sm text-sm leading-relaxed text-neutral-300">${site.tagline}</p>
        </div>
        <div class="max-w-md text-sm leading-relaxed text-neutral-300">
          <p>${site.contact.address}</p>
          <p class="mt-3">
            <a href="mailto:${site.contact.email}" class="underline decoration-neutral-500 underline-offset-4 hover:text-white">${site.contact.email}</a>
          </p>
        </div>
      </div>
    </footer>
  `;
}

export { site };
