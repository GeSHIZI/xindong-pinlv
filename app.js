(() => {
  "use strict";
  const {types, questions} = window.QUIZ;
  const main = document.getElementById("main");
  const dialog = document.getElementById("detail");
  const navTest = document.getElementById("nav-test");
  const navAtlas = document.getElementById("nav-atlas");
  const byId = Object.fromEntries(types.map(type => [type.id, type]));
  const state = { screen: "home", cursor: 0, answers: [], started: false, done: false, reviewing: false };
  const opportunities = Object.fromEntries(types.map(type => [type.id, 0]));
  for (const q of questions) {
    const available = new Set(q.options.flatMap(option => option.types));
    for (const id of available) opportunities[id]++;
  }
  const percentFormat = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 1});
  const showPercent = value => percentFormat.format(value);
  const two = n => String(n).padStart(2, "0");
  const symbols = {
    gravity: "M7 25 C10 16 22 9 37 8 C48 7 48 14 36 21 C23 29 4 35 6 28 M21 32 C24 40 37 37 40 27",
    float: "M24 5 C7 5 6 26 23 32 C41 28 42 6 26 5 Z M22 32 L20 36 L26 36 L24 32 M23 37 Q32 38 24 44",
    wave: "M4 27 L12 27 L17 16 L22 36 L28 9 L32 28 L36 22 L44 22",
    deep: "M5 32 Q12 26 18 31 T31 31 T45 30 M8 24 Q18 26 22 17 Q26 10 35 12 Q30 15 30 20 Q30 28 40 26",
    moon: "M33 7 C12 4 3 27 18 37 Q28 44 39 34 C20 36 19 17 33 7 Z M37 13 L37 20 M34 16.5 L40 16.5",
    trigger: "M29 4 L10 27 L22 27 L17 43 L39 19 L27 19 Z",
    gloom: "M9 26 Q4 18 12 15 Q14 6 23 9 Q31 6 34 15 Q45 15 41 25 Z M16 32 L13 38 M26 32 L23 38 M36 32 L33 38",
    prickly: "M7 11 L39 8 L41 30 L25 31 L16 40 L17 31 L8 31 Z M14 21 L20 18 M28 18 L35 20",
    clear: "M10 35 L24 5 L38 35 Z M16 24 L33 24 M8 40 L40 40",
    guard: "M24 5 Q33 12 39 12 L38 25 Q35 35 24 41 Q13 35 10 25 L9 12 Q18 11 24 5 Z M16 23 L22 29 L33 17",
    lean: "M25 17 L30 12 Q39 6 42 14 Q45 19 39 25 L31 32 Q26 35 22 31 M23 31 L18 37 Q9 43 6 35 Q3 30 9 24 L17 17 Q22 14 26 18 M16 31 L32 17",
    play: "M21 8 L24 19 L36 23 L24 26 L20 39 L17 27 L6 24 L17 20 Z M36 5 L37 11 L43 13 L37 15 L35 20 L34 15 L29 13 L34 11 Z"
  };
  function iconCanvas(type) {
    return `<canvas class="type-symbol" data-icon="${type.id}" width="96" height="96" aria-hidden="true"></canvas>`;
  }

  function paintIcons(root) {
    for (const canvas of root.querySelectorAll("[data-icon]")) {
      const context = canvas.getContext("2d");
      if (!context) continue;
      context.setTransform(2, 0, 0, 2, 0, 0);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.lineWidth = 3;
      context.strokeStyle = "#252230";
      context.stroke(new Path2D(symbols[canvas.dataset.icon]));
    }
  }

  function setScreen(screen, focus = true) {
    state.screen = screen;
    navTest.classList.toggle("active", screen !== "atlas");
    navAtlas.classList.toggle("active", screen === "atlas");
    for (const item of [navTest, navAtlas]) {
      if (item.classList.contains("active")) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    }
    navTest.textContent = state.reviewing ? "回看答案" : state.done ? "我的结果" : state.started ? "继续答题" : "情感测试";
    if (focus) {
      window.scrollTo(0, 0);
      const heading = main.querySelector("h1");
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
    }
  }

  function atlasCards(list) {
    const cards = list.map(t => `
      <button class="type-card" type="button" data-type="${t.id}" style="--tone:${t.color}">
        <span class="icon-pad">${iconCanvas(t)}</span>
        <span class="card-words"><b>${t.name}</b><small>${t.tag}</small></span>
        <span class="card-plus" aria-hidden="true">+</span>
      </button>`).join("");
    return `<div class="cards">${cards}</div>`;
  }

  function home(focus = true) {
    const action = state.reviewing ? "继续回看" : state.done ? "查看我的结果" : state.started ? "继续答题" : "开始测试";
    main.innerHTML = `
      <section class="poster">
        <div class="hero-copy">
          <div class="label"><i></i>十二系情感人设测试</div>
          <h1>你的心动，<br><em>什么频率<span>？</span></em></h1>
          <p>按平时和朋友、家人相处的习惯来选。<br>没有恋爱经验也能做。</p>
          <div class="start-row">
            <button type="button" class="action" data-do="test"><i class="play-icon"></i>${action}</button>
            <span class="duration">${questions.length} 道题<small>约 4 分钟</small></span>
          </div>
        </div>
        <div class="hero-art"><canvas id="deck" width="800" height="600" role="img" aria-label="一台正在播放心形唱片的唱机"></canvas></div>
      </section>
      <div class="tuner" aria-hidden="true"><i></i><b></b><i></i></div>
      <section class="atlas-home">
        <div class="section-title"><div><span class="sliver"></span><h2>十二系人设图鉴</h2></div>
          <button class="text-btn" type="button" data-do="atlas">查看全部 <b>${types.length}</b></button>
        </div>${atlasCards(types.slice(0, 4))}
      </section>`;
    setScreen("home", focus);
    paintIcons(main);
    if (window.drawDeck) window.drawDeck(main.querySelector("#deck"));
  }

  function atlas() {
    main.innerHTML = `<section class="inner-sheet"><h1>十二系人设图鉴</h1>
      <p class="intro">点开看看，每一系在和人相处时更在意什么。</p>${atlasCards(types)}</section>`;
    setScreen("atlas");
    paintIcons(main);
  }

  function openCard(id) {
    const t = byId[id];
    document.getElementById("dialog-body").innerHTML = `
      <span class="dialog-mark" style="background:${t.color}">${iconCanvas(t)}</span>
      <div class="label"><i></i>${t.tag}</div><h2 id="card-title">${t.name}</h2>
      <strong>${t.line}</strong><p>${t.detail}</p>`;
    dialog.setAttribute("aria-labelledby", "card-title");
    paintIcons(dialog);
    dialog.showModal();
  }

  function gotoTest() {
    if (state.done && !state.reviewing) result();
    else quiz();
  }

  function quiz() {
    state.started = true;
    const i = state.cursor;
    const q = questions[i];
    const chosen = state.answers[i];
    const options = q.options.map((option, index) => `
      <button type="button" data-choice="${index}" class="choice" role="radio"
        aria-checked="${chosen === index}" tabindex="${index === (chosen ?? 0) ? 0 : -1}">
        <b aria-hidden="true">${String.fromCharCode(65 + index)}</b><span>${option.text}</span><i aria-hidden="true">✓</i>
      </button>`).join("");
    const jump = state.reviewing ? `<label class="review-jump">跳到
      <select id="review-question" aria-label="选择要回看的题目">${questions.map((item, index) =>
        `<option value="${index}" ${i === index ? "selected" : ""}>第 ${index + 1} 题 · ${item.scene}</option>`
      ).join("")}</select></label>` : "";
    main.innerHTML = `
      <section class="quiz-sheet">
        <aside class="quiz-status">
          <div class="label light"><i></i>${state.reviewing ? "回看答案" : "正在答题"}</div>
          <div class="counter"><b>${two(i + 1)}</b><span>/ ${two(questions.length)}</span></div>
          <progress class="quiz-progress" max="${questions.length}" value="${i + 1}" aria-label="当前题目进度"></progress>
          <div class="tiny-lp" aria-hidden="true"><i>♥</i></div>
          <p>依照你平时的做法选择。</p>
        </aside>
        <div class="question">
          ${jump}
          <div class="scene">${q.scene}</div><h1 id="question-title">${q.title}</h1>
          <div class="choices" role="radiogroup" aria-labelledby="question-title">${options}</div>
          <div class="quiz-actions">
            <button type="button" class="link-btn" data-do="prev">${i ? "上一题" : "返回首页"}</button>
            ${state.reviewing && i < questions.length - 1 ? '<button type="button" class="link-btn" data-do="review-result">查看当前结果</button>' : ""}
            <button id="next" type="button" class="action" data-do="next" ${chosen === undefined ? "disabled" : ""}>${i === questions.length - 1 ? "查看结果" : "下一题"}</button>
          </div>
        </div>
      </section>`;
    setScreen("quiz");
  }

  function compareMatch(a, b) {
    return b.hits * (a.opportunities || 1) - a.hits * (b.opportunities || 1);
  }

  function score() {
    const ranks = types.map(type => ({...type, opportunities: opportunities[type.id], hits: 0}));
    const rankById = Object.fromEntries(ranks.map(rank => [rank.id, rank]));
    state.answers.forEach((answer, index) => {
      const option = questions[index].options[answer];
      if (!option) return;
      for (const id of new Set(option.types)) rankById[id].hits++;
    });
    ranks.sort(compareMatch);
    let total = 0;
    for (const entry of ranks) {
      entry.matchRate = entry.opportunities ? entry.hits / entry.opportunities : 0;
      total += entry.matchRate;
    }
    for (const entry of ranks) entry.pct = total ? (entry.matchRate / total) * 100 : 0;
    return ranks;
  }

  function resultActions() {
    return `<div class="result-actions">
      <button type="button" class="action" data-do="redo">重新测试</button>
      <button type="button" class="link-btn" data-do="edit">回看我的选择</button>
    </div>`;
  }

  function result() {
    const ranks = score();
    const top = ranks.filter(type => type.hits > 0).slice(0, 3);
    if (!top.length) {
      main.innerHTML = `<section class="results-page empty-result">
        <h1>这次没有匹配到人设</h1>
        <p>你选择的相处方式，都没有对应到这十二系。</p>
        ${resultActions()}
      </section>`;
      setScreen("result");
      return;
    }

    // 排名以全部类型为准，第三张卡也可能与未展示的类型并列。
    const rankLabels = ["第一名", "第二名", "第三名"];
    const cards = top.map((type, index) => {
      const firstIndex = ranks.findIndex(other => compareMatch(other, type) === 0);
      const shared = firstIndex + 1 < ranks.length && compareMatch(ranks[firstIndex + 1], type) === 0;
      const rank = (shared ? "并列" : "") + rankLabels[firstIndex];
      const heading = index === 0 ? "h1" : "h2";
      return `<div class="${index === 0 ? "lead-type" : "runner-type"}" style="--tone:${type.color}">
        <span class="rank-label">${rank}</span>
        <${heading}>${type.name}</${heading}>
        <span class="type-tag">${type.tag}</span>
        ${index === 0 ? `<span class="lead-seal" aria-hidden="true">${iconCanvas(type)}</span>` : ""}
      </div>`;
    });
    const readings = top.map(type => `<article class="type-reading" style="--tone:${type.color}">
      <h3>${type.name}</h3><p>${window.TYPE_READINGS?.[type.id] || type.detail}</p>
    </article>`).join("");
    const [first, second, third] = top;
    let synthesis = "";
    if (third) synthesis = window.describeTrio?.(first.id, second.id, third.id) || "";
    else if (second) synthesis = window.describeMix?.(first.id, second.id) || "";
    const shares = ranks.map(type => `<li class="share-row" style="--tone:${type.color}">
      <span class="share-name">${type.name}</span><strong class="share-value">${showPercent(type.pct)}%</strong>
    </li>`).join("");
    main.innerHTML = `<div class="results-page">
      <section class="top-three" aria-label="本次最匹配的人设">
        ${cards[0]}
        ${cards.length > 1 ? `<div class="runners">${cards.slice(1).join("")}</div>` : ""}
      </section>
        <section class="result-reading" style="--reading-count:${top.length}">
        <h2>${top.length === 3 ? "前三系解读" : "人设解读"}</h2>${readings}
      </section>
      ${synthesis ? `<section class="result-synthesis">
        <h2>综合评价</h2><p>${synthesis}</p>
      </section>` : ""}
      <section class="result-shares">
        <h2>十二系占比</h2><ul class="share-list">${shares}</ul>
      </section>
      ${resultActions()}
    </div>`;
    paintIcons(main);
    setScreen("result");
  }

  function finish() {
    state.done = true;
    state.reviewing = false;
    result();
  }

  function choose(button) {
    state.answers[state.cursor] = Number(button.dataset.choice);
    for (const option of main.querySelectorAll(".choice")) {
      option.setAttribute("aria-checked", String(option === button));
      option.tabIndex = option === button ? 0 : -1;
    }
    main.querySelector("#next").disabled = false;
  }

  main.addEventListener("keydown", event => {
    const button = event.target.closest(".choice");
    if (!button || event.altKey || event.ctrlKey || event.metaKey) return;
    const options = button.closest(".choices").querySelectorAll(".choice");
    const index = Number(button.dataset.choice);
    let target;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown": target = (index + 1) % options.length; break;
      case "ArrowLeft":
      case "ArrowUp": target = (index + options.length - 1) % options.length; break;
      case "Home": target = 0; break;
      case "End": target = options.length - 1; break;
      default: return;
    }
    event.preventDefault();
    choose(options[target]);
    options[target].focus();
  });

  main.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.type) {
      openCard(button.dataset.type);
      return;
    }
    if (button.hasAttribute("data-choice")) {
      choose(button);
      return;
    }
    switch (button.dataset.do) {
      case "atlas": atlas(); break;
      case "test": gotoTest(); break;
      case "prev":
        if (state.cursor === 0) home();
        else { state.cursor--; quiz(); }
        break;
      case "next":
        if (state.answers[state.cursor] === undefined) break;
        if (state.cursor === questions.length - 1) finish();
        else { state.cursor++; quiz(); }
        break;
      case "review-result": finish(); break;
      case "edit":
        state.reviewing = true;
        state.cursor = 0;
        quiz();
        break;
      case "redo":
        state.done = false;
        state.reviewing = false;
        state.answers = [];
        state.cursor = 0;
        quiz();
        break;
    }
  });

  main.addEventListener("change", event => {
    if (event.target.id === "review-question" && state.reviewing) {
      state.cursor = Number(event.target.value);
      quiz();
    }
  });

  navTest.addEventListener("click", () => state.started ? gotoTest() : home());
  navAtlas.addEventListener("click", atlas);
  document.getElementById("brand").addEventListener("click", () => home());
  document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) dialog.close();
  });
  home(false);
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      const canvas = main.querySelector("#deck");
      if (canvas && window.drawDeck) window.drawDeck(canvas);
    }).observe(main);
  }
})();

