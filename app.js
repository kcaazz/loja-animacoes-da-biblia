/* Loja Animações da Bíblia: monta as vitrines a partir de produtos.js */
(() => {
  "use strict";

  // ===== Links do canal (confira antes de publicar) =====
  const CANAL = {
    youtube: "https://www.youtube.com/@animacoesdabiblia",
    instagram: "https://www.instagram.com/animacoesdabiblia",
    tiktok: "https://www.tiktok.com/@animacoesdabiblia",
  };

  const P = (window.PRODUTOS || []).filter((p) => p.img); // sem foto = página fora do ar na Amazon
  const porId = Object.fromEntries(P.map((p) => [p.id, p]));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ===== Símbolo da marca: candeia sobre a Bíblia, disco azul com aro amarelo =====
  const FLAME = "M 0 0 C -18 -4 -26 -22 -20 -44 C -15 -34 -11 -31 -8 -31 C -11 -56 -4 -78 4 -100 C 10 -78 20 -64 18 -44 C 21 -47 25 -53 27 -58 C 35 -34 26 -6 0 0 Z";
  const FLAME_IN = "M 1 -10 C -9 -14 -11 -30 -3 -48 C 0 -36 6 -32 6 -26 C 9 -30 11 -34 12 -36 C 16 -22 12 -12 1 -10 Z";
  const LAMP = `
    <path d="M 0 66 C -50 50 -112 48 -170 58 L -172 106 C -112 96 -50 98 0 114 C 50 98 112 96 172 106 L 170 58 C 112 48 50 50 0 66 Z" fill="#9a3b2f" stroke="#2a2d34" stroke-width="8" stroke-linejoin="round"/>
    <path d="M 0 56 C -46 40 -104 38 -158 48 L -160 92 C -106 84 -48 86 0 102 Z" fill="#fbf9f4" stroke="#2a2d34" stroke-width="7" stroke-linejoin="round"/>
    <path d="M 0 56 C 46 40 104 38 158 48 L 160 92 C 106 84 48 86 0 102 Z" fill="#fbf9f4" stroke="#2a2d34" stroke-width="7" stroke-linejoin="round"/>
    <path d="M -142 62 C -104 54 -56 56 -18 70 M -142 76 C -104 68 -56 70 -18 84 M 142 62 C 104 54 56 56 18 70 M 142 76 C 104 68 56 70 18 84" stroke="#cdbf9f" stroke-width="5" fill="none"/>
    <path d="M -96 4 C -124 -4 -132 24 -104 34" fill="#c8794a" stroke="#2a2d34" stroke-width="8" stroke-linejoin="round"/>
    <path d="M -100 22 C -100 -12 -56 -26 -8 -26 C 32 -26 60 -16 72 -6 C 84 -14 108 -14 116 0 C 122 12 112 24 98 24 C 88 24 80 26 72 34 C 54 50 26 58 -10 58 C -60 58 -100 48 -100 22 Z" fill="#c8794a" stroke="#2a2d34" stroke-width="8" stroke-linejoin="round"/>
    <path d="M -94 34 C -60 50 20 52 66 34 C 50 50 22 56 -10 56 C -50 56 -82 48 -94 34 Z" fill="#a35a33"/>
    <path d="M -86 26 C -50 38 20 38 62 24" stroke="#2a2d34" stroke-width="4" fill="none" opacity=".4"/>
    <ellipse cx="-14" cy="-13" rx="48" ry="10" fill="#e6a172" stroke="#2a2d34" stroke-width="5"/>
    <ellipse cx="-14" cy="-13" rx="13" ry="4.5" fill="#2a2d34"/>
    <ellipse cx="106" cy="-3" rx="8" ry="3.5" fill="#2a2d34"/>
    <g transform="translate(106 -2) scale(1.45)"><path d="${FLAME}" fill="#ffd54a" stroke="#2a2d34" stroke-width="5.5" stroke-linejoin="round"/><path d="${FLAME_IN}" fill="#ff9b3d"/></g>`;
  let emb = 0;
  const emblema = () => {
    const id = "em" + emb++;
    return `<svg viewBox="0 0 1080 1080" role="img" aria-label="Símbolo Animações da Bíblia"><defs>
      <radialGradient id="${id}b" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#33417f"/><stop offset=".55" stop-color="#1f2a5a"/><stop offset="1" stop-color="#151d40"/></radialGradient>
      <clipPath id="${id}c"><circle cx="540" cy="540" r="540"/></clipPath></defs>
      <g clip-path="url(#${id}c)"><rect width="1080" height="1080" fill="url(#${id}b)"/>
      <circle cx="540" cy="540" r="506" fill="none" stroke="#ffd54a" stroke-width="34"/>
      <g transform="translate(528 572) scale(2.2)">${LAMP}</g></g>
      <circle cx="540" cy="540" r="534" fill="none" stroke="#2a2d34" stroke-width="12"/></svg>`;
  };
  document.querySelectorAll("[data-emblema]").forEach((el) => (el.innerHTML = emblema()));

  // ===== Ícones (traço amarelo, estilo dos destaques do Instagram) =====
  const st = 'fill="none" stroke="#ffd54a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
  const IC = {
    "Biblioteca": `<svg viewBox="0 0 32 32"><path ${st} d="M16 9c-3-2.2-7-2.6-11-2v17c4-.6 8-.2 11 2 3-2.2 7-2.6 11-2V7c-4-.6-8-.2-11 2zM16 9v17"/></svg>`,
    "Infantil": `<svg viewBox="0 0 32 32"><circle ${st} cx="16" cy="11" r="5"/><path ${st} d="M7 27c1-5 4.5-8 9-8s8 3 9 8M24 5l1 2 2 .4-1.5 1.4.4 2.1L24 10l-1.9 1 .4-2.1L21 7.4l2-.4z"/></svg>`,
    "Jogos bíblicos": `<svg viewBox="0 0 32 32"><rect ${st} x="6" y="6" width="20" height="20" rx="4"/><circle cx="11.5" cy="11.5" r="1.8" fill="#ffd54a"/><circle cx="20.5" cy="20.5" r="1.8" fill="#ffd54a"/><circle cx="16" cy="16" r="1.8" fill="#ffd54a"/><circle cx="20.5" cy="11.5" r="1.8" fill="#ffd54a"/><circle cx="11.5" cy="20.5" r="1.8" fill="#ffd54a"/></svg>`,
    "Estudo bíblico": `<svg viewBox="0 0 32 32"><path ${st} d="M8 26h16M10 22l12-12 3 3-12 12H10zM19 13l3 3"/></svg>`,
    "Fé no dia a dia": `<svg viewBox="0 0 32 32"><path ${st} d="M16 4v24M8 11h16"/><path ${st} d="M5 6l2 2M27 6l-2 2M4 17h2M28 17h-2" opacity=".7"/></svg>`,
    "Casa cristã": `<svg viewBox="0 0 32 32"><path ${st} d="M5 15L16 6l11 9M8 13v13h16V13M16 15v8M13 18h6"/></svg>`,
    "Natal": `<svg viewBox="0 0 32 32"><path ${st} d="M16 3l2.6 7.4H26l-6 4.6 2.3 7.4L16 17.8l-6.3 4.6L12 15l-6-4.6h7.4zM16 22v7"/></svg>`,
    "Todos": `<svg viewBox="0 0 32 32"><rect ${st} x="5" y="5" width="9" height="9" rx="2"/><rect ${st} x="18" y="5" width="9" height="9" rx="2"/><rect ${st} x="5" y="18" width="9" height="9" rx="2"/><rect ${st} x="18" y="18" width="9" height="9" rx="2"/></svg>`,
  };
  const icTinta = (s) => s.replaceAll("#ffd54a", "#2a2d34");

  // ===== Ilustrações de reserva (quando a foto da Amazon não carregar) =====
  const L = 'stroke="#2a2d34" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const ILUS = {
    biblia: (c = "#9a3b2f") => `<svg viewBox="0 0 160 160"><rect x="34" y="18" width="96" height="126" rx="10" fill="#fbf9f4" ${L}/><rect x="26" y="14" width="96" height="126" rx="10" fill="${c}" ${L}/><path d="M74 44v50M58 60h32" stroke="#ffd54a" stroke-width="8" stroke-linecap="round"/><path d="M40 14v126" stroke="#2a2d34" stroke-width="4" opacity=".35"/></svg>`,
    quadrinho: () => `<svg viewBox="0 0 160 160"><rect x="24" y="20" width="104" height="124" rx="8" fill="#fff" ${L}/><rect x="34" y="30" width="40" height="44" rx="4" fill="#f6e3bd" ${L}/><rect x="80" y="30" width="38" height="44" rx="4" fill="#ffd54a" ${L}/><rect x="34" y="80" width="84" height="54" rx="4" fill="#bfdbe6" ${L}/><path d="M96 92h22a8 8 0 0 1 0 16h-10l-8 8v-8h-4a8 8 0 0 1 0-16z" fill="#fff" ${L}/></svg>`,
    livro: (c = "#1f2a5a") => `<svg viewBox="0 0 160 160"><path d="M30 24h82a12 12 0 0 1 12 12v104H42a12 12 0 0 1-12-12z" fill="${c}" ${L}/><path d="M30 128a12 12 0 0 1 12-12h82" fill="none" ${L}/><path d="M42 128h82v12H42" fill="#fbf9f4" ${L}/><g transform="translate(80 74) scale(.42)"><path d="${FLAME}" fill="#ffd54a" stroke="#2a2d34" stroke-width="10"/><path d="${FLAME_IN}" fill="#ff9b3d"/></g></svg>`,
    colorir: () => `<svg viewBox="0 0 160 160"><rect x="26" y="22" width="92" height="118" rx="8" fill="#fff" ${L}/><path d="M50 108c10-30 30-44 44-44" fill="none" stroke="#2a2d34" stroke-width="4" stroke-dasharray="2 7"/><circle cx="60" cy="56" r="14" fill="none" stroke="#2a2d34" stroke-width="4" stroke-dasharray="2 7"/><g transform="rotate(35 120 100)"><rect x="112" y="40" width="16" height="78" rx="3" fill="#c8794a" ${L}/><path d="M112 118l8 18 8-18z" fill="#f1d7a4" ${L}/></g></svg>`,
    cruz: () => `<svg viewBox="0 0 160 160"><path d="M40 20c0 30 18 54 40 54s40-24 40-54" fill="none" stroke="#8a8f99" stroke-width="5" stroke-dasharray="3 6"/><path d="M72 74h16v18h16v16H88v38H72v-38H56V92h16z" fill="#dfe3ea" ${L}/></svg>`,
    terco: () => `<svg viewBox="0 0 160 160"><circle cx="80" cy="66" r="42" fill="none" stroke="#5b4636" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round" style="stroke-width:12"/><path d="M80 108v10M74 118h12v6h8v10h-8v16H74v-16h-8v-10h8z" fill="#c9a44a" ${L}/></svg>`,
    pulseira: () => `<svg viewBox="0 0 160 160"><ellipse cx="80" cy="84" rx="56" ry="36" fill="none" stroke="#7a4a2a" stroke-width="12"/><ellipse cx="80" cy="84" rx="56" ry="36" fill="none" stroke="#2a2d34" stroke-width="3"/><path d="M74 104h12v8h8v10h-8v14H74v-14h-8v-10h8z" fill="#dfe3ea" ${L}/></svg>`,
    caixinha: () => `<svg viewBox="0 0 160 160"><rect x="30" y="60" width="100" height="74" rx="8" fill="#e9a3b4" ${L}/><path d="M24 48h112v22H24z" fill="#f4c2cf" ${L}/><path d="M80 48v86" stroke="#ffd54a" stroke-width="10"/><path d="M80 48c-14-22-34-14-24 0M80 48c14-22 34-14 24 0" fill="none" ${L}/><rect x="52" y="22" width="56" height="18" rx="4" fill="#fff" ${L} transform="rotate(-8 80 31)"/></svg>`,
    jogo: () => `<svg viewBox="0 0 160 160"><rect x="40" y="26" width="62" height="88" rx="8" fill="#fbf9f4" ${L} transform="rotate(-12 71 70)"/><rect x="62" y="34" width="62" height="88" rx="8" fill="#ffd54a" ${L} transform="rotate(8 93 78)"/><text x="94" y="96" font-family="Cinzel,serif" font-weight="900" font-size="44" text-anchor="middle" fill="#2a2d34" transform="rotate(8 93 78)">?</text><rect x="28" y="104" width="34" height="34" rx="6" fill="#9a3b2f" ${L}/><circle cx="39" cy="115" r="3.5" fill="#fff"/><circle cx="51" cy="127" r="3.5" fill="#fff"/></svg>`,
    abas: () => `<svg viewBox="0 0 160 160"><rect x="30" y="26" width="84" height="112" rx="8" fill="#9a3b2f" ${L}/>${["#ffd54a","#bfdbe6","#e9a3b4","#a9c97d"].map((c,i)=>`<rect x="108" y="${36+i*24}" width="26" height="16" rx="4" fill="${c}" ${L}/>`).join("")}</svg>`,
    marca: () => `<svg viewBox="0 0 160 160"><g transform="rotate(-30 80 80)"><rect x="36" y="64" width="90" height="30" rx="8" fill="#ffd54a" ${L}/><path d="M36 70l-16 6v6l16 6" fill="#ffe98f" ${L}/><rect x="96" y="60" width="34" height="38" rx="8" fill="#2a2d34"/></g></svg>`,
    presepio: () => `<svg viewBox="0 0 160 160"><path d="M20 70L80 28l60 42" fill="none" stroke="#7a4a2a" stroke-width="10" stroke-linejoin="round"/><path d="M32 70v66h96V70" fill="#f6e3bd" ${L}/><path d="M56 136c0-16 8-24 24-24s24 8 24 24" fill="#c8794a" ${L}/><circle cx="80" cy="106" r="8" fill="#f1d7a4" ${L}/><g transform="translate(80 20) scale(.75)"><path d="M0-16l4.7 10.6L16-4l-8 8 2 12L0 10l-10 6 2-12-8-8 11.3-1.4z" fill="#ffd54a" ${L}/></g></svg>`,
    quadro: () => `<svg viewBox="0 0 160 160"><rect x="26" y="28" width="108" height="104" rx="6" fill="#c8794a" ${L}/><rect x="38" y="40" width="84" height="80" fill="#fbf9f4" ${L}/><path d="M52 64h56M58 80h44M64 96h32" stroke="#2a2d34" stroke-width="5" stroke-linecap="round" opacity=".55"/></svg>`,
    chaveiro: () => `<svg viewBox="0 0 160 160"><circle cx="64" cy="46" r="22" fill="none" stroke="#8a8f99" stroke-width="7"/><path d="M80 62l10 14" stroke="#8a8f99" stroke-width="6"/><path d="M90 76h14v18h16v14h-16v34H90v-34H74V94h16z" fill="#dfe3ea" ${L}/></svg>`,
  };
  const ilusDe = (p) => {
    const s = p.sub, n = p.nome.toLowerCase();
    if (s.includes("quadrinhos")) return ILUS.quadrinho();
    if (s === "Bíblias infantis") return ILUS.biblia("#4f8fc0");
    if (s.includes("Bíblia")) return ILUS.biblia(n.includes("feminina") || n.includes("flores") || n.includes("lírios") ? "#b45a7a" : n.includes("estudo") ? "#2a2d34" : "#9a3b2f");
    if (s === "Colorir e atividades") return ILUS.colorir();
    if (s === "Devocionais") return ILUS.livro("#c8794a");
    if (s === "Batalha espiritual") return ILUS.livro("#5a2a2a");
    if (s === "Católicos") return ILUS.livro("#4a3a7a");
    if (s === "Vida cristã") return ILUS.livro("#1f2a5a");
    if (p.aba === "Jogos bíblicos") return ILUS.jogo();
    if (s === "Decoração") return ILUS.quadro();
    if (s === "Abas") return ILUS.abas();
    if (s === "Marcação") return ILUS.marca();
    if (s.includes("Terços") || s === "Escapulários") return ILUS.terco();
    if (s === "Pulseiras") return ILUS.pulseira();
    if (s.includes("Chaveiros")) return ILUS.chaveiro();
    if (s.includes("Caixinhas")) return ILUS.caixinha();
    if (s.includes("Presépios") || s.includes("Enfeites")) return ILUS.presepio();
    if (s === "Quadros") return ILUS.quadro();
    return ILUS.cruz();
  };

  // Foto oficial do produto (servidor de imagens da Amazon, mesma imagem do SiteStripe). Se falhar, entra a ilustração.
  window.__semFoto = (img) => {
    const box = img.parentElement;
    const p = porId[img.dataset.id];
    if (!p || !box) return;
    img.remove();
    if (!box.querySelector(".card-ilus")) box.insertAdjacentHTML("beforeend", `<div class="card-ilus">${ilusDe(p)}</div>`);
  };
  window.__fotoOk = (img) => { if (img.naturalWidth < 20) window.__semFoto(img); };
  const foto = (p) => `<img src="${p.img}" alt="${esc(p.nome)}" loading="lazy" decoding="async" data-id="${p.id}" onerror="__semFoto(this)" onload="__fotoOk(this)">`;

  // ===== Textos dos cards =====
  const POR_QUE = {
    "Bíblias em quadrinhos e mangá": "A Bíblia em quadrinhos prende a atenção de quem gosta das nossas animações.",
    "Bíblias": "Bíblia bonita e fácil de ler, ótima para presentear.",
    "Bíblias de estudo": "Notas e explicações para entender o contexto de cada história.",
    "Devocionais": "Uma leitura curta por dia para começar com Deus.",
    "Vida cristã": "Leitura que fortalece a fé no dia a dia.",
    "Batalha espiritual": "Para entender o que a Bíblia diz sobre a luta espiritual.",
    "Católicos": "Clássico da espiritualidade católica.",
    "Bíblias infantis": "Histórias bíblicas com desenhos que as crianças adoram.",
    "Colorir e atividades": "As crianças aprendem as histórias pintando e brincando.",
    "Jogos de mesa": "Jogo bíblico para brincar em família e aprender as histórias.",
    "Quebra-cabeças": "Montar juntos uma cena da Bíblia rende horas em família.",
    "Decoração": "Um cantinho de fé para enfeitar a casa.",
    "Cartas": "Diversão para a família e o grupo da igreja, testando o que sabem da Bíblia.",
    "Tabuleiro": "Jogo para reunir a família e aprender brincando.",
    "Abas": "Encontre cada livro da Bíblia em segundos.",
    "Marcação": "Marca o versículo sem manchar a página fina.",
    "Colares de cruz": "Um lembrete de fé para usar todo dia.",
    "Escapulários": "Sinal de devoção e proteção para usar no peito.",
    "Terços e medalhas": "Para rezar e levar a fé junto ao corpo.",
    "Pulseiras": "Delicada, com a cruz sempre à vista.",
    "Chaveiros e lembrancinhas": "Lembrancinha barata e cheia de significado.",
    "Caixinhas de promessas": "Uma promessa da Bíblia para tirar a cada dia.",
    "Presépios": "O nascimento de Jesus no centro da decoração de Natal.",
    "Enfeites de Natal": "A Sagrada Família na sua árvore de Natal.",
    "Cruzes e crucifixos": "A cruz em casa, lembrando do que Jesus fez.",
    "Quadros": "Um versículo na parede para toda a família ver.",
  };
  const selo = (p) => {
    const o = p.obs || "";
    if (/Nº 1|1º mais vendido|mais lido|exemplares/i.test(o)) return ["MAIS VENDIDO", ""];
    if (/Lançamento/i.test(o)) return ["NOVIDADE", "s-noite"];
    const nota = o.match(/[Nn]ota (\d,\d)/);
    if (nota && parseFloat(nota[1].replace(",", ".")) >= 4.8) return ["★ " + nota[1], ""];
    if (/barato|amigo secreto|Presente barato/i.test(o)) return ["LEMBRANCINHA", "s-vermelho"];
    if (/premium/i.test(o)) return ["PREMIUM", "s-noite"];
    if (/crianças|Crianças|anos/.test(p.pub) && p.aba === "Infantil") return ["PARA CRIANÇAS", ""];
    if (p.pri === 3) return ["ESCOLHA DA EQUIPE", ""];
    return null;
  };
  const detalhe = (p) => {
    const o = (p.obs || "").replace(/\(segundo a página\)/, "").trim();
    const base = POR_QUE[p.sub] || "";
    if (/avaliaç/.test(o) || /exemplares/.test(o)) return `${base} ${o.replace(/·/g, "·")}.`.replace("..", ".");
    if (o && !/^Nota|Kit|Barato|Lançamento/.test(o)) return `${base} ${o}.`.replace("..", ".");
    return base;
  };
  const pubTags = (p) => p.pub.split("/").map((s) => s.trim()).filter(Boolean).slice(0, 2);

  const btnAmazon = (p) => `<a class="btn btn-amarelo" href="${p.url}" target="_blank" rel="sponsored nofollow noopener" data-produto="${p.id}">Ver <span class="so-pc">preço </span>na Amazon <svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="#2a2d34" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`;
  const card = (p) => {
    const s = selo(p);
    return `<article class="card entra">
      <a class="cobre" href="${p.url}" target="_blank" rel="sponsored nofollow noopener" tabindex="-1" aria-hidden="true"></a>
      <div class="card-foto">${s ? `<span class="selo ${s[1]}">${s[0]}</span>` : ""}${p.trad !== "Todos" ? `<span class="trad">${p.trad}</span>` : ""}${foto(p)}</div>
      <div class="card-corpo">
        <span class="card-cat">${esc(p.sub)}</span>
        <h3 class="card-nome">${esc(p.nome)}</h3>
        <p class="card-pq">${esc(detalhe(p))}</p>
        <div class="card-pub">${pubTags(p).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        ${btnAmazon(p)}
      </div></article>`;
  };

  // ===== Atalhos =====
  const ABAS = ["Biblioteca", "Infantil", "Jogos bíblicos", "Estudo bíblico", "Fé no dia a dia", "Casa cristã"];
  const DESC = { "Biblioteca": "Bíblias e livros", "Infantil": "Para os pequenos", "Jogos bíblicos": "Cartas e tabuleiro", "Estudo bíblico": "Abas e marca-texto", "Fé no dia a dia": "Cruz, terço, colar", "Casa cristã": "Presépio e cruz" };
  $("#atalhos").innerHTML = ABAS.map((a, i) => `<a class="atalho entra" style="transition-delay:${i * 60}ms" href="#loja" data-aba-link="${a}"><span class="atalho-ic">${IC[a]}</span><b>${a}</b><small>${DESC[a]}</small></a>`).join("");

  // ===== Natal =====
  const LISTAS = window.LISTAS || [];
  const NATAL = LISTAS.filter((l) => l.natal);
  const perfis = $("#perfis"), natalLista = $("#natalLista");
  perfis.innerHTML = NATAL.map((n, i) => `<button class="perfil" role="tab" aria-selected="${i === 0}" data-i="${i}"><img src="img/${n.img}.png" alt="" loading="lazy">${n.nome}</button>`).join("");
  const mostraNatal = (i) => {
    perfis.querySelectorAll(".perfil").forEach((b) => b.setAttribute("aria-selected", String(+b.dataset.i === i)));
    natalLista.innerHTML = NATAL[i].ids.map((id) => porId[id]).filter(Boolean).map(card).join("");
    const nl = $("#natalLink"); if (nl) { nl.href = NATAL[i].slug + "/"; nl.textContent = `Ver a página só com presentes: ${NATAL[i].nome} →`; }
    observa(natalLista);
  };
  perfis.addEventListener("click", (e) => { const b = e.target.closest(".perfil"); if (b) { mostraNatal(+b.dataset.i); b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); } });

  const nls = $("#natalListas"); if (nls) nls.innerHTML = `<b>Listas prontas:</b>${LISTAS.map((l) => `<a href="${l.slug}/">${esc(l.nome)}</a>`).join("")}`;

  // ===== Loja =====
  const estado = { aba: "Todos", pub: "", trad: "" };
  const contaAba = (a) => (a === "Todos" ? P.length : P.filter((p) => p.aba === a).length);
  const abasEl = $("#abas");
  abasEl.innerHTML = ["Todos", ...ABAS].map((a) => `<button class="aba" role="tab" aria-selected="${a === "Todos"}" data-aba="${a}">${icTinta(IC[a])}${a === "Todos" ? "Tudo" : a}<span class="n">${contaAba(a)}</span></button>`).join("");
  const PUB = { crian: /crian|anos|bebê|3\+/i, jove: /jove|adolesc/i, mulher: /mulher|unissex|todos|ela/i, hom: /hom|unissex|todos/i, fam: /fam|todos/i, idos: /idos|todos|fam/i };
  const renderLoja = () => {
    const lista = P.filter((p) => (estado.aba === "Todos" || p.aba === estado.aba) && (!estado.trad || p.trad === estado.trad || p.trad === "Todos") && (!estado.pub || PUB[estado.pub].test(p.pub)))
      .sort((a, b) => (estado.aba === "Todos" ? b.pri - a.pri : 0));
    let html = "";
    if (estado.aba === "Todos") html = lista.map(card).join("");
    else {
      let sub = "";
      for (const p of lista) { if (p.sub !== sub) { sub = p.sub; html += `<h3 class="subtitulo">${esc(sub)}</h3>`; } html += card(p); }
    }
    $("#grade").innerHTML = html;
    $("#vazio").hidden = lista.length > 0;
    $("#contagem").textContent = `${lista.length} ${lista.length === 1 ? "produto" : "produtos"}`;
    observa($("#grade"));
  };
  const escolheAba = (a) => {
    estado.aba = a;
    abasEl.querySelectorAll(".aba").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.aba === a)));
    renderLoja();
  };
  abasEl.addEventListener("click", (e) => { const b = e.target.closest(".aba"); if (b) { escolheAba(b.dataset.aba); b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); } });
  $("#fPublico").addEventListener("change", (e) => { estado.pub = e.target.value; renderLoja(); });
  $("#fTrad").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; estado.trad = b.dataset.v; $("#fTrad").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); renderLoja(); });
  $("#limpar").addEventListener("click", () => { estado.pub = ""; estado.trad = ""; $("#fPublico").value = ""; $("#fTrad").querySelectorAll("button").forEach((x, i) => x.classList.toggle("on", i === 0)); escolheAba("Todos"); });
  document.addEventListener("click", (e) => { const a = e.target.closest("[data-aba-link]"); if (a) escolheAba(a.dataset.abaLink); });

  // ===== Do vídeo para a estante =====
  const VIDEOS = [
    { t: "E se Satanás FINGISSE ser Jesus?", v: "170 mil views", d: "O inimigo se disfarçando de anjo de luz. Entenda o que a Bíblia ensina sobre a batalha espiritual.", ids: ["B26", "B28", "B16"],
      ilus: { placa: "E SE ELE FINGISSE?", fig: ["falsoJesus"], ceu: "radial-gradient(ellipse at 50% 30%,#a3452f 0%,#4a1f3a 55%,#1b1030 100%)" } },
    { t: "E se você IMPEDISSE Judas?", d: "A traição mais famosa da história, contada de um jeito que você nunca viu. Leia a história completa em quadrinhos.", ids: ["B01", "B03", "B11"],
      ilus: { placa: "E SE VOCÊ IMPEDISSE?", fig: ["judas"], ceu: "radial-gradient(ellipse at 60% 35%,#f0b25a 0%,#7a4a5e 50%,#231f4d 100%)" } },
    { t: "Jesus disse que esse pecado NÃO tem perdão", d: "Qual é o pecado que não tem perdão? Livros para entender a graça e o coração de Jesus.", ids: ["B23", "B16", "B10"],
      ilus: { placa: "SEM PERDÃO?", fig: ["jesus"], ceu: "radial-gradient(ellipse at 50% 25%,#ffe2a0 0%,#b0786a 45%,#2b2a63 100%)" } },
    { t: "Um casal MENTIU na igreja e os dois caíram mortos", d: "A história de Ananias e Safira. Estude o livro de Atos com uma boa Bíblia de estudo.", ids: ["B17", "B10", "E02"], capa: "img/capa-ananias.jpg" },
    { t: "E se Jesus DESCESSE da cruz?", d: "Ele podia descer, mas ficou por amor. Leve esse lembrete com você.", ids: ["F20", "F21", "C08"], capa: "img/capa-desce-cruz.jpg" },
  ];
  const PLAY = `<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" fill="#2a2d34"/></svg>`;
  $("#videosLista").innerHTML = VIDEOS.map((v) => {
    const capa = v.capa
      ? `<img src="${v.capa}" alt="Capa do vídeo: ${esc(v.t)}" loading="lazy">`
      : `<div class="capa-ilus"><div class="ceu" style="background:${v.ilus.ceu}"></div><div class="raios"></div>${v.ilus.fig.map((f) => `<img class="fig" src="img/${f}.png" alt="" >`).join("")}<div class="chao"></div><span class="placa">${v.ilus.placa}</span></div>`;
    const minis = v.ids.map((id) => porId[id]).filter(Boolean).map((p) => `<a class="mini-item" href="${p.url}" target="_blank" rel="sponsored nofollow noopener"><div class="mini-foto">${foto(p)}</div><span class="mini-nome">${esc(p.nome)}</span><span class="mini-cta">Ver na Amazon →</span></a>`).join("");
    return `<article class="video entra">
      <a class="video-capa" href="${CANAL.youtube}" target="_blank" rel="noopener" aria-label="Assistir no YouTube: ${esc(v.t)}">${capa}<span class="play"><span>${PLAY}</span></span></a>
      <div class="video-txt">${v.v ? `<span class="etiqueta video-views">${v.v}</span>` : ""}<h3>${esc(v.t)}</h3><p>${esc(v.d)}</p><div class="mini">${minis}</div></div>
    </article>`;
  }).join("");

  // ===== Confiança: ícones da marca no lugar dos emojis =====
  const CONF = [
    `<svg viewBox="0 0 32 32"><g transform="translate(16 27) scale(.22)"><path d="${FLAME}" fill="#ffd54a" stroke="#2a2d34" stroke-width="7"/><path d="${FLAME_IN}" fill="#ff9b3d"/></g></svg>`,
    `<svg viewBox="0 0 32 32"><path ${st} d="M5 10l11-5 11 5v12l-11 5-11-5zM5 10l11 5 11-5M16 15v12"/></svg>`,
    `<svg viewBox="0 0 32 32"><path ${st} d="M16 27S5 20 5 12a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 8-11 15-11 15z"/></svg>`,
  ];
  document.querySelectorAll(".conf-ic").forEach((el, i) => (el.innerHTML = CONF[i] || ""));
  document.querySelectorAll(".btn, .flutuante").forEach((b) => (b.innerHTML = b.innerHTML.replace("🎁 ", `<svg viewBox="0 0 24 24" style="width:1.1em;height:1.1em"><path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-2-4-7-4-6 0M12 7c2-4 7-4 6 0" fill="none" stroke="#2a2d34" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg> `)));

  // ===== Links do canal no rodapé =====
  $("#totalProd") && ($("#totalProd").textContent = P.length);
  document.querySelectorAll("[data-link]").forEach((a) => (a.href = CANAL[a.dataset.link]));
  $("#ano").textContent = new Date().getFullYear();

  // ===== Poeira dourada da abertura =====
  const poeira = $("#poeira");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let h = "";
    for (let i = 0; i < 34; i++) {
      const s = (2 + Math.random() * 3.5).toFixed(1);
      h += `<i style="left:${(Math.random() * 100).toFixed(1)}%;--s:${s}px;--d:${(9 + Math.random() * 12).toFixed(1)}s;--a:${(-Math.random() * 20).toFixed(1)}s;--x:${(Math.random() * 120 - 60).toFixed(0)}px"></i>`;
    }
    poeira.innerHTML = h;
  }

  // ===== Entrada suave dos blocos =====
  const io = "IntersectionObserver" in window ? new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visivel"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
  function observa(raiz) {
    raiz.querySelectorAll(".entra:not(.visivel)").forEach((el, i) => {
      if (!el.style.transitionDelay) el.style.transitionDelay = `${Math.min(i, 8) * 55}ms`;
      io ? io.observe(el) : el.classList.add("visivel");
    });
  }

  // ===== Topo, menu e botão flutuante =====
  const topo = $("#topo"), flut = $("#flutuante"), natal = $("#natal");
  const aoRolar = () => {
    topo.classList.toggle("solido", scrollY > 30);
    const r = natal.getBoundingClientRect();
    flut.classList.toggle("mostra", scrollY > innerHeight * 0.9 && (r.bottom < 0 || r.top > innerHeight));
  };
  addEventListener("scroll", aoRolar, { passive: true }); aoRolar();
  const menu = $("#menu"), btnMenu = $("#btnMenu");
  btnMenu.addEventListener("click", () => { const ab = menu.classList.toggle("aberto"); btnMenu.setAttribute("aria-expanded", String(ab)); });
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("aberto"); btnMenu.setAttribute("aria-expanded", "false"); } });

  // ===== Página de uma lista só (ex.: /avos/) =====
  const FOCO = LISTAS.find((l) => l.slug === document.body.dataset.lista);
  if (FOCO) {
    const outras = LISTAS.filter((l) => l !== FOCO);
    const itens = FOCO.ids.map((id) => porId[id]).filter(Boolean);
    $(".hero").insertAdjacentHTML("beforebegin", `<section class="foco" id="foco">
      <div class="foco-fundo" aria-hidden="true"></div>
      <div class="wrap">
        <div class="foco-cab">
          <img class="foco-pers" src="img/${FOCO.img}.png" alt="">
          <div>
            <span class="etiqueta etiqueta-g">${FOCO.natal ? "PRESENTES DE NATAL" : "SELEÇÃO DO CANAL"}</span>
            <h1 class="titulo-cinzel">${esc(FOCO.titulo)}</h1>
            <p class="foco-sub">${esc(FOCO.sub)}</p>
            <p class="foco-aviso">${itens.length} produtos escolhidos pela equipe. Você compra direto na Amazon e vê lá o preço e a data de entrega para o seu CEP.</p>
          </div>
        </div>
        <div class="grade">${itens.map(card).join("")}</div>
        <div class="foco-outras"><b>Outras listas:</b>${outras.map((l) => `<a href="${l.slug}/">${esc(l.nome)}</a>`).join("")}<a href="./" class="foco-tudo">Ver a loja inteira →</a></div>
      </div></section>`);
    $(".hero").remove(); $("#foco").id = "inicio";
    document.title = `${FOCO.titulo} · Loja Animações da Bíblia`;
    // links internos (#natal, #loja) rolam na própria página
    document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const alvo = document.querySelector(a.getAttribute("href")); if (alvo) { e.preventDefault(); alvo.scrollIntoView({ behavior: "smooth" }); } });
    const ixN = NATAL.indexOf(FOCO);
    mostraNatal(ixN >= 0 ? ixN : 0);
  } else mostraNatal(0);
  renderLoja();
  observa(document);
})();
