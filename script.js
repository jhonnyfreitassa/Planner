// --- SCRIPT DE NAVEGAÇÃO E LÓGICA GERAL ---
function showSection(sectionId) {
  document
    .querySelectorAll(".content-section")
    .forEach((s) => s.classList.remove("active"));
  document
    .querySelectorAll(".tab-button")
    .forEach((b) => b.classList.remove("active"));
  const btn = document.querySelector(
    `.tab-button[onclick="showSection('${sectionId}')"]`,
  );
  if (btn) btn.classList.add("active");
  const section = document.getElementById(sectionId);
  if (section) section.classList.add("active");
}

// =============================================================
// CONFIGURAÇÃO DOS EXERCÍCIOS
// =============================================================
const EXERCICIOS_CONFIG = {
  // ── CORE (Reabilitação) ─────────────────
  "🌀 Stomach Vacuum": {
    type: "isolador",
    cargaTipo: "corpo",
    incremento: 0,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🪵 Prancha Isométrica (Frontal)": {
    type: "isolador",
    cargaTipo: "corpo",
    incremento: 0,
    seriesMax: 3,
    seriesMin: 3,
  },
  "🍫 Abdominal Supra na Polia ou Máquina": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦵 Elevação de Pernas no Banco ou Paralelas": {
    type: "isolador",
    cargaTipo: "corpo",
    incremento: 0,
    seriesMax: 4,
    seriesMin: 4,
  },

  // ── PUSH A (Força) ──────────────────────────
  "🪑 Supino Inclinado com Barra": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🪑 Supino Reto com Halteres": {
    type: "composto",
    cargaTipo: "halter",
    incremento: 2,
    seriesMax: 4,
    seriesMin: 4,
  },
  "⏬ Mergulho nas Paralelas": {
    type: "composto",
    cargaTipo: "corpo",
    incremento: 0,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦋 Crossover Polia Média": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🥥 Desenvolvimento Militar com Barra": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🥥 Elevação Lateral com Halteres": {
    type: "isolador",
    cargaTipo: "halter",
    incremento: 1,
    seriesMax: 4,
    seriesMin: 4,
  },
  "⏬ Tríceps na Polia com Barra (Reta ou V)": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "⏬ Tríceps Francês Sentado (Halter Pesado)": {
    type: "isolador",
    cargaTipo: "halter",
    incremento: 2,
    seriesMax: 3,
    seriesMin: 3,
  },

  // ── PULL A (Força) ──────────────────────────
  "⏫ Barra Fixa com Carga": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🚣 Remada Curvada com Barra": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🚣 Remada Baixa na Polia Pesada com Triângulo": {
    type: "composto",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🚣 Remada Unilateral (Serrote)": {
    type: "composto",
    cargaTipo: "halter",
    incremento: 2,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🤷 Encolhimento com Barra": {
    type: "isolador",
    cargaTipo: "livre",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦅 Crucifixo Invertido com Halteres no Banco Inclinado": {
    type: "isolador",
    cargaTipo: "halter",
    incremento: 1,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦾 Rosca Direta (Barra W ou Reta)": {
    type: "isolador",
    cargaTipo: "livre",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦾 Rosca na Polia Alta (Rosca Hércules)": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "✊ Flexão de Punho com Barra": {
    type: "isolador",
    cargaTipo: "livre",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },

  // ── PUSH B (Hipertrofia) ──────────────────────────
  "🪑 Supino Reto com Barra": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🪑 Supino Inclinado com Halteres": {
    type: "composto",
    cargaTipo: "halter",
    incremento: 2,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦋 Crossover Polia Baixa (Puxando de Baixo)": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦋 Voador Peck Deck": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🥥 Desenvolvimento com Halteres": {
    type: "composto",
    cargaTipo: "halter",
    incremento: 2,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🥥 Elevação Lateral na Polia (Unilateral)": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 1,
    seriesMax: 4,
    seriesMin: 4,
  },
  "⏬ Tríceps Francês na Polia": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "⏬ Tríceps Corda na Polia": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },

  // ── PULL B (Hipertrofia) ──────────────────────────
  "⏫ Puxada Alta Pegada Aberta": {
    type: "composto",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "⏫ Pulldown na Polia": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🚣 Remada Baixa na Polia": {
    type: "composto",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "⏫ Puxada Alta Pegada Supinada": {
    type: "composto",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🤷 Encolhimento com Halteres": {
    type: "isolador",
    cargaTipo: "halter",
    incremento: 2,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🎯 Face Pull na Polia Alta": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦾 Rosca Direta no Cabo (Bayesian Curl)": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦾 Rosca Unilateral no Cabo Baixo": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦾 Rosca Martelo com Corda na Polia": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 2.5,
    seriesMax: 4,
    seriesMin: 4,
  },

  // ── LEGS A (Quarta — Foco Força/Glúteo, máx 50 min) ──────────────────────────
  "🦵 Agachamento Livre": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🍑 Elevação Pélvica com Barra": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🛌 Stiff com Barra ou Halteres": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 5,
    seriesMax: 3,
    seriesMin: 3,
  },
  "🍑 Cadeira Abdutora": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 3,
    seriesMin: 3,
  },
  "🦶 Panturrilha em Pé ou no Leg Press": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },

  // ── LEGS B (Sábado — Hipertrofia/Glúteo, máx 50 min) ──────────────────────────
  // (Cadeira Abdutora, Cadeira ou Mesa Flexora e Leg Press 45° compartilham a configuração abaixo/acima)
  "🍑 Elevação Pélvica (Barra ou Máquina)": {
    type: "composto",
    cargaTipo: "livre",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦿 Leg Press 45°": {
    type: "composto",
    cargaTipo: "maquina",
    incremento: 10,
    seriesMax: 4,
    seriesMin: 4,
  },
  "🦶 Panturrilha Sentado (Máquina)": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 4,
    seriesMin: 4,
  },

  "🛌 Cadeira ou Mesa Flexora": {
    type: "isolador",
    cargaTipo: "maquina",
    incremento: 5,
    seriesMax: 3,
    seriesMin: 3,
  },

  // ── DOMINGO: OFF / bônus opcional (sem exercícios com séries) ──
};

