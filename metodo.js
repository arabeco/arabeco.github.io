// Régua de maturidade (cópia de REGUA-MATURIDADE.md). Os projetos de cada nível vêm de LAB_PROJECTS, em galeria.js.
// Cada nível: [nome, o que precisa existir, gate].
const RULERS = {
  apps: {
    levels: [
      ["Ideia", ["Manifesto do projeto e o superpoder dele por escrito.", "Fluxograma das decisões e caminhos do usuário.", "Stack técnica definida e validada."], "Blueprint completo e escopo travado, sem furos."],
      ["Infraestrutura", ["Repositório, projeto e design system configurados.", "Banco ativo com tabelas, regras de acesso e login.", "Deploy no ar com URL de teste respondendo."], "Ambiente de desenvolvimento e nuvem em harmonia."],
      ["Design", ["Paleta e tipografia no código.", "Componentes base: botões, cards, superfícies.", "Menus funcionando e padronizados."], "Interface consolidada, com cara de produto premium."],
      ["Fluxo", ["Navegação completa entre todas as telas.", "Onboarding e transições de tela."], "Caminho do usuário mapeado e navegável."],
      ["Engine", ["Tipos globais organizados e sem erros.", "Cálculos, score e decisões centrais implementados."], "O núcleo do produto funciona."],
      ["Persistência", ["Estado global integrado.", "Dados salvos no aparelho.", "Recarregar a página não apaga nada."], "Memória confiável, o usuário não perde o que fez."],
      ["Validação", ["Login real funcionando.", "Sincronização entre o aparelho e o banco.", "Progresso salvo e perfil em vários aparelhos.", "Alguém de fora usou o fluxo completo e devolveu feedback por escrito."], "App conectado, seguro e validado por alguém que não sou eu."],
      ["Refino", ["Avisos de erro e de sucesso em todo o app.", "Performance e carregamento otimizados.", "Versão mobile testada em aparelho de verdade.", "Área premium e pagamento dentro do app."], "Produto de prateleira, sem ponta solta."],
      ["O Ataque", ["Ficha completa nas lojas de apps.", "Redes sociais e página de pré-cadastro.", "Beta fechado rodando: 20 pessoas por 14 dias.", "Material visual e bastidores sendo publicados."], "Validação externa concluída e primeira tração."],
      ["Produto Vivo", ["Lançamento para o público geral.", "Pagamentos e planos ativos.", "Página da loja otimizada: palavras-chave e telas.", "Métricas e tráfego acompanhados."], "Receita e escala ativas."],
    ],
  },
  content: {
    levels: [
      ["Ideia", ["Tema, promessa e público por escrito.", "O que a pessoa leva embora depois de consumir."], "Escopo travado, dá para explicar em uma frase."],
      ["Estrutura", ["Roteiro ou sumário completo.", "Divisão em módulos, capítulos ou episódios."], "O esqueleto inteiro existe no papel."],
      ["Identidade", ["Capa, paleta e tipografia definidas.", "Padrão de thumbnail, slide ou página."], "Qualquer peça nova já nasce parecida com as outras."],
      ["Jornada", ["Ordem das aulas ou episódios definida.", "O caminho da pessoa do começo ao fim."], "A sequência faz sentido sozinha."],
      ["Produção", ["Conteúdo bruto gravado ou escrito, do início ao fim."], "Existe material de todas as partes."],
      ["Montagem", ["Edição feita.", "Legendas, imagens e elementos visuais integrados."], "Dá para consumir do começo ao fim sem travar."],
      ["Revisão", ["Alguém de fora consumiu e devolveu feedback por escrito.", "Pontos concretos listados, separados de questão de gosto."], "Validação externa antes de empacotar."],
      ["Refino", ["Correções do feedback aplicadas.", "Acabamento: sincronia, respiro e padrão consistente."], "Produto de prateleira, sem ponta solta visível."],
      ["O Ataque", ["Página de vendas, canal ou ficha do produto no ar.", "Material de divulgação produzido.", "Primeiros posts publicados."], "Existe do lado de fora, dá para alguém encontrar."],
      ["Produto Vivo", ["Publicado e recebendo pessoas.", "Gerando inscrito, venda ou retorno que dá para medir."], "Vivo sem precisar de empurrão manual."],
    ],
  },
};
// Os mesmos grupos da home. Apps usa a régua de apps; Studio e Infoprodutos usam a de conteúdo.
const GROUPS = {
  apps: { name: "Apps", ruler: "apps", note: "Para software: app, jogo, plataforma, sistema." },
  studio: { name: "Studio", ruler: "content", note: "Canais, stream e arte. Usa a régua de conteúdo." },
  info: { name: "Infoprodutos", ruler: "content", note: "Cursos e materiais. Usa a régua de conteúdo." },
};
// Níveis que significam a mesma coisa nas duas réguas.
const SHARED = new Set([1, 7, 8, 9, 10]);

