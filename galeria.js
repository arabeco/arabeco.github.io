// Galeria da home: o logo abre os quadradinhos, os filtros e o carrossel de cards.
// Para atualizar a maturidade de um projeto, mude o número em "level" (1 a 10).
// Nos apps, "site" e "download" ficam apagados enquanto forem null; ponha o endereço para acender.
const LAB_PROJECTS = [
  {
    slug: "glyph", track: "apps", title: "Glyph", image: "assets/glyph.jpg",
    frame: "phone", screens: ["assets/telas/glyph-1.webp", "assets/telas/glyph-2.webp"], level: 8,
    text: "Metas, rotina e progresso pessoal com a lógica de construir um império.",
    app: { site: "https://www.glyph.life/", download: null },
    details: [
      ["O que é", "Um app de evolução pessoal gamificada que transforma objetivos, rotina e identidade em uma jornada estruturada."],
      ["Como funciona", "Você cria arenas da vida, executa ações, atravessa ciclos, desbloqueia campanhas, registra história e constrói legado."],
      ["O que tem dentro", "Planner, Painel Diário, Ciclos, Relatórios, Histórico, Eras, Legado, Oráculo, Mundo Social, Clãs, Loja, Arsenal e Perfil Soberano."],
      ["Em que pé está", "Em refino, com foco em fechamento, validação e publicação."],
    ],
  },
  {
    slug: "mind-practice", track: "apps", title: "Mind Practice", image: "assets/mindpractice.jpg",
    frame: "phone", screens: ["assets/telas/mind-practice-1.webp", "assets/telas/mind-practice-2.webp"], level: 8,
    text: "Escolhas rápidas sob pressão que revelam os seus padrões.",
    app: { site: null, download: null },
    details: [
      ["O que é", "Um simulador de reatividade social sob pressão, feito para treinar leitura e resposta."],
      ["Como funciona", "Situações sociais aparecem em modo imersivo, e cada resposta altera traços comportamentais."],
      ["O que você recebe", "Cada sessão gera score, deslocamento de perfil e leitura de padrões de decisão."],
      ["Em que pé está", "Em refino, com testes e possíveis ajustes antes do lançamento."],
    ],
  },
  {
    slug: "elite", track: "apps", title: "Elite50", image: "assets/elite50.jpg",
    frame: "phone", screens: ["assets/telas/elite-1.webp", "assets/telas/elite-2.webp"], level: 8,
    text: "Comande um clube de futebol futurista em tempo real.",
    app: { site: null, download: null },
    details: [
      ["O que é", "Um manager game de futebol futurista, feito primeiro para o celular."],
      ["Como funciona", "Você comanda um clube vivo, com rotina curta e consequência real em elenco, score, tática e carreira."],
      ["O que tem dentro", "Mundo, clube, elenco, tática, treino, mercado, notícias e partidas em um loop contínuo de temporada."],
      ["Em que pé está", "Em refino. Lançamento ainda não confirmado."],
    ],
  },
  {
    slug: "kingsworld", track: "apps", title: "KingsWorld", image: "assets/kingsworld.jpg",
    frame: "phone", screens: ["assets/telas/kingsworld-1.webp", "assets/telas/kingsworld-2.webp"], level: 5,
    text: "Administre recursos, proteja pessoas e expanda o seu território.",
    app: { site: null, download: null },
    details: [
      ["O que é", "Um jogo mobile de estratégia em mundos sazonais."],
      ["Como funciona", "Cada jogador lidera um reino, escolhe um rei, desenvolve cidades, recruta heróis, explora o mapa e acumula influência."],
      ["O que tem dentro", "Governo, Produção, Sociedade, Quartel e Muralha definem o crescimento de cada cidade."],
      ["Em que pé está", "Em desenvolvimento, com as telas principais já montadas."],
    ],
  },
  {
    slug: "snapfire", track: "apps", title: "Snapfire", image: "assets/snapfire.jpg",
    frame: "phone", screens: ["assets/telas/snapfire-1.webp", "assets/telas/snapfire-2.webp"], level: 6,
    text: "Um FPS no mundo real: a câmera do celular é a mira e cada foto é um tiro.",
    links: [["Jogar o teste", "https://snapfire-kappa.vercel.app/"]],
    details: [
      ["O que é", "Um FPS tático jogado ao vivo com os amigos. Você mira com a câmera do celular, dispara um SNAP e a IA julga onde o tiro pegou."],
      ["Como funciona", "Crie a sala, separe os times e registre os jogadores com uma foto. Vida, colete, munição e placar ficam na tela durante a partida."],
      ["Modos", "Team Deathmatch e Busca e Destruição, com rodadas e tempo. Também dá para treinar sozinho."],
      ["Para jogar bem", "Só com quem topou participar, em uma área combinada."],
      ["Em que pé está", "Versão de teste aberta no navegador, em calibração com partidas reais."],
    ],
  },
  {
    slug: "tarot", track: "studio", title: "Tarot", image: "assets/tarot.jpg",
    frame: "art", screens: ["assets/tarot.jpg"], level: 4,
    text: "Um deck autoral em que cada carta é um fragmento de mundo.",
    details: [
      ["O que é", "Um sistema simbólico de cartas de tarot, com estrutura de arquétipos e interpretação."],
      ["Como funciona", "A combinação de cartas gera interpretação e reflexão."],
      ["Em que pé está", "Publicação comercial em preparação. Formato e plataforma ainda serão definidos."],
    ],
  },
  {
    slug: "studio", track: "studio", title: "Studio / YouTube", image: "assets/sabedoriaanimada.jpg",
    frame: "video", screens: ["assets/telas/studio-1.webp", "assets/telas/studio-2.webp"], level: 9,
    text: "Vídeos dos canais Sabedoria Animada e Frequências Sagradas.",
    links: [
      ["Sabedoria", "https://www.youtube.com/@SabedoriaAnimada1"],
      ["Frequências", "https://www.youtube.com/@FrequenciasSagradas0"],
    ],
    details: [
      ["O que é", "Duas frentes de produção para o YouTube."],
      ["Temas", "História, comportamento, filosofia, poder e mistérios em séries visuais."],
      ["Como funciona", "Cada vídeo conecta conceitos em uma linha maior e pode influenciar os próximos temas."],
      ["Em que pé está", "Canais em desenvolvimento."],
    ],
  },
  {
    slug: "mapa-do-imperio", track: "info", title: "Mapa do Império", image: "links/assets/mapa-do-imperio.png",
    frame: "phone", screens: ["assets/telas/mapa-do-imperio-1.webp", "assets/telas/mapa-do-imperio-2.webp"], level: 9,
    text: "Sete aulas e uma ficha digital para organizar a sua vida, no seu ritmo.",
    links: [["Comprar na Hotmart", "https://go.hotmart.com/R108095318H?dp=1"]],
    details: [
      ["O que é", "Um percurso para organizar sua rotina, suas prioridades e seus próximos passos."],
      ["O que você recebe", "Sete aulas: Abertura, Identidade, Vigor, Ordem, Soberania, Integração e Coroação. A ficha digital reúne suas decisões e pode ser exportada para PDF."],
      ["No seu ritmo", "Aulas gravadas, sem tutoria individual. O suporte é para dificuldades técnicas de acesso e arquivos."],
    ],
  },
];

