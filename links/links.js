const container = document.querySelector("#bioLinks");
const VISIBLE = 5;
const cards = [];
for (const slot of window.BECOSLAB_LINKS.filter(slot => slot.enabled)) {
  let destination = null;
  try {
    const url = new URL(slot.url);
    if (["https:", "http:"].includes(url.protocol)) destination = url.href;
  } catch { /* An unconfirmed slot is deliberately not a link. */ }
  const card = document.createElement(destination ? "a" : "div");
  card.className = `bio-card ${slot.color}`;
  card.style.setProperty("--art", `url("${slot.background}")`);
  if (destination) card.href = destination;
  else card.setAttribute("aria-disabled", "true");
  const logo = document.createElement("img");
  logo.src = slot.logo;
  logo.alt = "";
  logo.width = 46;
  logo.height = 46;
  const copy = document.createElement("span");
  copy.className = "card-copy";
  const title = document.createElement("strong");
  title.textContent = slot.title;
  const subtitle = document.createElement("span");
  subtitle.textContent = slot.subtitle;
  copy.append(title, subtitle);
  const end = document.createElement("span");
  end.className = destination ? "card-arrow" : "card-pending";
  end.textContent = destination ? "↗" : "Em preparação";
  if (destination) end.setAttribute("aria-hidden", "true");
  else card.setAttribute("aria-label", `${slot.title} — link em preparação`);
  card.append(logo, copy, end);
  cards.push(card);
}
container.append(...cards);
// Só aparece quando há mais que o limite; os extras ficam ocultos até o toque.
const extra = cards.slice(VISIBLE);
if (extra.length) {
  const total = cards.length;
  for (const card of extra) card.hidden = true;
  const more = document.createElement("button");
  more.type = "button";
  more.className = "more-links";
  more.setAttribute("aria-expanded", "false");
  more.textContent = `Mostrar todos (${total})`;
  more.onclick = () => {
    const open = more.getAttribute("aria-expanded") === "true";
    for (const card of extra) card.hidden = open;
    more.setAttribute("aria-expanded", String(!open));
    more.textContent = open ? `Mostrar todos (${total})` : "Mostrar menos";
  };
  container.insertAdjacentElement("afterend", more);
}