// =============================================================
// PALETA DE CORES
// =============================================================
const COLORS = {
  cardio: "#f87171",
  expediente: "#38bdf8",
  academia: "#4ade80",
  estudos_independentes: "#60a5fa",
  fac_aoo: "#a78bfa",
  fac_soc: "#fb923c",
  fac_eletri: "#f472b6",
  fac_poo: "#34d399",
  fac_modelagem: "#facc15",
  fac_transportes: "#22d3ee",
  fac_sistemas_esp: "#818cf8",
  fac_arq_org: "#2dd4bf",
  fac_mec_solidos: "#a3e635",
  fac_ciencia_materiais: "#e879f9",
  reuniao_liga: "#f59e0b",
  reuniao_nite: "#ef4444",
  reuniao_liau: "#eab308",
  terreiro: "#e5e7eb",
  summer: "#f59e0b",
};

// =============================================================
// CICLO CONTÍNUO INSS (pré-edital) — 10 etapas de 1h30, sem dia fixo
// Estuda-se 7 dias por semana (14 blocos); a fila gira continuamente.
// Sem Direito consecutivo, peso dobrado em Português e Seguridade Social,
// sem Ética no pré-edital, revisão exclusiva por questões a cada 4 blocos.
// =============================================================
const CICLO_INSS_ETAPAS = [
  "Língua Portuguesa (Teoria + Questões Cebraspe)",
  "Direito Constitucional (Teoria + Questões Cebraspe)",
  "Informática (Teoria + Questões Cebraspe)",
  "Seguridade Social (Teoria + Questões Cebraspe)",
  "🔄 Revisão 1: Bateria de Questões (Port, Const, Info, Seguridade)",
  "Língua Portuguesa (Teoria + Questões Cebraspe)",
  "Direito Administrativo (Teoria + Questões Cebraspe)",
  "Raciocínio Lógico Matemático (Teoria + Questões Cebraspe)",
  "Seguridade Social (Teoria + Questões Cebraspe)",
  "🔄 Revisão 2: Bateria de Questões (Port, Adm, RLM, Seguridade)",
];

