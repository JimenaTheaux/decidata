/* deciDATA — interacciones del home: frases que se ordenan, casos antes/después, carrusel de fotos, nav y revelado. */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;
  function $(id) { return document.getElementById(id); }

  function Swap(el) { this.el = el; }
  Swap.prototype.set = function (src, alt, first) {
    var el = this.el, img = new Image();
    img.src = src; img.alt = alt; if (!first) img.className = "out";
    el.appendChild(img);
    requestAnimationFrame(function () { requestAnimationFrame(function () { img.className = ""; }); });
    var all = el.querySelectorAll("img");
    for (var i = 0; i < all.length - 1; i++) (function (o) { o.className = "out"; setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 800); })(all[i]);
  };

  /* ---------- hero: frases reales que se ordenan en las barras ---------- */
  var st = $("st"), caos = $("caos");
  if (st && caos) {
    var L = [].slice.call($("caosL").children);
    var chips = [].slice.call(caos.querySelectorAll(".caos__c"));
    chips.forEach(function (c, i) { c.style.animationDelay = (-i * 0.37) + "s"; });
    var COLS = [2, 3, 4, 6], COL = ["#CFE3D8", "#CFE3D8", "#252A28", "#4F8F6F"];
    var seed = [[.02,.02,-6],[.42,0,4],[.6,.1,-3],[0,.19,3],[.46,.24,-7],[.14,.33,5],[.56,.38,2],[.03,.47,-4],[.62,.52,6],[.3,.58,-5],[0,.66,2],[.5,.7,-3],[.06,.8,4],[.42,.86,-2],[.16,.95,3]];
    var big = function (t, sm) {
      var b = $("big"); b.style.opacity = 0;
      setTimeout(function () { b.innerHTML = t + "<small>" + sm + "</small>"; b.style.opacity = 1; }, 300);
    };
    var desorden = function () {
      st.classList.remove("ord"); $("phase").textContent = "Frases reales de clientes";
      big("15 frases. Ninguna respuesta.", "Así llegan las pymes: excel, cuaderno y WhatsApp.");
      var w = caos.clientWidth, h = caos.clientHeight;
      chips.forEach(function (c, i) {
        var s = seed[i % seed.length];
        c.style.transitionDelay = "0s"; c.style.width = ""; c.style.height = ""; c.style.background = ""; c.style.borderColor = "";
        var cw = c.scrollWidth + 2, x = Math.max(0, Math.min(s[0] * w, w - cw - 4)), y = s[1] * (h - 40);
        c.style.transform = "translate(" + x + "px," + y + "px) rotate(" + s[2] + "deg)";
      });
    };
    var orden = function () {
      var w = caos.clientWidth, h = caos.clientHeight, gap = w * .035, extra = w * .12;
      var colW = (w - gap * 3 - extra) / 4, segH = (h - 6 * gap * .3) / 6.2, i = 0, x = 0;
      st.classList.add("ord");
      COLS.forEach(function (n, ci) {
        var cw = ci === 3 ? colW + extra : colW;
        L[ci].style.left = x + "px";
        for (var k = 0; k < n; k++) {
          var c = chips[i++]; if (!c) return;
          var y = h - (k + 1) * segH - k * gap * .3;
          c.style.width = cw + "px"; c.style.height = segH + "px"; c.style.background = COL[ci]; c.style.borderColor = COL[ci];
          c.style.transitionDelay = (i * .045) + "s";
          c.style.transform = "translate(" + x + "px," + y + "px) rotate(0deg)";
        }
        x += cw + gap;
      });
      setTimeout(function () {
        $("phase").textContent = "Ordenado para decidir";
        big("Un sistema. Cuatro pasos.", "Dato disperso → Orden → Análisis → Decisión.");
      }, 900);
    };
    var t1, t2;
    var ciclo = function () {
      clearTimeout(t1); clearTimeout(t2); desorden();
      if (reduce) { orden(); return; }
      t1 = setTimeout(function () { orden(); t2 = setTimeout(ciclo, 7000); }, 2200);
    };
    $("re").addEventListener("click", ciclo);
    var rz, lw = 0, lh = 0;
    var relayout = function () { clearTimeout(rz); rz = setTimeout(function () { st.classList.contains("ord") ? orden() : desorden(); }, 80); };
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () {
        if (caos.clientWidth === lw && caos.clientHeight === lh) return;
        lw = caos.clientWidth; lh = caos.clientHeight; relayout();
      }).observe(caos);
    } else addEventListener("resize", relayout);
    requestAnimationFrame(function () { ciclo(); setTimeout(function () { $("inicio").classList.add("on"); }, 2400); });
    /* en celu el gráfico arranca fuera de pantalla: se reordena al verlo */
    if (!reduce && hasIO && caos.getBoundingClientRect().top > innerHeight * .7) {
      var ioc = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { ioc.disconnect(); ciclo(); } }, { threshold: .5 });
      ioc.observe(caos);
    }
  }

  /* ---------- proyectos: antes / después ---------- */
  var stage = $("stage");
  if (stage) {
    var its = [].slice.call($("csL").children);
    var lapA = new Swap($("lapA")), phA = $("phA"), phS = new Swap(phA.querySelector(".ph__scr"));
    var th = $("th"), bA = $("bA"), bD = $("bD"), cur = -1, auto = !reduce, tA, tN, lastMob = null;
    var thumb = function () {
      var b = stage.classList.contains("dsp") ? bD : bA;
      th.style.width = b.offsetWidth + "px"; th.style.transform = "translateX(" + (b.offsetLeft - 4) + "px)";
    };
    var ver = function (d) {
      stage.classList.add("mov"); stage.classList.toggle("dsp", d);
      bA.setAttribute("aria-pressed", !d); bD.setAttribute("aria-pressed", d); thumb();
      clearTimeout(stage._m); stage._m = setTimeout(function () { stage.classList.remove("mov"); }, 1200);
    };
    var pick = function (i, user) {
      clearTimeout(tA); clearTimeout(tN); if (user) auto = false;
      var d = its[i].dataset;
      if (i !== cur) {
        cur = i;
        $("q").textContent = d.cita;
        var qc = $("qc"), li = new Image(); qc.textContent = ""; li.src = d.logo; li.alt = "";
        qc.appendChild(li); qc.appendChild(document.createTextNode(d.nombre + " · " + d.rubro));
        $("sol").textContent = d.solucion;
        lapA.set(d.pantalla, "Sistema de " + d.nombre, !lapA.el.firstChild);
        if (d.celu) {
          phA.style.setProperty("--sb", d.celuFondo); phA.style.setProperty("--sbc", d.celuTexto);
          if (d.celu !== lastMob) { phS.set(d.celu, "Sistema de " + d.nombre + " en el celular", !lastMob); lastMob = d.celu; }
        }
        phA.classList.toggle("gone", !d.celu);
        its.forEach(function (b, k) { b.setAttribute("aria-selected", k === i); b.querySelector("i").classList.remove("run"); });
      }
      stage.classList.remove("dsp"); bA.setAttribute("aria-pressed", "true"); bD.setAttribute("aria-pressed", "false"); thumb();
      if (reduce) { ver(true); return; }
      tA = setTimeout(function () { ver(true); }, user ? 900 : 2000);
      if (auto) {
        var bar = its[i].querySelector("i"); void bar.offsetWidth; bar.classList.add("run");
        tN = setTimeout(function () { pick((cur + 1) % its.length); }, 9000);
      }
    };
    its.forEach(function (b, k) {
      b.addEventListener("click", function () {
        pick(k, true);
        if (matchMedia("(max-width:920px)").matches) b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
    });
    var tg = bA.parentNode, unhint = function () { tg.classList.remove("tg--hint"); };
    /* tocar el botón ya activo alterna: nadie se queda sin ver el cambio */
    bA.addEventListener("click", function () { auto = false; clearTimeout(tA); clearTimeout(tN); unhint(); ver(bA.getAttribute("aria-pressed") === "true"); });
    bD.addEventListener("click", function () { auto = false; clearTimeout(tA); clearTimeout(tN); unhint(); ver(bD.getAttribute("aria-pressed") !== "true"); });
    addEventListener("resize", thumb);
    requestAnimationFrame(thumb);
    if (hasIO && !reduce) {
      var ioS = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { ioS.disconnect(); pick(0); } }, { threshold: .35 });
      ioS.observe(stage);
    } else pick(0);
  }

  /* ---------- productos próximos: tocar el isotipo lleva al email ---------- */
  [].forEach.call(document.querySelectorAll(".js-wl"), function (b) {
    b.addEventListener("click", function () {
      var i = $(b.dataset.wl); if (!i) return;
      i.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
      setTimeout(function () { i.focus({ preventScroll: true }); }, reduce ? 0 : 350);
    });
  });

  /* ---------- carrusel de fotos ---------- */
  var fts = $("fts");
  if (fts) {
    var go = function (dir) {
      var s = fts.children[0].getBoundingClientRect().width + 14, max = fts.scrollWidth - fts.clientWidth, t = fts.scrollLeft + s * dir;
      if (t > max + 4) t = 0; if (t < -4) t = max;
      fts.scrollTo({ left: t, behavior: reduce ? "auto" : "smooth" });
    };
    document.querySelectorAll("[data-f]").forEach(function (b) { b.addEventListener("click", function () { go(+b.dataset.f); }); });
    fts.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); }
    });
  }


  /* ---------- promo páginas web: precio visible y cartel solo hasta la fecha ---------- */
  var diasTxt = function (hasta) {
    var d = Math.ceil((hasta - Date.now()) / 864e5);
    return d <= 1 ? "Último día de la promo" : "Quedan " + d + " días de promo";
  };
  document.querySelectorAll(".js-promo").forEach(function (el) {
    var h = Date.parse(el.dataset.hasta);
    if (!(Date.now() < h)) { el.hidden = true; return; }
    var d = el.querySelector(".js-dias"); if (d) d.textContent = diasTxt(h);
  });
  var pm = $("pm");
  if (pm) {
    var hasta = Date.parse(pm.dataset.hasta), visto = false, previo = null;
    try { visto = sessionStorage.getItem("dd-promo-web") === "1"; } catch (e) {}
    var forzar = /[?&]promo\b/.test(location.search);
    var cerrar = function () {
      pm.classList.remove("on");
      setTimeout(function () { pm.hidden = true; }, reduce ? 0 : 400);
      document.removeEventListener("keydown", esc);
      if (previo && previo.focus) previo.focus();
    };
    var esc = function (e) { if (e.key === "Escape") cerrar(); };
    var abrir = function () {
      previo = document.activeElement;
      pm.querySelector(".js-dias").textContent = diasTxt(hasta);
      pm.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { pm.classList.add("on"); }); });
      pm.querySelector(".pm__x").focus({ preventScroll: true });
      document.addEventListener("keydown", esc);
      try { sessionStorage.setItem("dd-promo-web", "1"); } catch (e) {}
    };
    pm.querySelectorAll("[data-pm-cerrar]").forEach(function (b) { b.addEventListener("click", cerrar); });
    if (Date.now() < hasta && (forzar || !visto)) setTimeout(abrir, forzar ? 300 : 2500);
  }

  /* ---------- nav y revelado ---------- */
  var top = $("top");
  if (top) addEventListener("scroll", function () { top.classList.toggle("sc", scrollY > 10); }, { passive: true });
  if (hasIO && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.remove("pre"); });
    }, { threshold: .15 });
    var vh = innerHeight;
    document.querySelectorAll(".rv").forEach(function (el) { if (el.getBoundingClientRect().top > vh * .92) { el.classList.add("pre"); io.observe(el); } });
  }
})();
