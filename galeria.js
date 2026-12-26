// Galeria da home: o logo abre os quadradinhos, os filtros e o carrossel de cards.
// As páginas do slideshow seguem um padrão: Resumo, Visão, Sistema e Estado.
// Para atualizar a maturidade de um projeto, mude o número em "level" (1 a 10).
// Nos apps, "site" e "download" ficam apagados enquanto forem null; ponha o endereço para acender.
const LAB_PROJECTS = [
  {
    slug: "glyph", track: "apps", title: "Glyph", image: "assets/glyph.jpg",
    frame: "phone", screens: ["assets/telas/glyph-1.webp", "assets/telas/glyph-2.webp"], level: 8,
    text: "Metas, rotina e progresso pessoal com a lógica de construir um império.",
    app: { site: "https://www.glyph.life/", download: null },
    pages: [
      ["Resumo", "Um app de evolução pessoal gamificada que transforma objetivos, rotina e identidade em uma jornada estruturada."],
      ["Visão", "Você cria arenas da vida, executa ações, atravessa ciclos, desbloqueia campanhas, registra história e constrói legado."],
      ["Sistema", "Planner, Painel Diário, Ciclos, Relatórios, Histórico, Eras, Legado, Oráculo, Mundo Social, Clãs, Loja, Arsenal e Perfil Soberano trabalham como uma experiência única."],
      ["Estado", "Refino forte, com foco em fechamento, validação e publicação."],
    ],
  },
  {
    slug: "mind-practice", track: "apps", title: "Mind Practice", image: "assets/mindpractice.jpg",
    frame: "phone", screens: ["assets/telas/mind-practice-1.webp", "assets/telas/mind-practice-2.webp"], level: 8,
    text: "Escolhas rápidas sob pressão que revelam os seus padrões.",
    app: { site: null, download: null },
    pages: [
      ["Resumo", "Um simulador de reatividade social sob pressão, feito para treinar leitura e resposta."],
      ["Visão", "Situações sociais aparecem em modo imersivo, e cada resposta altera traços comportamentais."],
      ["Sistema", "Cada sessão gera score, deslocamento de perfil e leitura de padrões de decisão."],
      ["Estado", "Em refino, com testes e possíveis ajustes antes do lançamento."],
    ],
  },
  {
    slug: "elite", track: "apps", title: "Elite50", image: "assets/elite50.jpg",
    frame: "phone", screens: ["assets/telas/elite-1.webp", "assets/telas/elite-2.webp"], level: 8,
    text: "Comande um clube de futebol futurista em tempo real.",
    app: { site: null, download: null },
    pages: [
      ["Resumo", "Um manager game de futebol futurista em tempo real, feito primeiro para o celular."],
      ["Visão", "Você comanda um clube vivo, com rotina curta e consequência real em elenco, score, tática e carreira."],
      ["Sistema", "Mundo, clube, elenco, tática, treino, mercado, notícias e partidas entram em um loop contínuo de temporada."],
      ["Estado", "Em refino. Lançamento ainda não confirmado."],
    ],
  },
  {
    slug: "kingsworld", track: "apps", title: "KingsWorld", image: "assets/kingsworld.jpg",
    frame: "phone", screens: ["assets/telas/kingsworld-1.webp", "assets/telas/kingsworld-2.webp"], level: 5,
    text: "Administre recursos, proteja pessoas e expanda o seu território.",
    app: { site: "https://king-s-world-three.vercel.app/jogar", siteLabel: "Jogar o teste", download: null },
    pages: [
      ["Resumo", "Um jogo mobile de estratégia em mundos sazonais."],
      ["Visão", "Cada jogador lidera um reino, escolhe um rei, desenvolve cidades, recruta heróis, explora o mapa e tenta acumular influência."],
      ["Sistema", "Governo, Produção, Sociedade, Quartel e Muralha definem o crescimento real de cada cidade."],
      ["Estado", "Em desenvolvimento, com as telas principais já montadas."],
    ],
  },
  {
    slug: "snapfire", track: "apps", title: "Snapfire", image: "assets/snapfire.jpg",
    frame: "phone", screens: ["assets/telas/snapfire-1.webp", "assets/telas/snapfire-2.webp"], level: 6,
    text: "Um FPS no mundo real: a câmera do celular é a mira e cada foto é um tiro.",
    links: [["Jogar o teste", "https://snapfire-kappa.vercel.app/"]],
    pages: [
      ["Resumo", "Um FPS tático jogado ao vivo com os amigos. Você mira com a câmera do celular, dispara um SNAP e a IA julga onde o tiro pegou."],
      ["Visão", "O mapa é o lugar onde vocês estão. Jogue só com quem topou participar, em uma área combinada."],
      ["Sistema", "Crie a sala, separe os times e registre os jogadores com uma foto. Tem Team Deathmatch, Busca e Destruição e treino solo, com vida, colete, munição e placar na tela."],
      ["Estado", "Versão de teste aberta no navegador, em calibração com partidas reais."],
    ],
  },
  {
    slug: "tarot", track: "studio", title: "Tarot", image: "assets/tarot.jpg",
    frame: "art", screens: ["assets/tarot.jpg"], level: 4,
    text: "Um deck autoral em que cada carta é um fragmento de mundo.",
    pages: [
      ["Resumo", "Um sistema simbólico baseado em cartas de tarot, com estrutura de arquétipos e interpretação."],
      ["Visão", "Cada carta funciona como imagem, símbolo e fragmento de mundo."],
      ["Sistema", "A combinação de cartas gera interpretação e reflexão."],
      ["Estado", "Publicação comercial em preparação. Formato e plataforma ainda serão definidos."],
    ],
  },
  {
    slug: "sabedoria-animada", track: "studio", title: "Sabedoria Animada", image: "assets/sabedoria-animada.jpg",
    frame: "stack",
    // Pilha de thumbs, da mais antiga para a mais nova; a última fica por cima. Vídeo novo: ponha a thumb no fim.
    screens: [
      "assets/studio/01-anel-do-rei.webp",
      "assets/studio/02-peso-do-copo.webp",
      "assets/studio/03-arqueiro-cego.webp",
      "assets/studio/04-matrix-oculta.webp",
      "assets/studio/05-prisao-energetica.webp",
      "assets/studio/06-queda-de-sophia.webp",
    ], level: 9,
    text: "Histórias, filosofia e mistérios em vídeos animados.",
    links: [["Ver canal", "https://www.youtube.com/@SabedoriaAnimada1"]],
    pages: [
      ["Resumo", "Sabedoria Animada: lições, histórias e mistérios contados em vídeos ilustrados."],
      ["Visão", "História, comportamento, filosofia, poder e mistérios entram em séries visuais."],
      ["Sistema", "Cada vídeo conecta conceitos em uma linha maior e pode influenciar os próximos temas."],
      ["Estado", "Canal no ar, com 6 vídeos. O mais novo: A Queda de Sophia, o primeiro da série Segredos da Humanidade."],
    ],
  },
  {
    slug: "frequencias-sagradas", track: "studio", title: "Frequências Sagradas", image: "assets/frequencias-sagradas.jpg",
    frame: "stack",
    // Mesma regra: vídeo novo vai no fim da lista.
    screens: [
      "assets/frequencias/01-sorte-liquida.webp",
      "assets/frequencias/02-limpeza-completa.webp",
      "assets/frequencias/03-luz-encarnada.webp",
      "assets/frequencias/04-selo-13-dimensao.webp",
    ], level: 9,
    text: "Meditações guiadas e afirmações com trilha e imagens.",
    links: [["Ver canal", "https://www.youtube.com/@FrequenciasSagradas0"]],
    pages: [
      ["Resumo", "Frequências Sagradas: meditações guiadas e sessões de afirmações."],
      ["Visão", "Cada sessão leva a uma jornada visual com voz, música e paisagens."],
      ["Sistema", "Roteiro, voz e imagens seguem o mesmo método de produção do estúdio."],
      ["Estado", "Canal no ar, com 4 vídeos. O mais novo: Selo da 13ª Dimensão."],
    ],
  },
  {
    slug: "master-of-none", track: "studio", title: "Master of None", image: "assets/master-of-none.jpg?v=3",
    frame: "video", screens: ["assets/telas/master-of-none-1.webp?v=2", "assets/telas/master-of-none-2.webp?v=2"], level: 4,
    text: "Minha stream na Twitch, com Magic e Dota ao vivo.",
    links: [["Canal na Twitch", "https://www.twitch.tv/arabeco1"]],
    pages: [
      ["Resumo", "Um canal de games ao vivo na Twitch. Por enquanto, MTG Arena e Dota 2."],
      ["Visão", "Quem faz de tudo não é mestre de nada, mas muitas vezes se sai melhor do que o mestre de uma coisa só. Aqui, variar é a ideia."],
      ["Sistema", "O cronograma da semana ainda está em aberto. Os dias e horários de cada jogo vão aparecer aqui."],
      ["Estado", "Em preparação. A data da primeira live ainda será marcada."],
    ],
  },
  {
    slug: "mapa-do-imperio", track: "info", title: "Mapa do Império", image: "links/assets/mapa-do-imperio.png",
    frame: "phone", screens: ["assets/telas/mapa-do-imperio-1.webp", "assets/telas/mapa-do-imperio-2.webp"], level: 9,
    text: "Sete aulas e uma ficha digital para organizar a sua vida, no seu ritmo.",
    links: [["Comprar na Hotmart", "https://go.hotmart.com/R108095318H?dp=1"]],
    pages: [
      ["Resumo", "Um percurso para organizar sua rotina, suas prioridades e seus próximos passos. Sete aulas gravadas e uma ficha digital para aplicar no seu ritmo."],
      ["Visão", "Aulas gravadas para estudar de forma independente. O curso não inclui tutoria individual; o suporte é para dificuldades técnicas de acesso e arquivos."],
      ["Sistema", "Sete aulas: Abertura, Identidade, Vigor, Ordem, Soberania, Integração e Coroação. A ficha digital reúne suas decisões e pode ser atualizada e exportada para PDF."],
      ["Estado", "Disponível na Hotmart."],
    ],
  },
];

