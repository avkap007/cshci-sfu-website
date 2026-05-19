function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function publicationCard(pub) {
  const title = escapeHtml(pub.title);
  const authors = escapeHtml(`${pub.authors} (${pub.year})`);
  const img = pub.image || "/images/publications/placeholder.svg";

  return `
    <article class="publication-card">
      <img src="${img}" alt="" class="publication-card__image" loading="lazy" onerror="this.src='/images/publications/placeholder.svg'" />
      <div class="publication-card__body">
        <h3 class="text-base font-bold leading-snug">${title}</h3>
        <p class="text-sm text-neutral-600">${authors}</p>
        <a href="${pub.paperUrl}" class="mt-auto text-sm font-medium hover:underline">Read paper &gt;</a>
      </div>
    </article>
  `;
}

function initialsFor(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function renderAvatar(member, avatarClass) {
  const initials = escapeHtml(initialsFor(member.name));
  if (!member.image) {
    return `<div class="${avatarClass} flex items-center justify-center text-lg font-semibold text-neutral-500" aria-hidden="true">${initials}</div>`;
  }
  return `<img src="${member.image}" alt="${escapeHtml(member.name)}" class="${avatarClass}" loading="lazy" />`;
}

export function teamMember(member, { large = false } = {}) {
  const name = escapeHtml(member.name);
  const role = escapeHtml(member.role);
  const avatarClass = large ? "team-avatar team-avatar--pi" : "team-avatar";

  return `
    <div class="text-center">
      ${renderAvatar(member, avatarClass)}
      <h3 class="mt-4 text-base font-bold">${name}</h3>
      <p class="mt-1 text-sm text-neutral-600">${role}</p>
    </div>
  `;
}
