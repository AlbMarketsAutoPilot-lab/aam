// Opens every introduction, question, answer and end screen of each chapter (Metric and US) at the 4 screen sizes and prints what is
// too wide, cut off, overlapping or very small, and every console error. Start the app first: npx vite --port 5199
// Run: node tools/browser/walk.cjs g6-1,g6-2   (about 90 seconds per Topic; Topics can run side by side)
const { chromium } = require("playwright");
const TS = (process.argv[2] ?? "g6-1").split(",");
(async () => { const b = await chromium.launch(), out = {}; const errs = []; let n = 0;
  await Promise.all([[320, 568], [360, 700], [844, 390], [1280, 800]].map(async ([w, h]) => {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" })).newPage();
    p.on("console", (m) => { if (m.type() === "error") errs.push(w + " " + m.text().slice(0, 200)); }); p.on("pageerror", (e) => errs.push(w + " " + String(e).slice(0, 200)));
    await p.goto("http://localhost:5199/"); await p.evaluate(() => document.fonts.ready);
    for (const t of TS) { const r = await p.evaluate(async (t) => {
      const { COURSE } = await import("/src/math/course.ts"), { showQuiz } = await import("/src/ui/quiz.ts"), { loadGrades, loadChapter } = await import("/src/math/course.ts"), { saveUnits } = await import("/src/math/units.ts");
      const bad = [], tick = () => new Promise((r) => setTimeout(r, 0)); let n = 0;
      const look = (where) => { n++; const q = document.querySelector(".quiz"), W = innerWidth, add = (s) => bad.push(where + " | " + s);
        if (document.documentElement.scrollWidth > W) add("page wide");
        const body = q.querySelector(".qz-body"); if (body.scrollWidth > body.clientWidth + 1) add("body wide " + (body.scrollWidth - body.clientWidth));
        for (const e of [...q.querySelectorAll("button, p, h2, h3, li, td, th, .qz-where, .qz-points, article")].filter((x) => !x.matches(".sr"))) { const r = e.getBoundingClientRect(); if (r.width && (r.right > W + 1 || r.left < -1)) add("outside " + e.tagName + " " + e.textContent.slice(0, 50)); if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== "inline" && !e.matches(".qz-where")) add("cut " + e.tagName + "." + e.className + " " + e.textContent.slice(0, 50)); }
        const ops = [...q.querySelectorAll(".qz-opts, .qz-pic, .qz-q, .qz-note")].map((e) => [e, e.getBoundingClientRect()]);
        for (let i = 0; i < ops.length; i++) for (let j = i + 1; j < ops.length; j++) { const [a, x] = ops[i], [c, y] = ops[j]; if (a.contains(c) || c.contains(a)) continue; if (Math.min(x.right, y.right) - Math.max(x.left, y.left) > 2 && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 2) add("over " + a.className + "/" + c.className); }
        for (const s of q.querySelectorAll(".qz-pic svg, .qz-optpic svg")) { const R = s.getBoundingClientRect(); if (R.width < 20 || R.height < 8) add("picture tiny " + R.width + "x" + R.height);
          const ts = [...s.querySelectorAll("text")].filter((x) => x.textContent.trim()).map((x) => [x, x.getBoundingClientRect()]);
          for (const [x, r] of ts) { if (r.left < R.left - 1.5 || r.right > R.right + 1.5 || r.top < R.top - 4 || r.bottom > R.bottom + 4) add("text outside picture: " + x.textContent); const m = x.getScreenCTM(), fs = parseFloat(getComputedStyle(x).fontSize) * Math.hypot(m.a, m.b); if (fs < 9.5) add("small text " + fs.toFixed(1) + ": " + x.textContent); }
          for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) { const x = ts[i][1], y = ts[j][1], ox = Math.min(x.right, y.right) - Math.max(x.left, y.left), oy = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top); if (ox > 1.5 && oy > Math.min(x.height, y.height) * 0.45) add("texts overlap: " + ts[i][0].textContent + " / " + ts[j][0].textContent); } }
      };
      for (const e of COURSE.filter((e) => e.id.startsWith(t + "."))) { await loadGrades([e]); const c = loadChapter(e);
        for (const u of c.us ? ["metric", "us"] : ["metric"]) { saveUnits(u); document.querySelectorAll(".quiz").forEach((x) => x.remove());
          const id = e.id + (u === "us" ? "/us" : ""); let done = false; showQuiz(document.body, e, { age: 11, keep: () => {} }).then(() => (done = true)); for (let k = 0; k < 50 && !document.querySelector(".qz-go"); k++) await tick();
          look(id + " intro"); document.querySelector(".qz-go").click();
          look(id + " board"); let g = 0;
          while (g++ < 12) { const sq = document.querySelector(".qz-sq:not([aria-disabled])"); if (!sq) break; sq.click(); await tick();
            const qt = (document.querySelector(".qz-q")?.textContent ?? "").replace(/\s+/g, " ").slice(0, 110); look(id + " Q" + g + " " + qt);
            const o = document.querySelectorAll(".qz-opt"); if (o.length !== 4) bad.push(id + " options " + o.length); o[g % 4].click(); await tick(); look(id + " A" + g + " " + qt); document.querySelector(".qz-go").click(); await tick(); }
          if (!document.querySelector(".qz-end")) bad.push(id + " no end, questions " + g); else look(id + " end");
          document.querySelector(".qz-go").click(); } }
      return { bad, n }; }, t);
      n += r.n; for (const x of r.bad) (out[x] ??= []).push(w); } }));
  for (const [k, v] of Object.entries(out)) console.log(v.join(","), k); console.log("screens", n, "errors", [...new Set(errs)], errs.length); await b.close(); })().catch((e) => { console.error(e); process.exit(1); });