// Fases da régua de maturidade (REGUA-MATURIDADE.md): uma para apps, outra para conteúdo.
const PHASES = {
  apps: ["Ideia", "Infraestrutura", "Design", "Fluxo", "Engine", "Persistência", "Validação", "Refino", "O Ataque", "Produto Vivo"],
  content: ["Ideia", "Estrutura", "Identidade", "Jornada", "Produção", "Montagem", "Revisão", "Refino", "O Ataque", "Produto Vivo"],
};

(() => {
  const $ = (selector) => document.querySelector(selector);
  const home = $("#labHome");
  const gallery = $("#labGallery");
  const thumbs = $("#labThumbs");
  const stage = $("#labCards");
  const ambient = $("#labAmbient");
  const empty = $("#labEmpty");
  const status = $("#labStatus");
  const arrows = [...document.querySelectorAll("[data-step]")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const CARDS_PER_SECOND = 9; // Teto de velocidade: dá para ver cada card passar.

  const on = new Set(["apps", "studio", "info"]);
  let shown = LAB_PROJECTS.slice();
  let current = LAB_PROJECTS[0];
  let pos = 0; // Posição contínua do carrossel; inteiro = card parado no centro.
  let goal = 0;
  let frame = 0;
  let lastTime = 0;
  let dragged = false;
  let wheelTimer = 0;

  const tick = (ms = 8) => { if ("vibrate" in navigator && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(ms); };
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };

  function linkRow(project) {
    const row = el("div", "card-links");
    for (const [label, url] of project.links || []) {
      const a = el("a", "card-cta", label);
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.draggable = false;
      row.append(a);
    }
    return row;
  }

  const ICONS = {
    site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9z"/>',
    download: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  };
  // Botão só com símbolo; sem endereço, aparece apagado.
  function iconButton(kind, url, label) {
    const button = el(url ? "a" : "button", "card-icon");
    button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[kind]}</svg>`;
    const name = url ? label : `${label} (em breve)`;
    button.setAttribute("aria-label", name);
    button.title = name;
    if (url) { button.href = url; button.target = "_blank"; button.rel = "noopener"; button.draggable = false; }
    else { button.type = "button"; button.disabled = true; }
    return button;
  }

  // Etiqueta do card: símbolo, nome e em que nível de maturidade o projeto está.
  function nameplate(project) {
    const plate = el("div", "card-plate");
    const icon = el("img"); icon.src = project.image; icon.alt = ""; icon.draggable = false;
    const name = el("div", "plate-name");
    const phase = PHASES[project.track === "apps" ? "apps" : "content"][project.level - 1];
    const level = el("p", "plate-level", `Nível ${project.level} de 10: ${phase}`);
    const bar = el("span", "plate-bar");
    bar.setAttribute("aria-hidden", "true");
    bar.style.setProperty("--level", String(project.level));
    name.append(el("h2", "", project.title), level, bar);
    plate.append(icon, name);
    return plate;
  }

  for (const project of LAB_PROJECTS) {
    const thumb = el("button", "thumb");
    thumb.type = "button";
    const picture = el("img"); picture.src = project.image; picture.alt = ""; picture.draggable = false;
    thumb.append(picture, el("span", "", project.title));
    thumb.setAttribute("aria-label", project.title);
    thumb.onclick = () => goTo(project);
    thumbs.append(thumb);

    const card = el("article", "lab-card");
    card.setAttribute("aria-label", project.title);
    const inner = el("div", "card-inner");
    const front = el("div", "card-face card-front");
    // Duas telas em molduras de celular ("phone"), duas capas ("video") ou a arte inteira ("art").
    const scene = el("div", `card-scene scene-${project.frame}`);
    scene.style.setProperty("--art", `url("${project.image}")`);
    for (const src of project.screens) {
      const screen = el("span", "scene-item");
      const image = el("img"); image.src = src; image.alt = ""; image.draggable = false;
      screen.append(image);
      scene.append(screen);
    }
    const copy = el("div", "card-copy");
    const actions = linkRow(project);
    const more = el("button", project.app ? "card-more card-open" : "card-more", project.app ? "Abrir" : "Saber mais"); more.type = "button";
    more.onclick = () => flip(project, true);
    actions.append(more);
    if (project.app) {
      actions.classList.add("is-app");
      actions.append(
        iconButton("site", project.app.site, `Site do ${project.title}`),
        iconButton("download", project.app.download, `Baixar o ${project.title}`),
      );
    }
    copy.append(el("p", "", project.text), actions);
    const shot = el("div", "card-shot");
    shot.append(scene, copy);
    front.append(nameplate(project), shot);

    const back = el("div", "card-face card-back");
    const list = el("div", "card-details"); list.tabIndex = 0;
    list.setAttribute("aria-label", `Detalhes de ${project.title}`);
    list.append(el("h2", "", project.title));
    for (const [title, text] of project.details) list.append(el("h3", "", title), el("p", "", text));
    const foot = el("div", "card-foot");
    const turn = el("button", "card-more", "Ver a capa"); turn.type = "button";
    turn.onclick = () => flip(project, false);
    const share = el("button", "card-more", "Compartilhar"); share.type = "button";
    share.onclick = () => shareProject(project, share);
    foot.append(turn, share);
    back.append(list, foot);

    inner.append(front, back);
    card.append(inner);
    // No celular, o primeiro toque mostra o texto e os botões; outro toque fora deles esconde.
    card.onclick = (event) => {
      if (dragged) return;
      if (project !== current) goTo(project);
      else if (event.pointerType !== "mouse" && !event.target.closest("button, a, .card-back")) card.classList.toggle("is-open");
    };
    stage.append(card);
    Object.assign(project, { thumb, card, inner, front, back, more, turn });
  }

  const last = () => shown.length - 1;
  const clamp = (value, slack = 0) => Math.max(-slack, Math.min(last() + slack, value));

  function place(project, offset) {
    const far = Math.abs(offset), side = Math.sign(offset);
    const near = Math.min(far, 1), rest = Math.max(far - 1, 0);
    const { style } = project.card;
    style.transform =
      `translateX(${side * (near * 70 + rest * 36)}%) translateZ(${-(near * 190 + rest * 130)}px) rotateY(${-side * near * 36}deg)`;
    style.zIndex = String(40 - Math.round(far * 4));
    const opacity = Math.max(0, Math.min(1, 3 - far));
    style.opacity = String(opacity);
    style.visibility = opacity ? "visible" : "hidden";
    style.setProperty("--far", String(Math.min(far, 2)));
  }

  function placeAll() {
    shown.forEach((project, index) => place(project, index - pos));
  }

  function render() {
    for (const project of LAB_PROJECTS) {
      const listed = shown.includes(project), active = listed && project === current;
      project.card.hidden = !listed;
      project.thumb.hidden = !listed;
      project.card.classList.toggle("is-current", active);
      project.inner.inert = !active;
      project.thumb.classList.toggle("is-current", active);
      if (active) project.thumb.setAttribute("aria-current", "true");
      else project.thumb.removeAttribute("aria-current");
    }
    empty.hidden = shown.length > 0;
    const index = shown.indexOf(current);
    for (const arrow of arrows) {
      arrow.hidden = shown.length < 2;
      arrow.disabled = Number(arrow.dataset.step) < 0 ? index <= 0 : index >= last();
    }
    ambient.style.backgroundImage = shown.length ? `url("${current.image}")` : "none";
    placeAll();
  }

  // Cada card que cruza o centro vira o destaque e dá um toque.
  function passCards() {
    const project = shown[Math.round(clamp(pos))];
    if (!project || project === current) { placeAll(); return; }
    unflip();
    current = project;
    tick();
    render();
  }

  function animate(now) {
    const dt = Math.min(now - lastTime, 40);
    lastTime = now;
    const limit = (CARDS_PER_SECOND * dt) / 1000;
    const pull = (goal - pos) * (1 - Math.exp(-dt / 95));
    pos += Math.max(-limit, Math.min(limit, pull));
    const arrived = Math.abs(goal - pos) < 0.002;
    if (arrived) pos = goal;
    passCards();
    if (!arrived) { frame = requestAnimationFrame(animate); return; }
    frame = 0;
    if (Number.isInteger(goal)) settle();
  }
  function glide(target) {
    goal = target;
    if (calm.matches) { pos = goal; passCards(); if (Number.isInteger(goal)) settle(); return; }
    if (!frame) { lastTime = performance.now(); frame = requestAnimationFrame(animate); }
  }
  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(wheelTimer);
    frame = 0;
  }
  function jump(project) {
    stop();
    current = project;
    pos = goal = Math.max(0, shown.indexOf(project));
    render();
  }

  function flip(project, toBack) {
    project.card.classList.toggle("is-flipped", toBack);
    project.front.inert = toBack;
    project.back.inert = !toBack;
    tick(12);
    (toBack ? project.turn : project.more).focus({ preventScroll: true });
  }
  function unflip() {
    for (const project of LAB_PROJECTS) {
      project.card.classList.remove("is-flipped", "is-open");
      project.front.inert = false;
      project.back.inert = true;
    }
  }

  function settle() {
    status.textContent = `${current.title}, ${shown.indexOf(current) + 1} de ${shown.length}`;
    document.title = `${current.title} · Beco's Lab`;
    history.replaceState({ gallery: true }, "", `#${current.slug}`);
  }

  // Ir para um card distante passa pelos que estão no caminho.
  function goTo(project) {
    if (!shown.includes(project)) return;
    clearTimeout(wheelTimer);
    glide(shown.indexOf(project));
  }
  function move(direction) {
    if (shown.length < 2) return;
    clearTimeout(wheelTimer);
    glide(clamp(Math.round(goal) + direction));
  }

  function applyFilters() {
    const before = LAB_PROJECTS.indexOf(current);
    shown = LAB_PROJECTS.filter((project) => on.has(project.track));
    for (const button of filters) button.setAttribute("aria-pressed", String(on.has(button.dataset.filter)));
    if (shown.length && !shown.includes(current)) {
      current = shown.find((project) => LAB_PROJECTS.indexOf(project) > before) || shown[0];
    }
    unflip();
    jump(current);
    if (gallery.hidden) return;
    if (shown.length) settle();
    else status.textContent = "Nenhum filtro ligado";
  }
  for (const button of filters) {
    button.onclick = () => {
      const track = button.dataset.filter;
      if (on.has(track)) on.delete(track); else on.add(track);
      tick();
      applyFilters();
    };
  }

  function open(project, { push = true } = {}) {
    if (!on.has(project.track)) { on.add(project.track); applyFilters(); }
    unflip();
    const wasClosed = gallery.hidden;
    home.hidden = true;
    gallery.hidden = false;
    document.body.classList.add("gallery-open");
    if (wasClosed && push) history.pushState({ gallery: true }, "", `#${project.slug}`);
    jump(project);
    if (wasClosed && !calm.matches) {
      // Os cards saem empilhados do lugar do logo e se abrem em leque.
      stage.classList.add("is-dealing");
      stage.getBoundingClientRect();
      stage.classList.add("is-opening");
      requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.remove("is-dealing")));
      setTimeout(() => stage.classList.remove("is-opening"), 700);
    }
    settle();
  }
  function close({ push = true } = {}) {
    if (gallery.hidden) return;
    stop();
    gallery.hidden = true;
    home.hidden = false;
    document.body.classList.remove("gallery-open");
    document.title = "Beco's Lab";
    if (push) history.pushState(null, "", location.pathname);
    $("#openLab").focus({ preventScroll: true });
  }

  async function shareProject(project, button) {
    try {
      if (navigator.share) await navigator.share({ title: project.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); button.textContent = "Link copiado"; }
    } catch (error) {
      if (error.name !== "AbortError") button.textContent = "Copie o endereço da página";
    }
    setTimeout(() => { button.textContent = "Compartilhar"; }, 2200);
  }

  // Arrastar com o dedo ou o mouse: o leque corre livre, com embalo, e para no card mais próximo.
  let start = null;
  const cardStep = () => (current.card.offsetWidth || 1) * 0.7;
  stage.addEventListener("pointerdown", (event) => {
    dragged = false;
    if (event.button !== 0 || shown.length < 2) return;
    start = { id: event.pointerId, x: event.clientX, y: event.clientY, from: pos, lastX: event.clientX, lastT: event.timeStamp, speed: 0 };
  });
  stage.addEventListener("pointermove", (event) => {
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x;
    if (!dragged) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - start.y)) return;
      dragged = true;
      stop();
      start.from = pos + dx / cardStep();
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("is-dragging");
    }
    const dt = event.timeStamp - start.lastT;
    if (dt > 0) start.speed = start.speed * 0.4 + ((start.lastX - event.clientX) / cardStep() / dt) * 0.6;
    start.lastX = event.clientX;
    start.lastT = event.timeStamp;
    pos = goal = clamp(start.from - dx / cardStep(), 0.25);
    passCards();
  });
  const release = (event) => {
    if (!start || event.pointerId !== start.id) return;
    const { from, speed, lastT, x } = start;
    start = null;
    if (!dragged) return;
    stage.classList.remove("is-dragging");
    const flick = event.type === "pointerup" && event.timeStamp - lastT < 80 ? speed * 220 : 0;
    let target = Math.round(clamp(pos + flick));
    // Um arraste curto, mas decidido, já passa um card.
    const dx = event.clientX - x;
    if (event.type === "pointerup" && target === Math.round(from) && Math.abs(dx) > 45) target = clamp(target - Math.sign(dx));
    glide(target);
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);

  // Roda do mouse ou trackpad: rola livre e encaixa quando para.
  gallery.addEventListener("wheel", (event) => {
    if (event.ctrlKey || shown.length < 2 || start) return;
    if (event.target.closest(".card-details") && Math.abs(event.deltaY) > Math.abs(event.deltaX)) return;
    const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const page = document.documentElement;
    if (!sideways && page.scrollHeight > page.clientHeight + 1) return; // A página rola primeiro em telas baixas.
    event.preventDefault();
    const raw = sideways ? event.deltaX : event.deltaY;
    const delta = raw * (event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? 300 : 1);
    if (!delta) return;
    glide(clamp(goal + delta / 220));
    clearTimeout(wheelTimer);
    wheelTimer = setTimeout(() => glide(clamp(delta > 0 ? Math.ceil(goal - 0.2) : Math.floor(goal + 0.2))), 150);
  }, { passive: false });

  stage.addEventListener("click", (event) => {
    if (dragged) { event.preventDefault(); event.stopPropagation(); dragged = false; }
  }, true);

  for (const arrow of arrows) arrow.onclick = () => move(Number(arrow.dataset.step));
  $("#openLab").onclick = () => { tick(14); if (!shown.length) { for (const b of filters) on.add(b.dataset.filter); applyFilters(); } open(shown.includes(current) ? current : shown[0]); };
  // O logo do cabeçalho é a volta para o início, sem recarregar a página.
  $(".experiment-brand").addEventListener("click", (event) => {
    if (gallery.hidden || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    close();
  });
  window.addEventListener("keydown", (event) => {
    if (gallery.hidden || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") move(1);
    else if (event.key === "ArrowLeft") move(-1);
    else if (event.key === "Escape") {
      if (current.card.classList.contains("is-flipped")) flip(current, false);
      else close();
    }
  });

  function syncRoute() {
    const project = LAB_PROJECTS.find((item) => item.slug === location.hash.slice(1));
    if (project) open(project, { push: false });
    else close({ push: false });
  }
  window.addEventListener("popstate", syncRoute);

  const track = new URLSearchParams(location.search).get("track");
  if (on.has(track)) {
    on.clear(); on.add(track);
    applyFilters();
    if (!location.hash) open(current, { push: false });
  }
  unflip();
  render();
  syncRoute();
})();