// Fases da régua de maturidade (REGUA-MATURIDADE.md): uma para apps, outra para conteúdo.
const PHASES = {
  apps: ["Ideia", "Infraestrutura", "Design", "Fluxo", "Engine", "Persistência", "Validação", "Refino", "O Ataque", "Produto Vivo"],
  content: ["Ideia", "Estrutura", "Identidade", "Jornada", "Produção", "Montagem", "Revisão", "Refino", "O Ataque", "Produto Vivo"],
};

(() => {
  // Outras páginas (como o Método) carregam este arquivo só pelos dados acima.
  if (!document.getElementById("labCards")) return;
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

  // A dica de toque some de vez depois do primeiro uso.
  const HINT_KEY = "becoslab.dica-toque";
  let learned = false;
  try { learned = localStorage.getItem(HINT_KEY) === "1"; } catch { /* Sem armazenamento, a dica volta na próxima visita. */ }
  document.body.classList.toggle("show-tap-hint", !learned);
  function learnTap() {
    if (learned) return;
    learned = true;
    document.body.classList.remove("show-tap-hint");
    try { localStorage.setItem(HINT_KEY, "1"); } catch { /* Idem. */ }
  }

  // No celular, sem desfoques nem sombras grandes: o Chrome do Android pisca ao redesenhá-los durante o movimento.
  document.body.classList.toggle("is-light", matchMedia("(hover: none) and (pointer: coarse)").matches);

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
      const a = el("a", "card-cta");
      a.innerHTML = `${svgIcon("link")}<span></span>`; a.lastChild.textContent = label;
      a.href = url; a.target = "_blank"; a.rel = "noopener"; a.draggable = false;
      row.append(a);
    }
    return row;
  }

  const ICONS = {
    site: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9z"/>',
    download: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
  };
  const svgIcon = (kind) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[kind]}</svg>`;
  // Botão de site: com texto e símbolo de link, para não confundir com abrir o card.
  function siteButton(url, title, label = "Visitar o site") {
    const button = el(url ? "a" : "button", url ? "card-cta" : "card-cta is-off");
    button.innerHTML = `${svgIcon("link")}<span></span>`;
    button.lastChild.textContent = url ? label : "Site em breve";
    button.setAttribute("aria-label", url ? `Visitar o site do ${title}` : `Site do ${title} em breve`);
    if (url) { button.href = url; button.target = "_blank"; button.rel = "noopener"; button.draggable = false; }
    else { button.type = "button"; button.disabled = true; }
    return button;
  }
  // Botão só com símbolo; sem endereço, aparece apagado.
  function iconButton(kind, url, label) {
    const button = el(url ? "a" : "button", "card-icon");
    button.innerHTML = svgIcon(kind);
    const name = url ? label : `${label} (em breve)`;
    button.setAttribute("aria-label", name);
    button.title = name;
    if (url) { button.href = url; button.target = "_blank"; button.rel = "noopener"; button.draggable = false; }
    else { button.type = "button"; button.disabled = true; }
    return button;
  }

  function levelOf(project) {
    const box = el("div", "plate-state");
    const phase = PHASES[project.track === "apps" ? "apps" : "content"][project.level - 1];
    const bar = el("span", "plate-bar");
    bar.setAttribute("aria-hidden", "true");
    bar.style.setProperty("--level", String(project.level));
    box.append(el("p", "plate-level", `Nível ${project.level} de 10: ${phase}`), bar);
    return box;
  }

  // Etiqueta do card: símbolo, nome e a bolinha com o nível; o anel em volta mostra quanto falta para 10.
  function nameplate(project) {
    const plate = el("div", "card-plate");
    const icon = el("img"); icon.src = project.image; icon.alt = ""; icon.draggable = false;
    const badge = el("span", "plate-badge");
    badge.setAttribute("role", "img");
    badge.setAttribute("aria-label", `Nível ${project.level} de 10`);
    badge.style.setProperty("--level", String(project.level));
    badge.append(el("small", "", "nv"), el("strong", "", String(project.level)));
    plate.append(icon, el("h2", "", project.title), badge);
    return plate;
  }

  // Telas em molduras de celular ("phone"), capas de vídeo ("video") ou a arte inteira ("art").
  function sceneOf(project, screens, frame = project.frame) {
    const scene = el("div", `card-scene scene-${frame}`);
    scene.style.setProperty("--art", `url("${project.image}")`);
    const visible = frame === "stack" ? screens.slice(-5) : screens;
    visible.forEach((src, index) => {
      const screen = el("span", "scene-item");
      if (frame === "stack") {
        const depth = visible.length - 1 - index;
        screen.style.setProperty("--k", String(depth));
        screen.style.setProperty("--r", `${depth % 2 ? -1 : 1}`);
      }
      const image = el("img"); image.src = src; image.alt = ""; image.draggable = false;
      screen.append(image);
      scene.append(screen);
    });
    return scene;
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
    const scene = sceneOf(project, project.screens);
    const copy = el("div", "card-copy");
    const actions = linkRow(project);
    if (project.app) {
      actions.classList.add("is-app");
      actions.append(
        siteButton(project.app.site, project.title, project.app.siteLabel),
        iconButton("download", project.app.download, `Baixar o ${project.title}`),
      );
    }
    copy.append(el("p", "", project.text), actions);
    const shot = el("div", "card-shot");
    shot.append(scene, copy, el("span", "card-hint", "Toque para abrir"));
    front.append(nameplate(project), shot);

    inner.append(front);
    const shade = el("span", "card-shade");
    card.append(inner, shade);
    // Clicar no card do centro abre o slideshow; os botões de link levam para fora.
    card.tabIndex = 0;
    card.onclick = (event) => {
      if (dragged || event.target.closest("button, a")) return;
      if (project !== current) goTo(project);
      else { learnTap(); openSlides(project); }
    };
    card.onkeydown = (event) => {
      if ((event.key === "Enter" || event.key === " ") && event.target === card && project === current) { event.preventDefault(); openSlides(project); }
    };
    stage.append(card);
    Object.assign(project, { thumb, card, inner, shade });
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
    // Fica só transparente, sem sumir: ao reaparecer, o celular não precisa redesenhar a imagem.
    style.pointerEvents = opacity ? "" : "none";
    // Escurece os cards do lado mexendo só na opacidade de uma camada própria: o celular não redesenha a imagem.
    project.shade.style.opacity = String(Math.min(far, 1.6) * 0.38);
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
    placeAll();
  }

  // O que é caro de redesenhar (fundo desfocado e a tira de quadradinhos) só muda com o carrossel parado.
  function syncChrome() {
    stage.classList.remove("is-moving");
    ambient.style.backgroundImage = shown.length ? `url("${current.image}")` : "none";
    const strip = thumbs.parentElement, { thumb } = current;
    if (!shown.length || strip.scrollWidth <= strip.clientWidth) return;
    const left = thumb.offsetLeft + thumb.offsetWidth / 2 - strip.clientWidth / 2;
    strip.scrollTo({ left, behavior: calm.matches ? "auto" : "smooth" });
  }

  // Cada card que cruza o centro vira o destaque e dá um toque.
  function passCards() {
    const project = shown[Math.round(clamp(pos))];
    if (!project || project === current) { placeAll(); return; }
    closeCards();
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
    stage.classList.add("is-moving");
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
    syncChrome();
  }

  function closeCards() {
  }

  function settle() {
    syncChrome();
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
    closeCards();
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
    closeCards();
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

  // Slideshow do projeto: uma página por vez, com a imagem de um lado e o texto do outro.
  const slides = $("#labSlides");
  const slideMedia = $("#slideMedia");
  const slideCopy = $("#slideCopy");
  const slideTabs = $("#slideTabs");
  const slideStep = [...slides.querySelectorAll("[data-slide-step]")];
  let slideProject = null;
  let slideIndex = 0;

  function slideScene(project, index) {
    // Na pilha, Visão e Sistema mostram os dois vídeos mais novos.
    const stack = project.frame === "stack";
    const [first, second = first] = stack ? [...project.screens].reverse() : project.screens;
    const single = stack ? "video" : project.frame;
    if (index === 1) return sceneOf(project, [first], single);
    if (index === 2) return sceneOf(project, [second], single);
    if (index === 3) return sceneOf(project, [project.image], "art");
    return sceneOf(project, project.screens);
  }

  function showSlide(index, direction = 0) {
    const { pages } = slideProject;
    if (index < 0 || index >= pages.length) return;
    slideIndex = index;
    const [title, text] = pages[index];
    const heading = el("h2", "", index === 0 ? slideProject.title : title); heading.id = "slideTitle";
    const parts = [heading, el("p", "", text)];
    if (title === "Estado") parts.push(levelOf(slideProject));
    slideCopy.replaceChildren(...parts);
    slideMedia.replaceChildren(slideScene(slideProject, index));
    [...slideTabs.children].forEach((tab, i) => {
      if (i === index) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    for (const button of slideStep) button.disabled = Number(button.dataset.slideStep) < 0 ? index === 0 : index === pages.length - 1;
    if (!direction) return;
    tick();
    if (calm.matches) return;
    for (const node of [slideMedia.firstChild, slideCopy]) {
      node.animate([{ opacity: 0, translate: `${direction * 36}px 0` }, { opacity: 1, translate: "0 0" }], { duration: 260, easing: "cubic-bezier(.2,.85,.25,1)" });
    }
  }
  function goToSlide(index) {
    if (index !== slideIndex) showSlide(index, Math.sign(index - slideIndex));
  }

  function openSlides(project) {
    slideProject = project;
    slideTabs.replaceChildren(...project.pages.map(([title], index) => {
      const tab = el("button", "show-tab", title); tab.type = "button";
      tab.onclick = () => goToSlide(index);
      return tab;
    }));
    const links = project.app
      ? [[project.app.siteLabel || "Visitar o site", project.app.site], ["Baixar", project.app.download]].filter(([, url]) => url)
      : project.links;
    const share = el("button", "card-more", "Compartilhar"); share.type = "button";
    share.onclick = () => shareProject(project, share);
    $("#slideActions").replaceChildren(...linkRow({ links }).children, share);
    showSlide(0);
    tick(12);
    // O voltar do navegador fecha o slideshow antes de sair da galeria.
    history.pushState({ slides: true }, "", location.href);
    slides.showModal();
  }
  slides.addEventListener("close", () => { if (history.state?.slides) history.back(); });
  slides.addEventListener("click", (event) => { if (event.target === slides) slides.close(); });
  $("#closeSlides").onclick = () => slides.close();
  for (const button of slideStep) button.onclick = () => goToSlide(slideIndex + Number(button.dataset.slideStep));
  slides.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (step && slideProject.pages[slideIndex + step]) goToSlide(slideIndex + step);
  });
  let touch = null;
  slides.addEventListener("touchstart", (event) => { touch = event.touches.length === 1 ? event.touches[0] : null; }, { passive: true });
  slides.addEventListener("touchend", (event) => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX, dy = event.changedTouches[0].clientY - touch.clientY;
    touch = null;
    const step = dx < 0 ? 1 : -1;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && slideProject.pages[slideIndex + step]) goToSlide(slideIndex + step);
  }, { passive: true });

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
      stage.classList.add("is-dragging", "is-moving");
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
    if (gallery.hidden || slides.open || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") move(1);
    else if (event.key === "ArrowLeft") move(-1);
    else if (event.key === "Escape") {
      close();
    }
  });

  function syncRoute() {
    const project = LAB_PROJECTS.find((item) => item.slug === location.hash.slice(1));
    if (project) open(project, { push: false });
    else close({ push: false });
  }
  window.addEventListener("popstate", () => {
    if (slides.open) slides.close();
    else if (gallery.hidden || location.hash.slice(1) !== current.slug) syncRoute();
  });

  const track = new URLSearchParams(location.search).get("track");
  if (on.has(track)) {
    on.clear(); on.add(track);
    applyFilters();
    if (!location.hash) open(current, { push: false });
  }
  closeCards();
  render();
  syncRoute();
})();
