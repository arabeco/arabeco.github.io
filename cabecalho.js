// Botões fixos da home, News e Método:
// - "Live" (canto de cima): fica apagado e acende verde quando a Twitch está ao vivo.
// - Estrela "Trabalhe comigo" (canto de baixo): abre o formulário de contato.
(() => {
  const TWITCH = "arabeco1";
  // E-mail que recebe os pedidos do "Trabalhe comigo".
  const WORK_EMAIL = "misterxhermit@gmail.com";
  const SERVICES = ["Apps e MVPs", "Sites e dashboards", "UX de produto", "Vídeo e visual"];

  if (!document.querySelector(".stage-topline")) return;

  const svg = (paths) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  // ---- Live ----
  const live = document.createElement("a");
  live.className = "live-pill";
  live.href = `https://www.twitch.tv/${TWITCH}`;
  live.target = "_blank";
  live.rel = "noopener";
  live.innerHTML = '<span class="live-dot" aria-hidden="true"></span><span>Live</span>';

  const setLive = (on) => {
    live.classList.toggle("is-live", on);
    live.title = on ? "Ao vivo agora na Twitch" : "Offline. Abre o canal na Twitch";
    live.setAttribute("aria-label", on ? "Ao vivo agora na Twitch" : "Live na Twitch: offline");
  };
  setLive(false);

  async function checkLive() {
    try {
      const res = await fetch(`https://decapi.me/twitch/uptime/${TWITCH}`, { cache: "no-store" });
      const text = (await res.text()).toLowerCase();
      setLive(res.ok && !text.includes("offline") && !text.includes("error") && !text.includes("not found"));
    } catch {
      setLive(false);
    }
  }
  checkLive();
  setInterval(() => { if (!document.hidden) checkLive(); }, 120000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) checkLive(); });

  // ---- Trabalhe comigo ----
  const workBtn = document.createElement("button");
  workBtn.type = "button";
  workBtn.className = "work-fab";
  workBtn.setAttribute("aria-haspopup", "dialog");
  workBtn.setAttribute("aria-label", "Trabalhe comigo");
  workBtn.innerHTML = `${svg('<path d="M12 3.2l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7z"/>')}<span>Trabalhe comigo</span>`;

  document.body.append(live, workBtn);

  const modal = document.createElement("dialog");
  modal.className = "work-modal";
  modal.setAttribute("aria-labelledby", "workTitle");
  modal.innerHTML = `
    <button class="work-close" type="button" aria-label="Fechar">${svg('<path d="M6 6l12 12M18 6 6 18"/>')}</button>
    <form class="work-body" novalidate>
      <h2 id="workTitle">Trabalhe comigo</h2>
      <p>Sites, apps, dashboards, UX de produto, sistemas criativos e vídeos. Conta o que você precisa que eu respondo por e-mail.</p>
      <fieldset class="work-services">
        <legend>O que você precisa</legend>
        ${SERVICES.map((s) => `<label><input type="checkbox" value="${s}" /><span>${s}</span></label>`).join("")}
      </fieldset>
      <div class="work-grid">
        <label class="work-field"><span>Nome</span><input name="nome" type="text" autocomplete="name" placeholder="Seu nome" /></label>
        <label class="work-field"><span>E-mail</span><input name="email" type="email" autocomplete="email" placeholder="voce@email.com" /></label>
      </div>
      <label class="work-field"><span>Sobre o projeto</span><textarea name="mensagem" rows="4" placeholder="O que é, para quando e qualquer detalhe que ajude."></textarea></label>
      <button class="work-send" type="submit">${svg('<path d="M4 6h16v12H4z"/><path d="m4 8 8 6 8-6"/>')}<span>Enviar e-mail</span></button>
    </form>`;
  document.body.append(modal);

  const form = modal.querySelector("form");
  const close = () => {
    if (!modal.open) return;
    if (history.state?.work) history.back();
    else modal.close();
  };
  const open = () => {
    if (modal.open) return;
    modal.showModal();
    history.pushState({ work: true }, "", location.href);
  };

  workBtn.onclick = open;
  modal.querySelector(".work-close").onclick = close;
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  modal.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  window.addEventListener("popstate", () => { if (modal.open && !history.state?.work) modal.close(); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const picked = [...form.querySelectorAll(".work-services input:checked")].map((i) => i.value);
    const nome = String(data.get("nome") || "").trim();
    const email = String(data.get("email") || "").trim();
    const msg = String(data.get("mensagem") || "").trim();
    const body = [
      "Oi! Quero falar sobre um trabalho com o Beco's Lab.",
      "",
      picked.length ? `Preciso de: ${picked.join(", ")}` : "",
      nome ? `Nome: ${nome}` : "",
      email ? `E-mail: ${email}` : "",
      msg ? `\n${msg}` : "",
    ].filter(Boolean).join("\n");
    const subject = `Trabalho${nome ? ` · ${nome}` : ""}`;
    location.href = `mailto:${WORK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
