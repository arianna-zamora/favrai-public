/* FAVR AI — public website behaviour. No tracking, no external requests. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) document.documentElement.classList.add("rm");
  var yr = $("#yr"); if (yr) yr.textContent = String(new Date().getFullYear());

  /* ---------- Navigation ---------- */
  var nav = $("#primary-nav"), menu = $(".menu-btn");
  if (menu) menu.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("#primary-nav a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); if (menu) menu.setAttribute("aria-expanded", "false"); });
  });
  var sectionIds = ["vision", "framework", "experience", "accessibility", "future-of-work", "research", "founder"];
  function setActive(id) {
    $$("#primary-nav a").forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      if (on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - 40;
    });
  }
  function currentSection() {
    var cur = sectionIds[0];
    sectionIds.forEach(function (id) { var el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 120) cur = id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = "founder";
    return cur;
  }
  window.addEventListener("hashchange", function () { setActive(currentSection()); });
  window.addEventListener("load", function () { setActive(currentSection()); });
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { setActive(currentSection()); ticking = false; });
  }, { passive: true });
  setActive(currentSection());

  /* Prefill interest from CTA buttons (e.g. Request Access) */
  var INTEREST_MAP = { portal: "interest_portal", github: "interest_github", research: "interest_research", demo: "interest_demo" };
  $$("[data-interest]").forEach(function (a) {
    a.addEventListener("click", function () {
      var box = document.querySelector('input[name="' + INTEREST_MAP[a.getAttribute("data-interest")] + '"]');
      if (box) { box.checked = true; box.dispatchEvent(new Event("change")); }
    });
  });

  /* ---------- Model 1: FAVR framework ---------- */
  var FAVR = {
    F: { name: "Foundation", tag: "Know it.", q: "What do I need to know, understand, or be able to do to accomplish this objective?",
      body: ["Foundation establishes and develops the knowledge, reasoning, judgment, and skills required for a task.", "AI can assist with initial knowledge acquisition, tutoring, explanation, practice, and accessibility.", "The presence of AI during learning does not inherently undermine Foundation.", "The intended outcome is the development of human capability."] },
    A: { name: "Augmentation", tag: "Enhance it.", q: "Where can AI help me, and what parts of the thinking should remain my own?",
      body: ["Augmentation involves intentionally determining whether, where, why, and to what extent AI should contribute.", "AI can extend human capability, support exploration, improve expression, and assist with complex tasks.", "The appropriate role of AI depends on the objective and the capabilities the human needs to develop or retain.", "Using limited AI or choosing not to use AI are equally valid decisions when justified by the objective."] },
    V: { name: "Verification", tag: "Check it.", q: "Can I determine whether this information, reasoning, or output is accurate and appropriate?",
      body: ["Verification requires more than accepting an answer because it sounds convincing.", "Where the individual lacks the necessary domain knowledge, verification may require additional learning, authoritative resources, or qualified human expertise."], three: true },
    R: { name: "Responsibility", tag: "Own it.", q: "Can I explain, defend, and take responsibility for this work?",
      list: ["Accountable decisions", "Transparent human and AI contributions", "Authorship", "Independent explanation", "Demonstrated understanding", "Retention", "Transfer of knowledge and skills", "Recognizing when additional expertise is required"],
      body: ["Responsibility also applies to the people and organizations designing AI-enabled environments."] }
  };
  function showFavr(p) {
    var d = FAVR[p], h = '<h4><span class="letter ' + p + '">' + p + "</span>" + d.name + ' — <span class="grad-text">' + d.tag + "</span></h4>";
    h += '<p class="kicker" style="margin-top:14px">Governing question</p><p class="q">' + d.q + "</p>";
    if (d.three) h += "<p>Verification involves three dimensions:</p><div class=\"verify3\"><div><b>Source</b>Are the sources credible, relevant, accurate, and appropriate?</div><div><b>Context</b>Has AI interpreted the information, circumstances, assumptions, and constraints correctly?</div><div><b>Output</b>Does the final result accurately and appropriately serve the intended objective?</div></div>";
    if (d.list) h += "<p>Responsibility involves:</p><ul>" + d.list.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
    h += d.body.map(function (x) { return "<p>" + x + "</p>"; }).join("");
    $("#favr-detail").innerHTML = '<div class="fade-in">' + h + "</div>";
    $$(".favr-svg .node").forEach(function (n) { n.setAttribute("aria-pressed", n.getAttribute("data-p") === p ? "true" : "false"); });
  }
  $$(".favr-svg .node").forEach(function (n) {
    n.addEventListener("click", function () { showFavr(n.getAttribute("data-p")); });
    n.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showFavr(n.getAttribute("data-p")); } });
  });
  var LOOPS = {
    vf: "Verification can reveal gaps in Foundation. If you can't tell whether an output is accurate, the next step may be to learn more, consult an authoritative source, or ask a qualified expert.",
    ra: "Responsibility can inform future decisions about Augmentation. Explaining and defending your work shows where AI helped and where it should play a smaller or different role next time."
  };
  $$("[data-loop]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-loop"), on = b.getAttribute("aria-pressed") !== "true";
      $$("[data-loop]").forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
      $$(".favr-svg .loop").forEach(function (l) { l.classList.remove("on"); });
      if (on) { b.setAttribute("aria-pressed", "true"); $("#loop-" + k).classList.add("on"); $("#loop-text").textContent = LOOPS[k]; }
      else $("#loop-text").textContent = "Choose a loop to see how one principle can send you back to another.";
    });
  });
  function resetFavr() {
    showFavr("F");
    $$("[data-loop]").forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
    $$(".favr-svg .loop").forEach(function (l) { l.classList.remove("on"); });
    $("#loop-text").textContent = "Choose a loop to see how one principle can send you back to another.";
  }
  resetFavr();

  /* ---------- Model 2: Context switching ---------- */
  var CTX = {
    student: { o: "Write and defend an evidence-based argument.", F: "Understand the topic and develop a position.", A: "Ask AI to challenge reasoning or suggest alternative perspectives.", V: "Check evidence, claims, and counterarguments.", R: "Independently explain and defend the argument." },
    teacher: { o: "Design a lesson that develops independent reasoning.", F: "Identify the objective and required background knowledge.", A: "Use AI to assist with differentiated practice or instructional resources.", V: "Check content accuracy, accessibility, and instructional alignment.", R: "Approve the lesson and evaluate evidence of student learning." },
    employee: { o: "Prepare an accurate business recommendation.", F: "Understand the business question and relevant data.", A: "Use AI to explore patterns and alternatives.", V: "Check calculations, assumptions, context, and conclusions.", R: "Explain and defend the recommendation." },
    researcher: { o: "Develop a defensible research proposal.", F: "Understand the research problem and existing literature.", A: "Use AI to organize information and explore methodological options.", V: "Verify sources, methodology, interpretations, and limitations.", R: "Account for research decisions and conclusions." }
  };
  function showCtx(k) {
    var c = CTX[k], names = { F: "Foundation", A: "Augmentation", V: "Verification", R: "Responsibility" };
    var h = '<div class="fade-in"><p class="kicker">Objective</p><p class="ctx-obj">' + c.o + "</p>";
    ["F", "A", "V", "R"].forEach(function (p) { h += '<div class="ctx-row" style="margin-top:8px"><b><span class="letter ' + p + '">' + p + "</span>" + names[p] + "</b><span>" + c[p] + "</span></div>"; });
    $("#ctx-out").innerHTML = h + "</div>";
    $$("#ctx-tabs button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-ctx") === k ? "true" : "false"); });
  }
  $$("#ctx-tabs button").forEach(function (b) { b.addEventListener("click", function () { showCtx(b.getAttribute("data-ctx")); }); });
  showCtx("student");

  /* ---------- Model 3: VOICE ---------- */
  var VOICE = [
    { L: "V", n: "Viewpoint", d: "The central belief, argument, or conclusion.", own: "Owned by the human.", h: 100 },
    { L: "O", n: "Observations", d: "Experiences, examples, patterns, and information the human has witnessed or gathered.", own: "Owned by the human.", h: 100 },
    { L: "I", n: "Interpretation", d: "What those observations mean and how they connect.", own: "Primarily human-directed. AI may help clarify the logic.", h: 80 },
    { L: "C", n: "Construction", d: "Organization, transitions, sequencing, and rhetorical structure.", own: "May be collaborative.", h: 50 },
    { L: "E", n: "Expression", d: "Word choice, sentence rhythm, concision, and audience calibration.", own: "May be collaborative, with the human's voice controlling the result.", h: 50 }
  ];
  var vr = $("#voice-rows");
  VOICE.forEach(function (v, i) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "voice-row"; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "vm-" + i);
    btn.innerHTML = '<span class="L" aria-hidden="true">' + v.L + '</span><span><span class="nm">' + v.n + '</span><span class="def">' + v.d + '</span></span><span class="own">' + v.own + '<span class="track" aria-hidden="true"><span class="h" style="width:' + v.h + '%"></span><span class="c" style="width:' + (100 - v.h) + '%"></span></span></span>';
    var more = document.createElement("div");
    more.id = "vm-" + i; more.className = "voice-more"; more.hidden = true;
    more.textContent = {
      V: "If AI changes your conclusion, the piece no longer says what you think. Check that the main claim is still yours.",
      O: "Only you can supply what you saw, experienced or gathered. AI cannot add observations on your behalf without inventing them.",
      I: "You decide what your observations mean. AI can point out a gap in the logic, but the connection you draw should be one you can explain.",
      C: "AI can suggest an order or a transition. You decide whether the structure still serves your argument.",
      E: "AI can tighten a sentence. You decide whether it still sounds like you and says what you meant."
    }[v.L];
    btn.addEventListener("click", function () { var o = btn.getAttribute("aria-expanded") === "true"; btn.setAttribute("aria-expanded", o ? "false" : "true"); more.hidden = o; });
    vr.appendChild(btn); vr.appendChild(more);
  });

  /* ---------- Model 8: Demonstration library ---------- */
  var demos = window.FAVR_PUBLIC_DEMOS || [];
  var names = { F: "Foundation", A: "Augmentation", V: "Verification", R: "Responsibility" };
  var dl = $("#demo-list");
  demos.forEach(function (d) {
    var art = document.createElement("article");
    art.className = "card demo"; art.id = "demo-" + d.id; art.setAttribute("aria-labelledby", "dt-" + d.id);
    var favr = ["F", "A", "V", "R"].map(function (p) { return "<dt><span class=\"pill " + p + "\">" + p + "</span> " + names[p] + "</dt><dd>" + esc(d.favr[p]) + "</dd>"; }).join("");
    art.innerHTML =
      '<div><p class="kicker">' + esc(d.category) + '</p><h3 id="dt-' + d.id + '">' + esc(d.title) + "</h3>" +
      d.description.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '<div class="meta"><div><b>' + esc(d.objectiveLabel) + "</b>" + esc(d.objective) + "</div>" +
      "<div><b>Audience</b>" + esc(d.audience) + "</div>" +
      '<div><b>Key concepts</b><div class="chips">' + d.concepts.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div></div>" +
      '<div><b>FAVR principles</b><span class="pill F">F</span><span class="pill A">A</span><span class="pill V">V</span><span class="pill R">R</span></div>' +
      "<div><b>Languages</b>" + esc(d.languages.join(" · ")) + "</div>" +
      '<div><b>Verified accessibility features</b><div class="chips">' + d.accessibility.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div></div></div>" +
      '<details class="how-favr"><summary>How FAVR Is Applied</summary><dl>' + favr + "</dl>" + (d.favrNote ? '<p class="small muted">' + esc(d.favrNote) + "</p>" : "") +
      '<p class="kicker" style="margin-top:12px">Safeguards in the lesson</p><ul class="small">' + d.safeguards.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></details>" +
      '<details class="how-favr"><summary>Transferability</summary><p class="small">' + esc(d.transferability) + "</p></details>" +
      (d.rights ? '<p class="small muted" style="margin-top:12px">' + esc(d.rights) + "</p>" : "") +
      '<p class="small muted">' + esc(d.dependencies) + "</p></div>" +
      '<div><div class="frame-wrap" id="fw-' + d.id + '"><div class="placeholder"><p style="margin:0">Interactive preview</p><button type="button" class="btn small" data-load="' + d.id + '">Load preview</button></div></div>' +
      '<div class="demo-actions"><a class="btn" href="' + d.path + '" target="_blank" rel="noopener">Launch Interactive Demo</a><button type="button" class="btn ghost" data-fs="' + d.id + '">Full screen preview</button></div>' +
      '<p class="small muted" style="margin-top:8px">The preview is isolated and does not save. Launch the full experience to save progress in this browser.</p></div>';
    dl.appendChild(art);
  });
  function loadPreview(id) {
    var d = demos.filter(function (x) { return x.id === id; })[0], fw = $("#fw-" + id);
    if (!d || fw.querySelector("iframe")) return fw.querySelector("iframe");
    var f = document.createElement("iframe");
    f.title = d.title + " (interactive preview)";
    f.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox");
    f.setAttribute("loading", "lazy");
    f.src = d.path;
    fw.innerHTML = ""; fw.appendChild(f);
    return f;
  }
  dl.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    if (t.hasAttribute("data-load")) loadPreview(t.getAttribute("data-load"));
    if (t.hasAttribute("data-fs")) {
      var id = t.getAttribute("data-fs"); loadPreview(id);
      var fw = $("#fw-" + id);
      if (fw.requestFullscreen) fw.requestFullscreen().catch(function () { window.open(demos.filter(function (x) { return x.id === id; })[0].path, "_blank", "noopener"); });
      else window.open(demos.filter(function (x) { return x.id === id; })[0].path, "_blank", "noopener");
    }
  });
  var clearBtn = $("#clear-demo-work");
  if (clearBtn) clearBtn.addEventListener("click", function () {
    var st = window.FAVR_PUBLIC_DEMO_STORAGE || { exact: [], prefixes: [] }, n = 0;
    if (!window.confirm("Erase all demonstration work saved in this browser on this device? Download anything you want to keep first.")) return;
    try {
      var keys = []; for (var i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i));
      keys.forEach(function (k) {
        if (st.exact.indexOf(k) > -1 || st.prefixes.some(function (p) { return k.indexOf(p) === 0; })) { localStorage.removeItem(k); n++; }
      });
      $("#clear-status").textContent = n ? "Cleared saved work from " + n + " demonstration" + (n > 1 ? "s" : "") + "." : "No saved demonstration work was found in this browser.";
    } catch (err) { $("#clear-status").textContent = "This browser blocked access to saved data, so nothing was cleared."; }
  });

  /* Accessibility inventory table */
  var INV = [
    ["Full page in English, Español, Português (Brasil)", 0, 1, 1],
    ["English beside Spanish or Portuguese", 1, 1, 1],
    ["Read-aloud / text to speech", 1, 1, 1],
    ["Vocabulary support", 1, 1, 1],
    ["Sentence starters / stems", 1, 1, 1],
    ["Directions one step at a time", 0, 1, 1],
    ["One task at a time", 0, 1, 1],
    ["Planning organizers", 0, 1, 1],
    ["Bigger writing boxes", 0, 1, 1],
    ["Emphasis on major points", 1, 0, 0],
    ["Spelling assistance", 1, 0, 0],
    ["Adjustable text size", 1, 1, 1],
    ["More line spacing", 1, 1, 1],
    ["High contrast", 1, 1, 1],
    ["Reduced distraction", 1, 1, 1],
    ["Color overlays", 1, 0, 0],
    ["Pacing: on my own or with my class", 1, 0, 0],
    ["Autosave in this browser", 1, 1, 1],
    ["Export work (PDF, document, text or backup)", 1, 1, 1]
  ];
  var tb = $("#acc-inventory tbody");
  if (tb) tb.innerHTML = INV.map(function (r) {
    return '<tr><th scope="row">' + r[0] + "</th>" + [1, 2, 3].map(function (i) { return r[i] ? '<td class="y">✓<span class="sr-only"> Yes</span></td>' : '<td class="n">—<span class="sr-only"> No</span></td>'; }).join("") + "</tr>";
  }).join("");

  /* ---------- Model 4: Accessibility settings ---------- */
  var ACC = {
    en: { title: "The town budget", p: ["A town council has $10,000 left in its yearly budget. Some council members want to buy new lights for a park. Others want to repair the roof of the public library.", "Before the council votes, it holds a public meeting. Residents can speak for three minutes each and explain which project they support and why."],
      task: "Task: Decide which project you would fund. Give one reason based on the passage.",
      steps: ["Read the first paragraph. Name the two projects.", "Read the second paragraph. What can residents do before the vote?", "Choose one project.", "Write one reason. Use a detail from the passage."],
      vocab: [["budget", "a plan for how money will be spent"], ["council", "a group of people elected to make decisions for a town"], ["public meeting", "a meeting anyone can attend and speak at"]],
      side: "Did you know? Many towns post their budgets online." },
    es: { title: "El presupuesto del pueblo", p: ["El concejo de un pueblo tiene $10,000 que le quedan en su presupuesto anual. Algunos miembros del concejo quieren comprar luces nuevas para un parque. Otros quieren reparar el techo de la biblioteca pública.", "Antes de votar, el concejo hace una reunión pública. Cada residente puede hablar durante tres minutos y explicar qué proyecto apoya y por qué."],
      task: "Tarea: Decide qué proyecto financiarías. Da una razón basada en el texto.",
      steps: ["Lee el primer párrafo. Nombra los dos proyectos.", "Lee el segundo párrafo. ¿Qué pueden hacer los residentes antes de la votación?", "Elige un proyecto.", "Escribe una razón. Usa un detalle del texto."],
      vocab: [["presupuesto (budget)", "un plan de cómo se gastará el dinero"], ["concejo (council)", "un grupo de personas elegidas para tomar decisiones por un pueblo"], ["reunión pública (public meeting)", "una reunión a la que cualquiera puede asistir y hablar"]],
      side: "¿Sabías que? Muchos pueblos publican su presupuesto en línea." },
    pt: { title: "O orçamento da cidade", p: ["A câmara de uma pequena cidade tem US$ 10.000 sobrando no orçamento do ano. Alguns vereadores querem comprar luzes novas para uma praça. Outros querem consertar o telhado da biblioteca pública.", "Antes de votar, a câmara faz uma reunião pública. Cada morador pode falar por três minutos e explicar qual projeto apoia e por quê."],
      task: "Tarefa: Decida qual projeto você financiaria. Dê um motivo com base no texto.",
      steps: ["Leia o primeiro parágrafo. Diga quais são os dois projetos.", "Leia o segundo parágrafo. O que os moradores podem fazer antes da votação?", "Escolha um projeto.", "Escreva um motivo. Use um detalhe do texto."],
      vocab: [["orçamento (budget)", "um plano de como o dinheiro será gasto"], ["câmara (council)", "um grupo de pessoas eleitas para tomar decisões pela cidade"], ["reunião pública (public meeting)", "uma reunião em que qualquer pessoa pode participar e falar"]],
      side: "Você sabia? Muitas cidades publicam o orçamento na internet." }
  };
  var accLang = "en";
  function renderAcc() {
    var c = ACC[accLang], s = $("#acc-sample");
    var terms = c.vocab.map(function (v) { return v[0].split(" (")[0]; });
    function mark(t) { terms.forEach(function (w) { t = t.replace(new RegExp("(^|[^\\wÀ-ÿ])(" + w + ")(?=[^\\wÀ-ÿ]|$)", "i"), '$1<span class="vocab">$2</span>'); }); return t; }
    var h = '<div class="deco" aria-hidden="true"><i></i><i></i><i></i></div><h4>' + c.title + "</h4>";
    h += c.p.map(function (p) { return "<p>" + mark(p) + "</p>"; }).join("");
    if ($("#acc-chunk").checked) h += "<ol>" + c.steps.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>";
    else h += "<p><strong>" + c.task + "</strong></p>";
    h += '<dl class="gloss">' + c.vocab.map(function (v) { return "<dt>" + v[0] + "</dt><dd>" + v[1] + "</dd>"; }).join("") + "</dl>";
    h += '<p class="side">' + c.side + "</p>";
    s.innerHTML = h;
    s.setAttribute("lang", accLang === "pt" ? "pt-BR" : accLang);
    s.classList.toggle("big", $("#acc-big").checked);
    s.classList.toggle("voc", $("#acc-voc").checked);
    s.classList.toggle("hc", $("#acc-hc").checked);
    s.classList.toggle("calm", $("#acc-calm").checked);
    $$("#acc-lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === accLang ? "true" : "false"); });
  }
  $$("#acc-lang button").forEach(function (b) { b.addEventListener("click", function () { accLang = b.getAttribute("data-lang"); renderAcc(); }); });
  ["#acc-chunk", "#acc-big", "#acc-voc", "#acc-hc", "#acc-calm"].forEach(function (id) { $(id).addEventListener("change", renderAcc); });
  function resetAcc() { accLang = "en"; ["#acc-chunk", "#acc-big", "#acc-voc", "#acc-hc", "#acc-calm"].forEach(function (id) { $(id).checked = false; }); renderAcc(); }
  renderAcc();

  /* ---------- Model 5: Access versus replacement ---------- */
  var REPL = {
    A: { translation: ["access", "Gives access", "The objective is political analysis, not reading Spanish or English. A translation of the materials lets the learner reach the analysis task; the thinking about government power is still theirs."],
         chunk: ["access", "Gives access", "Breaking the instructions into steps reduces processing load without doing any of the analysis."],
         vocab: ["access", "Gives access", "Defining terms like 'sovereignty' or 'checks and balances' helps the learner engage. Watch that the scaffold explains words rather than supplying the analysis."] },
    B: { translation: ["replace", "Replaces the assessed capability", "Translating the passage is the capability being assessed. A completed translation would do the work the objective asks the learner to show."],
         chunk: ["access", "Gives access", "Step-by-step directions help the learner organize the task. They don't translate anything."],
         vocab: ["depends", "Depends on what is assessed", "Glossing a few rare words may give access; glossing the words the task is designed to test would replace part of the capability. The educator decides, in line with any authorized accommodation."] }
  };
  function renderRepl() {
    var obj = $('input[name="obj"]:checked').value, sel = $$('input[name="sup"]:checked').map(function (x) { return x.value; });
    var label = { translation: "A completed translation", chunk: "Chunked instructions", vocab: "Vocabulary scaffolding" };
    var out = $("#verdicts");
    if (!sel.length) { out.innerHTML = '<p class="muted">Turn on one or more supports to see how each one functions for Objective ' + obj + ".</p>"; return; }
    out.innerHTML = sel.map(function (k) { var v = REPL[obj][k]; return '<div class="verdict ' + v[0] + ' fade-in"><b>' + label[k] + '<span class="lab">' + v[1] + "</span></b>" + v[2] + "</div>"; }).join("");
  }
  $$('input[name="obj"],input[name="sup"]').forEach(function (i) { i.addEventListener("change", renderRepl); });
  function resetRepl() { $('input[name="obj"][value="A"]').checked = true; $$('input[name="sup"]').forEach(function (x) { x.checked = false; }); renderRepl(); }
  resetRepl();

  /* Future-of-work dimension cards */
  $$("#dims [data-dim]").forEach(function (b) {
    b.addEventListener("click", function () { var o = b.getAttribute("aria-expanded") === "true"; b.setAttribute("aria-expanded", o ? "false" : "true"); b.querySelector(".dim-more").hidden = o; });
  });

  /* ---------- Model 6: Employee performance ---------- */
  var PERF0 = { A: { as: 95, in: 50 }, B: { as: 85, in: 80 } }, perf = JSON.parse(JSON.stringify(PERF0));
  var perfEl = $("#perf");
  ["A", "B"].forEach(function (e) {
    var d = document.createElement("div"); d.className = "emp";
    d.innerHTML = "<h4>Employee " + e + ' <span class="small muted">(hypothetical)</span></h4>' +
      '<div class="slider"><label for="s-' + e + '-as">AI-assisted performance</label><output id="o-' + e + '-as" for="s-' + e + '-as"></output><input type="range" min="0" max="100" step="1" id="s-' + e + '-as"></div>' +
      '<div class="slider ind"><label for="s-' + e + '-in">Independent performance</label><output id="o-' + e + '-in" for="s-' + e + '-in"></output><input type="range" min="0" max="100" step="1" id="s-' + e + '-in"></div>' +
      '<div class="bars" aria-hidden="true"><div class="pbar as"><i id="b-' + e + '-as"></i></div><div class="pbar in"><i id="b-' + e + '-in"></i></div></div>' +
      '<p class="gap" id="g-' + e + '"></p>';
    perfEl.appendChild(d);
    ["as", "in"].forEach(function (k) {
      $("#s-" + e + "-" + k).addEventListener("input", function (ev) { perf[e][k] = +ev.target.value; renderPerf(); });
    });
  });
  function renderPerf() {
    ["A", "B"].forEach(function (e) {
      ["as", "in"].forEach(function (k) { $("#s-" + e + "-" + k).value = perf[e][k]; $("#o-" + e + "-" + k).textContent = perf[e][k] + "%"; $("#b-" + e + "-" + k).style.width = perf[e][k] + "%"; });
      var g = perf[e].as - perf[e].in;
      $("#g-" + e).textContent = "Assisted–independent difference: " + (g > 0 ? "+" : "") + g + " percentage points";
    });
    var A = perf.A, B = perf.B, msg = [];
    function who(k) { return A[k] > B[k] ? "Employee A" : B[k] > A[k] ? "Employee B" : null; }
    var wa = who("as"), wi = who("in");
    msg.push(wa ? wa + " produces the stronger AI-assisted output in this hypothetical example (" + Math.max(A.as, B.as) + "% vs " + Math.min(A.as, B.as) + "%)." : "Both employees produce the same AI-assisted output (" + A.as + "%).");
    msg.push(wi ? wi + " demonstrates the stronger independent performance (" + Math.max(A.in, B.in) + "% vs " + Math.min(A.in, B.in) + "%)." : "Both employees show the same independent performance (" + A.in + "%).");
    if (wa && wi && wa !== wi) msg.push("The employee with the strongest assisted output is not the one with the strongest independent competency. Looking at output alone would miss this.");
    else if (wa && wi) msg.push("Here the same employee leads on both measures. That can happen; the two measures still answer different questions.");
    var gA = A.as - A.in, gB = B.as - B.in;
    if (Math.abs(gA - gB) >= 10) msg.push("Employee " + (Math.abs(gA) > Math.abs(gB) ? "A" : "B") + " shows the larger assisted–independent difference. On its own, that doesn't establish skill loss, inappropriate AI use, or poor performance; it is a reason to gather more evidence.");
    if (gA < 0 || gB < 0) msg.push("When independent performance is higher than assisted performance, the AI may not be helping with this task. That too would need more evidence.");
    $("#perf-interp").innerHTML = msg.map(function (m) { return "<p>" + m + "</p>"; }).join("");
  }
  function resetPerf() { perf = JSON.parse(JSON.stringify(PERF0)); renderPerf(); }
  renderPerf();

  /* ---------- Model 7: Error propagation ---------- */
  var STAGES = [
    "An AI-generated report incorrectly interprets a source.",
    "An employee accepts the interpretation without sufficient verification.",
    "Another team incorporates the report into a decision.",
    "The inaccurate information becomes part of subsequent documentation.",
    "The information may be incorporated into downstream datasets or knowledge systems."
  ];
  var HOW = [
    "A reviewer with the relevant domain knowledge reads the source alongside the AI's summary and notices the interpretation doesn't match. The report is corrected before anyone uses it.",
    "Before accepting the report, the employee traces the key claim back to the original source and finds the misreading. The report is corrected before it leaves their desk.",
    "During the decision review, someone asks where the key figure came from. Tracing it back reveals the misreading. The decision is paused, the report corrected, and the earlier stages need rework.",
    "An editor checking the documentation against its sources finds the error. The documentation is corrected, but the decision based on it may need to be revisited.",
    "A data steward auditing a knowledge base traces a questionable entry back through several documents to the original report. Correcting it now means revisiting the decision and documents that relied on it, and the original source may be hard to find."
  ];
  var cp = null, chain = $("#chain");
  STAGES.forEach(function (t, i) {
    var d = document.createElement("div"); d.className = "stage"; d.id = "st-" + i;
    d.innerHTML = '<span class="n">Stage ' + (i + 1) + "</span>" + t + '<button type="button" class="btn ghost small" data-cp="' + i + '" aria-pressed="false">Add checkpoint here</button>';
    chain.appendChild(d);
  });
  function renderErr() {
    $$(".stage").forEach(function (s, i) {
      s.className = "stage" + (i === 0 ? " err" : "");
      if (cp !== null) { if (i === cp) s.classList.add("cp"); else if (i > cp) s.classList.add("safe"); else if (i > 0) s.classList.add("rework"); }
      var b = s.querySelector("button"); b.setAttribute("aria-pressed", cp === i ? "true" : "false"); b.textContent = cp === i ? "Checkpoint added" : "Add checkpoint here";
    });
    var o = $("#prop-out");
    if (cp === null) { o.innerHTML = "<p><strong>The original error:</strong> at Stage 1, an AI-generated report misreads a source. With no checkpoint, the misreading can travel through every later stage.</p>"; return; }
    var h = "<p><strong>Checkpoint at Stage " + (cp + 1) + ".</strong> The original error entered at Stage 1, when the AI-generated report misread a source.</p><p>" + HOW[cp] + "</p>";
    if (cp < 4) h += "<p>Stages " + (cp + 2) + (cp + 2 < 5 ? "–5" : "") + " are protected from this error in this example.</p>";
    else h += "<p>No later stages remain to protect.</p>";
    if (cp > 0) h += "<p>Because detection came later, stage" + (cp > 1 ? "s 2–" + (cp + 1) : " 2") + " may need rework.</p>";
    o.innerHTML = h;
  }
  chain.addEventListener("click", function (e) { var b = e.target.closest("[data-cp]"); if (!b) return; var i = +b.getAttribute("data-cp"); cp = cp === i ? null : i; renderErr(); });
  function resetErr() { cp = null; renderErr(); }
  renderErr();

  /* Resets */
  var RESETS = { favr: resetFavr, access: resetAcc, replace: resetRepl, perf: resetPerf, error: resetErr };
  $$("[data-reset]").forEach(function (b) { b.addEventListener("click", function () { RESETS[b.getAttribute("data-reset")](); }); });

  /* ---------- Literature ---------- */
  var refs = window.FAVR_PUBLIC_REFERENCES || { sources: [] }, rf = "all";
  $("#ref-note").textContent = refs.note || "";
  function renderRefs() {
    var list = refs.sources.filter(function (s) { return rf === "all" || s.favr.indexOf(rf) > -1; });
    $("#ref-list").innerHTML = list.map(function (s) {
      return '<article class="ref"><span class="t"><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a></span><span class="by">' + esc(s.author) + " · " + s.year + " · " + esc(s.topic) + "</span><p>" + esc(s.relevance) + "</p><div>" + s.favr.map(function (p) { return '<span class="pill ' + p + '">' + names[p] + "</span>"; }).join("") + "</div></article>";
    }).join("") || '<p class="muted">No sources for this filter.</p>';
    $$("#ref-filter button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f") === rf ? "true" : "false"); });
  }
  $$("#ref-filter button").forEach(function (b) { b.addEventListener("click", function () { rf = b.getAttribute("data-f"); renderRefs(); }); });
  renderRefs();

  /* ---------- Contact form ---------- */
  var form = $("#contact-form");
  if (form) {
    var status = $("#form-status"), submit = $("#f-submit");
    var SUCCESS = "Thank you for your interest in FAVR. Your request has been received. I look forward to learning more about your interests and will review your request personally.";
    function interestBoxes() { return $$('#interest-grid input[type="checkbox"]'); }
    function showErr(id, show, input) { $("#" + id).hidden = !show; if (input) input.setAttribute("aria-invalid", show ? "true" : "false"); }
    function validate() {
      var ok = true, name = $("#f-name"), email = $("#f-email");
      var nOk = name.value.trim().length > 0; showErr("e-name", !nOk, name); ok = ok && nOk;
      var eOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()); showErr("e-email", !eOk, email); ok = ok && eOk;
      var iOk = interestBoxes().some(function (b) { return b.checked; }); showErr("e-interest", !iOk); ok = ok && iOk;
      if (!ok) { var first = form.querySelector('[aria-invalid="true"]') || (!iOk && interestBoxes()[0]); if (first) first.focus(); }
      return ok;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.hidden = true;
      if (!validate()) return;
      $("#interests-joined").value = interestBoxes().filter(function (b) { return b.checked; }).map(function (b) { return b.value; }).join("; ");
      var body = new URLSearchParams(new FormData(form)).toString();
      submit.disabled = true; submit.textContent = "Sending…";
      fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body })
        .then(function (r) {
          if (!r.ok) throw new Error("status " + r.status);
          form.reset();
          status.className = "form-status ok"; status.textContent = SUCCESS; status.hidden = false; status.setAttribute("tabindex", "-1"); status.focus();
        })
        .catch(function () {
          status.className = "form-status fail";
          status.textContent = "Your request could not be sent. Nothing was submitted. Please check your connection and try again in a moment.";
          status.hidden = false;
        })
        .then(function () { submit.disabled = false; submit.textContent = "Send request"; });
    });
    $$("#f-name,#f-email").forEach(function (i) { i.addEventListener("input", function () { i.removeAttribute("aria-invalid"); }); });
  }
})();