(() => {
  const ladder = document.getElementById("methodLadder");
  const note = document.getElementById("rulerNote");
  const modal = document.getElementById("levelModal");
  const body = document.getElementById("levelBody");
  const switches = [...document.querySelectorAll("[data-group]")];
  const projects = typeof LAB_PROJECTS === "undefined" ? [] : LAB_PROJECTS;
  let group = "apps";
  const rulerOf = () => RULERS[GROUPS[group].ruler];

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const tick = (ms = 8) => { if ("vibrate" in navigator && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(ms); };
  const at = (level) => projects.filter((project) => project.track === group && project.level === level);

  function badge(level) {
    const box = el("span", "plate-badge");
    box.style.setProperty("--level", level);
    box.append(el("small", "", "nv"), el("strong", "", String(level)));
    return box;
  }

  function faces(list, linked) {
    const row = el("span", "method-faces");
    for (const project of list) {
      const face = el(linked ? "a" : "span", "method-face");
      if (linked) { face.href = `index.html#${project.slug}`; face.append(el("span", "", project.title)); }
      const icon = el("img"); icon.src = project.image; icon.alt = linked ? "" : project.title; icon.title = project.title;
      face.prepend(icon);
      row.append(face);
    }
    return row;
  }

  function render() {
    const { levels } = rulerOf();
    note.textContent = GROUPS[group].note;
    const rows = [];
    for (let level = levels.length; level >= 1; level--) {
      const [name, , gate] = levels[level - 1];
      const row = el("li");
      const button = el("button", "method-step");
      button.type = "button";
      const copy = el("span", "method-copy");
      copy.append(el("strong", "", name), el("span", "", gate));
      button.append(badge(level), copy, faces(at(level), false));
      button.onclick = () => openLevel(level);
      row.append(button);
      rows.push(row);
    }
    ladder.replaceChildren(...rows);
  }

  function openLevel(level) {
    const [name, items, gate] = rulerOf().levels[level - 1];
    const head = el("div", "level-head");
    const title = el("h2", "", name); title.id = "levelTitle";
    const label = el("span", "level-kicker", `Nível ${level} · ${GROUPS[group].name}`);
    const titles = el("div"); titles.append(label, title);
    head.append(badge(level), titles);
    const list = el("ul", "level-items");
    for (const item of items) list.append(el("li", "", item));
    const gateBox = el("div", "level-gate");
    gateBox.append(el("span", "", "Gate para subir"), el("p", "", gate));
    const parts = [head, list, gateBox];
    if (SHARED.has(level)) parts.push(el("p", "level-shared", "Este nível significa a mesma coisa nas duas réguas, de apps e de conteúdo."));
    const here = at(level);
    if (here.length) {
      const block = el("div", "level-projects");
      block.append(el("span", "", "Projetos neste nível"), faces(here, true));
      parts.push(block);
    }
    body.replaceChildren(...parts);
    body.scrollTop = 0;
    tick(10);
    history.pushState({ level }, "", location.href);
    modal.showModal();
  }

  function closeLevel() {
    if (history.state?.level) history.back();
    else modal.close();
  }
  document.getElementById("closeLevel").onclick = closeLevel;
  modal.addEventListener("click", (event) => { if (event.target === modal) closeLevel(); });
  modal.addEventListener("cancel", (event) => { event.preventDefault(); closeLevel(); });
  window.addEventListener("popstate", () => { if (modal.open) modal.close(); });

  for (const button of switches) {
    button.onclick = () => {
      if (button.dataset.group === group) return;
      group = button.dataset.group;
      for (const other of switches) other.setAttribute("aria-pressed", String(other === button));
      tick(8);
      render();
    };
  }
  render();
})();
