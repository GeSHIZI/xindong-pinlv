(function () {
  "use strict";

  const ink = "#191724";
  const pink = "#ff3765";
  const lightPink = "#ff8293";
  const yellow = "#ffdb36";
  const paper = "#fff2bc";
  const blue = "#a9e8eb";
  const turn = Math.PI * 2;

  function shape(ctx, path, fill, outline = null, weight = 1) {
    const drawing = new Path2D(path);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(drawing);
    }
    if (outline) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = weight;
      ctx.stroke(drawing);
    }
  }

  function ring(ctx, x, y, radius, fill, outline = null, weight = 1) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, turn);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (outline) {
      ctx.lineWidth = weight;
      ctx.strokeStyle = outline;
      ctx.stroke();
    }
  }

  function arc(ctx, x, y, radius, start, end, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(x, y, radius, start, end);
    ctx.stroke();
  }

  function backdrop(ctx) {
    ctx.fillStyle = pink;
    ctx.fillRect(0, 0, 640, 480);
    shape(ctx, "M0 332L385 0H475L0 409Z", "#ff5679");
    shape(ctx, "M257 480L640 128V159L320 480Z", "#f52b5d");

    // Two separate halftone screens leave the turntable silhouette clear.
    ctx.fillStyle = "#df2856";
    for (let row = 0; row < 62; row++) {
      const y = row * 8;
      for (let col = 0; col < 82; col++) {
        const x = col * 8 + (row % 2) * 4;
        const fade = Math.max(0, 1 - (x + y * 1.25) / 282,
          1 - ((640 - x) + (480 - y) * 1.4) / 285);
        if (fade < 0.08) continue;
        ctx.beginPath();
        ctx.arc(x, y, 0.45 + fade * 2.9, 0, turn);
        ctx.fill();
      }
    }
    const speedMarks = [
      ["M-9 146L132 50L1 155Z", paper], ["M-19 177L78 111L0 170Z", ink],
      ["M7 244L47 213L12 237Z", ink], ["M198 45L249 0H259Z", lightPink],
      ["M234 49L281 13L248 43Z", paper], ["M361 54L439 -5H450Z", ink],
      ["M548 112L649 43L647 51Z", paper], ["M580 124L647 85L647 88Z", ink],
      ["M499 384L651 273L653 281Z", paper], ["M552 368L648 301L648 307Z", ink],
      ["M513 430L636 344L628 354Z", lightPink], ["M62 450L-4 491L-3 480Z", ink],
      ["M128 425L42 482H53Z", paper], ["M293 422L234 478L245 474Z", lightPink]
    ];
    speedMarks.forEach(([path, color]) => shape(ctx, path, color));
  }

  function diamond(ctx, x, y, scale, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    shape(ctx, "M0 -17Q1 -4 10 -1Q2 1 0 13Q-2 2 -11 0Q-2 -3 0 -17Z", color, ink, 2.5);
    ctx.restore();
  }

  function floatingHeart(ctx) {
    ctx.save();
    ctx.translate(107, 80);
    ctx.rotate(-0.19);
    shape(ctx, "M-31 10Q-39 -6 -27 -18Q-12 -32 13 -24Q37 -19 35 3Q34 15 17 20L22 36L1 23Q-22 25 -31 10Z", ink);
    shape(ctx, "M-34 6Q-42 -10 -30 -22Q-15 -36 10 -28Q34 -23 32 -1Q31 11 14 16L20 32L-2 19Q-25 21 -34 6Z", paper, ink, 4);
    shape(ctx, "M-1 10C-8 4 -19 -3 -16 -11C-13 -19 -4 -18 0 -11C7 -21 18 -18 17 -9C16 -2 5 6 -1 10Z", pink, ink, 2.5);
    ctx.restore();
  }

  function body(ctx) {
    // The screen-space thickness is transformed with the deck's drawing plane.
    shape(ctx, "M1 25L423 15L439 38L438 286L426 298L14 300L-1 282Z", ink);
    shape(ctx, "M33 278H72V289Q65 300 37 298L31 294Z", ink);
    shape(ctx, "M350 276H391V290Q385 298 355 297L350 292Z", ink);

    shape(ctx, "M5 225L421 224V274Q421 283 409 285L17 285Q1 283 1 270Z", yellow, ink, 4.4);
    shape(ctx, "M10 259L413 257L414 267L10 271Z", "#ffb543");
    shape(ctx, "M18 278L408 276", null, ink, 2.4);
    for (let i = 0; i < 14; i++) {
      const x = 35 + i * 6;
      shape(ctx, "M" + x + " 263l-2 7", null, ink, 2);
    }
    for (let x = 163; x < 261; x += 5) {
      shape(ctx, "M" + x + " 265l-1 3", null, "#b27037", 1.3);
    }
    shape(ctx, "M357 262h35v9h-35z", ink);
    shape(ctx, "M362 265h13v3h-13z", pink);
    shape(ctx, "M380 265h7v3h-7z", blue);

    shape(ctx, "M16 0H403Q418 0 421 14L423 240Q423 253 409 255H17Q0 255 0 240V20Q0 6 16 0Z", paper, ink, 5.6);
    shape(ctx, "M12 23Q12 12 26 11L400 10", null, "#ffffff", 3);
    shape(ctx, "M7 235Q7 245 20 246H403Q413 246 414 237", null, "#d19d58", 2.4);
    shape(ctx, "M303 12H398Q409 12 408 23L407 226Q407 238 395 238H296Z", "#f5d787");
    shape(ctx, "M306 17H395Q402 17 402 24", null, "#fff7d5", 2);
    for (const [x,y] of [[17,22],[398,26],[16,229],[395,226]]) {
      ring(ctx, x,y, 3.4, "#c5ae77", ink, 1.25);
      shape(ctx, "M" + (x-1.6) + " " + (y+1.6) + "l3.2 -3.2", null, ink, 1.1);
    }
  }

  function vinyl(ctx) {
    const x = 146, y = 126;
    ring(ctx, x + 2, y + 4, 120, ink);
    ring(ctx, x, y, 120, "#e2c67a", ink, 2.5);
    ring(ctx, x, y, 116, "#646572", ink, 1.5);
    // Individual strobe markings on the silver platter rim.
    for (let j = 0; j < 72; j++) {
      const angle = j * turn / 72;
      arc(ctx, x, y, 116.6, angle, angle + 0.044, j % 3 === 0 ? ink : paper, 1.9);
    }
    ring(ctx, x, y, 112.4, "#252535", ink, 2.6);
    ring(ctx, x, y, 108, "#232333", "#494552", 1);
    // Offset, tapered glints suggest lacquered vinyl rather than a flat disk.
    shape(ctx, "M50 81Q77 39 119 29L139 92Q123 93 114 103Z", "#444657");
    shape(ctx, "M61 64Q73 49 88 42L124 94L119 98Z", "#6c6d77");
    shape(ctx, "M164 159L229 188Q213 211 191 223Z", "#424654");
    shape(ctx, "M181 157L242 175L238 183Z", "#6a6c7a");
    for (let r = 46; r <= 105; r += 3.4) {
      const highlight = Math.round(r) % 3 === 0 ? "#676572" : "#494754";
      ring(ctx, x, y, r, null, highlight, 0.8);
      arc(ctx, x, y, r, 3.83, 4.35, "#a2a3ab", 0.7);
      arc(ctx, x, y, r, 0.44, 0.95, "#898795", 0.65);
    }
    for (const r of [51,76,94]) {
      ring(ctx, x, y, r, null, "#141420", 1.6);
    }
    arc(ctx, x, y, 109.8, 3.31, 4.61, blue, 1.5);
    arc(ctx, x, y, 110.6, 0.27, 1.27, "#ffafab", 1.6);
    ring(ctx, x, y, 39.8, "#141520");
    ring(ctx, x, y, 36.8, pink, "#ff9697", 1.8);
    arc(ctx, x, y, 32.6, 2.73, 5.36, paper, 1.7);
    arc(ctx, x, y, 32.6, 0.12, 1.63, ink, 1.6);
    shape(ctx, "M145 146C142 141 123 129 124 117C124 105 138 103 145 115C152 102 166 103 168 113C173 126 153 141 145 146Z", ink);
    shape(ctx, "M145 141C139 134 127 125 128 117C130 109 138 109 145 120C150 112 157 107 163 112C171 121 154 134 145 141Z", paper);
    ring(ctx, x, y, 4, ink);
    ring(ctx, x-0.6, y-1.1, 1.65, blue);
  }

  function tonearm(ctx) {
    // A height offset gives the arm and cartridge a legible cast shadow.
    const rod = "M347 60L343 102Q342 114 332 121L260 163";
    ctx.save();
    ctx.translate(5, 8);
    shape(ctx, rod, null, "rgba(25,23,36,0.22)", 13);
    shape(ctx, "M230 158L256 145L269 158L244 176Z", "rgba(25,23,36,0.28)");
    ctx.restore();
    shape(ctx, "M305 45Q308 18 333 18H357Q374 18 380 37L381 77Q380 88 370 90L326 91Q307 90 305 73Z", ink);
    shape(ctx, "M309 43Q312 24 333 23H354Q369 23 375 39L376 73Q374 83 367 84L327 85Q313 84 310 70Z", "#aaabb0", ink, 2.5);
    ring(ctx, 345, 56, 27, ink);
    ring(ctx, 345, 55, 22.8, blue, ink, 2.4);
    ring(ctx, 345, 55, 18, "#797b87", ink, 2);
    arc(ctx, 345, 55, 19.4, 2.98, 4.55, paper, 2.7);
    shape(ctx, "M338 37L340 18L351 18L351 41Z", ink);
    shape(ctx, "M338 15L353 15L354 32L337 31Z", "#737483", ink, 2.5);
    for (let y = 18; y < 31; y += 3.1) shape(ctx, "M339 "+y+"h12", null, paper, 1);
    shape(ctx, rod, null, ink, 13);
    shape(ctx, rod, null, blue, 7.5);
    shape(ctx, "M346 63L341 104Q340 113 329 119L261 158", null, "#fffdf0", 2.5);
    ring(ctx, 346, 58, 5.7, ink);
    ring(ctx, 345.4, 57.4, 2.6, paper);
    shape(ctx, "M239 152L258 142L271 154L249 168L234 169L229 163Z", ink, ink, 2);
    shape(ctx, "M236 156L256 146L266 153L247 164L233 164Z", "#e76374", ink, 1.8);
    shape(ctx, "M239 156L254 149L258 151L242 160Z", "#ffd0ad");
    shape(ctx, "M234 165L244 168L235 176L231 173Z", blue, ink, 1.8);
    shape(ctx, "M233 172l-3 6", null, ink, 1.8);
    shape(ctx, "M259 147L263 134L268 133", null, ink, 3.1);
  }

  function controls(ctx) {
    shape(ctx, "M346 107h20v52h-20z", paper, ink, 1.6);
    shape(ctx, "M354 111h4v44h-4z", ink);
    for (let y = 113; y < 157; y += 6) shape(ctx, "M368 "+y+"h5", null, ink, 1.4);
    shape(ctx, "M347 128h18v9h-18z", ink);
    shape(ctx, "M348 127h16v5h-16z", blue, ink, 1);
    ring(ctx, 326, 200, 18, ink);
    ring(ctx, 325, 196.5, 16, "#a4a9a4", ink, 2.4);
    ring(ctx, 325, 195, 12.5, paper, ink, 1.5);
    shape(ctx, "M325 195l6 -8", null, ink, 2.8);
    arc(ctx,325,196,22.4,2.8,4.63,ink,1.3);
    arc(ctx,325,196,22.4,4.95,6.06,ink,1.3);
    shape(ctx, "M362 185h22v22h-22z", ink);
    shape(ctx, "M361 181h22v21h-22z", pink, ink, 2);
    shape(ctx, "M368 186l9 5l-9 6z", paper, ink, 1.2);
    for (let n=0; n<5; n++) {
      shape(ctx, "M"+(290+n*5)+" 219l-1 11", null, "#6f674e", 1.8);
    }
  }

  window.drawDeck = function drawDeck(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const bounds = canvas.getBoundingClientRect();
    const width = bounds.width || 640;
    const height = bounds.height || width * 0.75;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const horizontalScale = canvas.width / 640;
    const verticalScale = canvas.height / 480;
    const backgroundScale = Math.max(horizontalScale, verticalScale);
    ctx.save();
    ctx.translate((canvas.width - 640 * backgroundScale) / 2, (canvas.height - 480 * backgroundScale) / 2);
    ctx.scale(backgroundScale, backgroundScale);
    backdrop(ctx);
    ctx.restore();

    // A wide, short cover can crop the printed field, while the entire deck stays in frame.
    const subjectScale = Math.min(horizontalScale, verticalScale * 1.17);
    ctx.translate((canvas.width - 640 * subjectScale) / 2, (canvas.height - 480 * subjectScale) / 2);
    ctx.scale(subjectScale, subjectScale);
    floatingHeart(ctx);
    diamond(ctx, 509, 54, 0.82, yellow);
    diamond(ctx, 541, 68, 0.46, paper);
    diamond(ctx, 45, 300, 0.57, blue);
    ctx.save();
    ctx.transform(1.04, -0.15, -0.24, 0.86, 130, 150);
    body(ctx);
    vinyl(ctx);
    controls(ctx);
    tonearm(ctx);
    ctx.restore();
    diamond(ctx, 493, 383, 1.05, yellow);
    diamond(ctx, 518, 399, 0.45, paper);
  };
})();
