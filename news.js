// Posts do News, do mais novo para o mais antigo. Post novo: copie um bloco e ponha no topo.
// id: vira o endereço do post (news.html#id). image é opcional (formato 16:9). link é opcional.
const NEWS_POSTS = [
  {
    id: "prisao-energetica", date: "2026-12-21",
    tag: "Sabedoria Animada", icon: "assets/sabedoria-animada.jpg",
    title: "Vídeo novo: O Segredo da Prisão Energética",
    summary: "Saiu vídeo novo na Sabedoria Animada.",
    image: "assets/studio/05-prisao-energetica.webp",
    text: [
      "Saiu vídeo novo na Sabedoria Animada: O Segredo da Prisão Energética.",
    ],
    link: ["Ver o canal", "https://www.youtube.com/@SabedoriaAnimada1"],
  },
  {
    id: "glyph-progresso", date: "2026-12-21",
    tag: "Glyph", icon: "assets/glyph.jpg",
    title: "O Glyph está progredindo de um jeito empolgante",
    summary: "O app segue evoluindo, e o caminho está ficando cada vez mais interessante.",
    text: [
      "O Glyph está progredindo de um jeito empolgante. Cada etapa deixa o app mais sólido e o caminho cada vez mais interessante.",
    ],
    link: ["Visitar o site", "https://www.glyph.life/"],
  },
];

(() => {
  const feed = document.getElementById("newsFeed");
  const modal = document.getElementById("newsModal");
  const body = document.getElementById("postBody");
  const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const LINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>';

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const dateOf = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return `${d} ${MONTHS[m - 1]} ${y}`;
  };
  const tick = (ms = 8) => { if ("vibrate" in navigator && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(ms); };

  function metaOf(post) {
    const meta = el("div", "post-meta");
    const icon = el("img"); icon.src = post.icon; icon.alt = "";
    const time = el("time", "", dateOf(post.date)); time.dateTime = post.date;
    meta.append(icon, el("strong", "", post.tag), time);
    return meta;
  }

  for (const post of NEWS_POSTS) {
    const card = el("button", "post-card");
    card.type = "button";
    card.append(metaOf(post), el("h2", "", post.title), el("p", "", post.summary));
    if (post.image) {
      const image = el("img", "post-image"); image.src = post.image; image.alt = ""; image.loading = "lazy";
      card.append(image);
    }
    card.onclick = () => openPost(post);
    feed.append(card);
  }

  function openPost(post, push = true) {
    const parts = [metaOf(post), el("h2", "", post.title)];
    parts[1].id = "postTitle";
    if (post.image) { const image = el("img", "post-image"); image.src = post.image; image.alt = ""; parts.push(image); }
    for (const line of post.text) parts.push(el("p", "", line));
    if (post.link) {
      const [label, url] = post.link;
      const a = el("a", "post-link"); a.href = url;
      if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
      a.innerHTML = `${LINK}<span></span>`; a.lastChild.textContent = label;
      parts.push(a);
    }
    body.replaceChildren(...parts);
    body.scrollTop = 0;
    tick(10);
    // O voltar do navegador fecha o post.
    if (push) history.pushState({ post: post.id }, "", `#${post.id}`);
    else history.replaceState({ post: post.id }, "", `#${post.id}`);
    if (!modal.open) modal.showModal();
  }

  function closePost() {
    if (history.state?.post) history.back();
    else { modal.close(); history.replaceState(null, "", location.pathname + location.search); }
  }
  document.getElementById("closePost").onclick = closePost;
  modal.addEventListener("click", (event) => { if (event.target === modal) closePost(); });
  modal.addEventListener("cancel", (event) => { event.preventDefault(); closePost(); });
  window.addEventListener("popstate", () => {
    const post = NEWS_POSTS.find((p) => p.id === history.state?.post);
    if (post) openPost(post, false);
    else if (modal.open) modal.close();
  });

  // Link direto para um post: news.html#id abre ele por cima do feed.
  const linked = NEWS_POSTS.find((p) => `#${p.id}` === location.hash);
  if (linked) {
    history.replaceState(null, "", location.pathname + location.search);
    openPost(linked);
  }
})();