// Chave nova (não interfere nas demais): índice (0-9) da etapa atual
const INSS_CICLO_KEY = "inss_ciclo_index";

// =============================================================
// DOMContentLoaded
// =============================================================
document.addEventListener("DOMContentLoaded", function () {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  const dataFormatada = `${ano}-${mes}-${dia}`;

  // RESET DIÁRIO AUTOMÁTICO DOS TREINOS
  const lastVisit = localStorage.getItem("last_app_visit_date");
  if (lastVisit && lastVisit !== dataFormatada) {
    const savedProgress =
      JSON.parse(localStorage.getItem("workout_progress_v2026")) || {};
    for (const key in savedProgress) {
      savedProgress[key].done = false;
      if (savedProgress[key].series)
        savedProgress[key].series = savedProgress[key].series.map(() => false);
    }
    localStorage.setItem(
      "workout_progress_v2026",
      JSON.stringify(savedProgress),
    );
  }
  localStorage.setItem("last_app_visit_date", dataFormatada);

  // ===========================================================
  // AGENDA
  // ===========================================================
  if (document.getElementById("agenda")) {
    const agendaGrid = document.getElementById("agenda");
    const listaHoje = document.getElementById("lista-atividades-hoje");
    const tituloHoje = document.getElementById("titulo-dia-hoje");
    const toggleBtn = document.getElementById("toggle-agenda-view-btn");
    const gradeWrapper = document.getElementById("agenda-grade-wrapper");
    const containerHoje = document.getElementById("agenda-hoje-container");
    const wrapperPrincipal = document.getElementById("agenda-wrapper");

    let showGrid = false;
    if (toggleBtn) {
      toggleBtn.onclick = () => {
        showGrid = !showGrid;
        if (showGrid) {
          gradeWrapper.classList.remove("hidden-workout");
          containerHoje.classList.add("hidden-workout");
          wrapperPrincipal.classList.remove("agenda-layout-daily");
          wrapperPrincipal.classList.add("agenda-layout-full");
          toggleBtn.textContent = "Ver Apenas Hoje";
          if (window.innerWidth < 768) {
            setTimeout(
              () =>
                gradeWrapper.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                }),
              100,
            );
          }
        } else {
          gradeWrapper.classList.add("hidden-workout");
          containerHoje.classList.remove("hidden-workout");
          wrapperPrincipal.classList.remove("agenda-layout-full");
          wrapperPrincipal.classList.add("agenda-layout-daily");
          toggleBtn.textContent = "Ver Grade Semanal Completa";
        }
      };
    }

    let diaSemana = new Date().getDay();
    if (diaSemana === 0) diaSemana = 7;
    const diasNomes = [
      "",
      "Segunda-feira",
      "Terça-feira",
      "Quarta-feira",
      "Quinta-feira",
      "Sexta-feira",
      "Sábado",
      "Domingo",
    ];
    if (tituloHoje)
      tituloHoje.textContent = `Agenda de: ${diasNomes[diaSemana]}`;
    if (listaHoje) listaHoje.innerHTML = "";

    const HORA_INICIO = 7;
    const HORA_FIM = 24;
    const ALTURA_HORA = 80;

    function gerarGrade() {
      agendaGrid.innerHTML = "";
      const t = document.createElement("div");
      t.className = "grid-item";
      t.style.borderLeft = "none";
      t.style.borderBottom = "1px solid #333";
      agendaGrid.appendChild(t);

      ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].forEach((e) => {
        const o = document.createElement("div");
        o.className = "grid-item header-dia";
        o.textContent = e;
        agendaGrid.appendChild(o);
      });

      for (let o = HORA_INICIO; o <= HORA_FIM; o++) {
        const e = document.createElement("div");
        e.className = "grid-item celula-hora";
        e.textContent =
          o === 24 ? "00:00" : `${o.toString().padStart(2, "0")}:00`;
        e.style.gridRow = `${o - HORA_INICIO + 2}`;
        if (o === HORA_FIM) {
          e.style.height = "30px";
          e.style.alignSelf = "start";
          e.style.borderBottom = "none";
          e.style.lineHeight = "15px";
        }
        agendaGrid.appendChild(e);
      }

      for (let e = 0; e < 7; e++) {
        const o = document.createElement("div");
        o.className = "coluna-dia";
        o.dataset.diaIndex = e + 1;
        o.style.gridColumn = `${e + 2}`;
        o.style.gridRow = "2 / 20";
        agendaGrid.appendChild(o);
      }
    }

    let atividadesHoje = [];

    function adicionarAtividade(
      nome,
      diaIndex,
      horaInicio,
      horaFim,
      cor,
      local,
    ) {
      let [hIni, mIni] = horaInicio.split(":").map(Number);
      let [hFim, mFim] = horaFim.split(":").map(Number);
      let topo = hIni + mIni / 60;
      let fimDecimal = hFim + mFim / 60;
      if (hFim === 0 && mFim === 0) fimDecimal = 24;
      if (fimDecimal < topo) fimDecimal = 24;
      let duracao = fimDecimal - topo;

      function renderBloco(topPos, durationTime) {
        const bloco = document.createElement("div");
        bloco.className = "atividade-bloco";
        bloco.style.top = `${(topPos - HORA_INICIO) * ALTURA_HORA}px`;
        bloco.style.height = `${durationTime * ALTURA_HORA}px`;
        bloco.style.backgroundColor = cor;
        bloco.style.zIndex = durationTime < 1 ? "15" : "10";
        const localHtml = local
          ? `<span style="display:block; font-size:0.8em; font-weight:600; opacity:0.95; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">📍 ${local}</span>`
          : "";
        // Blocos a partir de 45 min: título pode quebrar em até 2 linhas; abaixo disso, uma linha compacta
        if (durationTime < 1) bloco.style.padding = "2px 4px";
        const tituloStyle =
          durationTime >= 0.75
            ? `display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:${durationTime >= 1.5 ? 3 : 2}; white-space:normal; overflow:hidden; line-height:1.2;`
            : "display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;";
        bloco.innerHTML = `<strong style="${tituloStyle}">${nome}</strong>${localHtml}<span style="font-size:0.9em; opacity:0.9;">${horaInicio}-${horaFim}</span>`;

        const coluna = agendaGrid.querySelector(
          `.coluna-dia[data-dia-index='${diaIndex}']`,
        );
        if (coluna) coluna.appendChild(bloco);
      }

      if (topo >= HORA_INICIO && topo < HORA_FIM) renderBloco(topo, duracao);

      if (diaIndex === diaSemana)
        atividadesHoje.push({
          nome: local ? `${nome} — 📍 ${local}` : nome,
          horaInicio,
          horaFim,
          cor,
          taskId: `task_${diaIndex}_${nome.replace(/\s/g, "")}_${horaInicio.replace(":", "")}`,
        });
    }

    gerarGrade();
    carregarRotinaSemestre();

    function carregarRotinaSemestre() {
      // Segunda a Sexta — rotina fixa
      const diasUteis = [1, 2, 3, 4, 5];
      diasUteis.forEach((d) => {
        // SENAI: saída às 14h quando possível; caminhada leve de 10–15 min pós-almoço
        adicionarAtividade("💼 SENAI CIMATEC", d, "09:00", "15:00", COLORS.expediente);
        // Janela flexível 16:00–18:30; 18:30–19:30 livre para pós-treino, banho e descanso
        adicionarAtividade("🏋️ Academia", d, "16:30", "18:30", COLORS.academia);
        adicionarAtividade("📚 Estudo INSS — Bloco 1", d, "19:30", "21:00", COLORS.estudos_independentes);
        // 21:00–21:30 intervalo de 30 min + ceia leve
        adicionarAtividade("📚 Estudo INSS — Bloco 2", d, "21:30", "23:00", COLORS.estudos_independentes);
      });

      // Sábado
      adicionarAtividade("🏋️ Academia", 6, "15:00", "17:00", COLORS.academia);
      adicionarAtividade("📚 Estudo INSS — Bloco 1", 6, "19:30", "21:00", COLORS.estudos_independentes);
      adicionarAtividade("📚 Estudo INSS — Bloco 2", 6, "21:30", "23:00", COLORS.estudos_independentes);

      // Domingo
      adicionarAtividade("📚 Estudo INSS — Bloco 1", 7, "14:00", "15:30", COLORS.estudos_independentes);
      // 15:30–16:00 intervalo de 30 min
      adicionarAtividade("📚 Estudo INSS — Bloco 2", 7, "16:00", "17:30", COLORS.estudos_independentes);
    }

    atividadesHoje.sort(
      (a, b) =>
        parseInt(a.horaInicio.replace(":", "")) -
        parseInt(b.horaInicio.replace(":", "")),
    );
    atividadesHoje.forEach((atividade) => {
      const idUnico = `list_today_${atividade.taskId}`;
      if (document.getElementById(idUnico)) return;
      const card = document.createElement("div");
      card.id = idUnico;
      card.className = "today-activity-card";
      card.style.borderLeftColor = atividade.cor;
      if (localStorage.getItem(atividade.taskId) === "done")
        card.classList.add("completed");
      card.onclick = function () {
        this.classList.toggle("completed");
        localStorage.setItem(
          atividade.taskId,
          this.classList.contains("completed") ? "done" : "",
        );
      };
      card.innerHTML = `<div class="today-activity-info"><h4>${atividade.nome}</h4><div class="today-activity-time">🕒 ${atividade.horaInicio} - ${atividade.horaFim}</div></div><div style="font-size: 1.5em; opacity: 0.5;">✅</div>`;
      listaHoje.appendChild(card);
    });
    if (listaHoje.children.length === 0)
      listaHoje.innerHTML =
        '<p style="text-align: center; padding: 20px; color: #666;">Dia Livre!</p>';

    // ---------------------------------------------------------
    // CICLO INSS — rastreador da etapa atual (card #inss-ciclo-box no index.html)
    // Persiste só o índice em localStorage (chave: inss_ciclo_index)
    // ---------------------------------------------------------
    (function montarCicloINSS() {
      const elEtapa = document.getElementById("inss-ciclo-etapa");
      const btnAvancar = document.getElementById("inss-ciclo-avancar");
      const btnVoltar = document.getElementById("inss-ciclo-voltar");
      if (!elEtapa || !btnAvancar || !btnVoltar) return;

      const total = CICLO_INSS_ETAPAS.length;
      let indice = 0;
      try {
        const n = parseInt(localStorage.getItem(INSS_CICLO_KEY), 10);
        if (Number.isInteger(n) && n >= 0 && n < total) indice = n;
      } catch (e) {}

      function render() {
        elEtapa.textContent = `${indice + 1}/${total} — ${CICLO_INSS_ETAPAS[indice]}`;
        elEtapa.classList.toggle("inss-etapa-revisao", /Revisão/.test(CICLO_INSS_ETAPAS[indice]));
      }

      function mover(delta) {
        indice = (indice + delta + total) % total;
        try {
          localStorage.setItem(INSS_CICLO_KEY, String(indice));
        } catch (e) {}
        render();
      }

      btnAvancar.onclick = () => mover(1);
      btnVoltar.onclick = () => mover(-1);
      render();
    })();
  }

  // ===========================================================
  // TREINO — PROGRESSÃO + CHECKBOX + HISTÓRICO
  // ===========================================================
  if (document.getElementById("treino-section")) {
    const exerciseItems = document.querySelectorAll(".exercise-item");
    const toggleBtn = document.getElementById("toggle-all-workouts-btn");
    const specificWorkoutBlocks = document.querySelectorAll(
      ".workout-day[data-day-index]",
    );

    function getCleanExerciseName(item) {
      const label = item.querySelector("label");
      if (!label) return "";
      return label.innerHTML
        .split("<br>")[0]
        .replace(/<[^>]*>/g, "")
        .trim();
    }

    function processarProgressao(nomeLimpo, seriesFeitas, seriesTotais) {
      const config = EXERCICIOS_CONFIG[nomeLimpo];
      if (!config) return;
      let progresso =
        JSON.parse(localStorage.getItem("frog_progresso_cargas")) || {};
      if (!progresso[nomeLimpo])
        progresso[nomeLimpo] = { carga: 0, series: seriesTotais, falhas: 0 };
      let dados = progresso[nomeLimpo];

      if (config.type === "composto") {
        if (seriesFeitas >= seriesTotais) {
          dados.carga = (dados.carga || 0) + config.incremento;
          dados.falhas = 0;
        } else {
          dados.falhas++;
          if (dados.falhas >= 2) {
            let novaCarga = dados.carga * 0.9;
            dados.carga =
              config.cargaTipo === "halter"
                ? Math.floor(novaCarga / config.incremento) * config.incremento
                : Math.round(novaCarga);
            dados.falhas = 0;
          }
        }
      } else if (config.type === "isolador") {
        if (seriesFeitas >= seriesTotais) {
          if (dados.series < config.seriesMax) dados.series++;
          else {
            dados.carga = (dados.carga || 0) + config.incremento;
            dados.series = config.seriesMin;
          }
        }
      }
      progresso[nomeLimpo] = dados;
      localStorage.setItem("frog_progresso_cargas", JSON.stringify(progresso));
    }

    let showAll = false;
    function updateVisibility() {
      const today = new Date().getDay() || 7;
      specificWorkoutBlocks.forEach((b) => {
        const idx = parseInt(b.dataset.dayIndex);
        if (showAll || idx === today) b.classList.remove("hidden-workout");
        else b.classList.add("hidden-workout");
      });
    }

    if (toggleBtn) {
      toggleBtn.onclick = () => {
        showAll = !showAll;
        toggleBtn.textContent = showAll
          ? "Ver Treino do Dia"
          : "Ver Todos os Treinos";
        updateVisibility();
      };
    }

    function saveWorkout(triggered, item) {
      const data = {};
      exerciseItems.forEach((i) => {
        const id = i.dataset.exerciseId;
        const cb = i.querySelector(".exercise-checkbox");
        if (id && cb) {
          if (cb.checked) i.classList.add("completed");
          else i.classList.remove("completed");
          const wi = i.querySelector(".weight-input");
          const weightToSave =
            wi?.dataset.userTyped === "true"
              ? (wi.value ?? "")
              : (saved[id]?.weight ?? "");
          data[id] = {
            done: cb.checked,
            weight: weightToSave,
            series: Array.from(i.querySelectorAll(".series-dot")).map((d) =>
              d.classList.contains("completed"),
            ),
          };
        }
      });
      localStorage.setItem("workout_progress_v2026", JSON.stringify(data));
      if (triggered && item) {
        const cb = item.querySelector(".exercise-checkbox");
        if (cb.checked) {
          const nomeLimpo = getCleanExerciseName(item);
          const dots = item.querySelectorAll(".series-dot");
          const done = Array.from(dots).filter((d) =>
            d.classList.contains("completed"),
          ).length;
          const total = dots.length;
          if (total > 0) processarProgressao(nomeLimpo, done, total);
        }
      }
    }

    const saved =
      JSON.parse(localStorage.getItem("workout_progress_v2026")) || {};
    const progressoCargas =
      JSON.parse(localStorage.getItem("frog_progresso_cargas")) || {};

    exerciseItems.forEach((item) => {
      const id = item.dataset.exerciseId;
      const labelText = getCleanExerciseName(item);
      const htmlMatch = item
        .querySelector("small")
        ?.textContent.match(/(\d+)\s*séries/i);
      const htmlSeries = htmlMatch ? parseInt(htmlMatch[1]) : 3;
      let seriesCount = htmlSeries;
      const cfg = EXERCICIOS_CONFIG[labelText];
      if (
        cfg &&
        cfg.seriesMin !== cfg.seriesMax &&
        progressoCargas[labelText]?.series
      ) {
        seriesCount = progressoCargas[labelText].series;
      }

      const smallTag = item.querySelector("small");
      if (smallTag) {
        smallTag.innerHTML = smallTag.innerHTML.replace(
          /\d+\s*séries/i,
          seriesCount + " séries",
        );
      }

      const counter = item.querySelector(".series-counter");
      if (counter && seriesCount > 0) {
        counter.innerHTML = "";
        for (let i = 0; i < seriesCount; i++) {
          const dot = document.createElement("div");
          dot.className = "series-dot";
          if (saved[id]?.series?.[i]) dot.classList.add("completed");
          dot.onclick = () => {
            dot.classList.toggle("completed");
            saveWorkout(false, null);
          };
          counter.appendChild(dot);
        }
      }
      const cb = item.querySelector(".exercise-checkbox");
      if (cb && saved[id]) {
        cb.checked = saved[id].done;
        if (saved[id].done) item.classList.add("completed");
      }
      const wi = item.querySelector(".weight-input");
      if (wi) {
        if (saved[id]?.weight !== undefined && saved[id].weight !== "") {
          wi.value = saved[id].weight;
          wi.dataset.userTyped = "true";
        } else if (progressoCargas[labelText]?.carga > 0) {
          wi.value = progressoCargas[labelText].carga;
          wi.dataset.userTyped = "false";
        }
      }
      cb?.addEventListener("change", () => saveWorkout(true, item));
      wi?.addEventListener("input", () => {
        if (wi) wi.dataset.userTyped = "true";
        saveWorkout(false, null);
      });
    });

    updateVisibility();

    document.querySelectorAll(".reset-button").forEach((btn) => {
      btn.onclick = function () {
        const c = this.closest(".workout-day");
        c.querySelectorAll(".exercise-checkbox").forEach(
          (x) => (x.checked = false),
        );
        c.querySelectorAll(".exercise-item").forEach((x) =>
          x.classList.remove("completed"),
        );
        c.querySelectorAll(".series-dot").forEach((x) =>
          x.classList.remove("completed"),
        );
        saveWorkout(false, null);
      };
    });

    document.querySelectorAll(".finish-workout-btn").forEach((btn) => {
      btn.onclick = function () {
        const p = this.closest(".workout-day");
        const h = p.querySelector(".workout-hint");
        const d = p.getAttribute("data-day-name");
        localStorage.setItem(
          `last_workout_${d}`,
          new Date().toLocaleDateString(),
        );
        p.querySelectorAll(".exercise-checkbox").forEach(
          (x) => (x.checked = false),
        );
        p.querySelectorAll(".exercise-item").forEach((x) =>
          x.classList.remove("completed"),
        );
        p.querySelectorAll(".series-dot").forEach((x) =>
          x.classList.remove("completed"),
        );
        saveWorkout(false, null);
        if (h) {
          h.textContent = `Treino de ${d} registrado!`;
          h.style.color = "#4caf50";
          setTimeout(() => (h.textContent = ""), 3000);
        }
      };
    });
  }

  // ===========================================================
  // DIETA — SUPLEMENTAÇÃO (PERSISTÊNCIA SIMPLES)
  // ===========================================================
  const boxSuplementos = document.getElementById("box-suplementos");
  if (boxSuplementos) {
    boxSuplementos.value = localStorage.getItem("box_suplementos") || "";
    boxSuplementos.addEventListener("input", () => {
      localStorage.setItem("box_suplementos", boxSuplementos.value);
    });
  }
});
