/* Lokaalzoeker: zoekt vrije lokalen in het vaste weekrooster.
   De gegevens staan in lokaalzoeker-data.js. Niets wordt bewaard of verstuurd. */
(function () {
  "use strict";

  const DAGEN = ["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag"];
  const SOORTEN = [
    ["alles", "Maakt niet uit"], ["Klaslokaal", "Gewoon klaslokaal"], ["Computerlokaal", "Computerlokaal"],
    ["Labo", "Labo"], ["Vaklokaal", "Technieklokaal"], ["Turnzaal", "Turnzaal"], ["Studiezaal", "Studiezaal"]
  ];
  // Bij "maakt niet uit" komt een gewoon klaslokaal eerst en een turnzaal laatst.
  const VOLGORDE = ["Klaslokaal", "Computerlokaal", "Vaklokaal", "Labo", "Studiezaal", "Turnzaal"];

  const $ = (id) => document.getElementById(id);
  const uren = (dag) => LESUREN.filter((u) => dag !== 3 || u.nr <= 4); // woensdag alleen voormiddag
  const uur = (nr) => LESUREN.find((u) => u.nr === nr);
  const les = (dag, nr, lokaal) => (ROOSTER[dag + "-" + nr] || {})[lokaal];
  const soortNaam = (s) => (SOORTEN.find((x) => x[0] === s) || [s, s])[1].toLowerCase();

  function el(tag, eigenschappen, ...kinderen) {
    const e = Object.assign(document.createElement(tag), eigenschappen || {});
    e.append(...kinderen.filter((k) => k != null));
    return e;
  }

  /* Dag en tijd in België, ook als het toestel anders staat. */
  function nu() {
    const d = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Brussels", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach((p) => { d[p.type] = p.value; });
    const dag = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(d.weekday) + 1; // 0 = weekend
    const tijd = d.hour + ":" + d.minute;
    return {
      dag, bezig: dag ? uren(dag).find((u) => tijd >= u.van && tijd < u.tot) : undefined,
      volgend: dag ? uren(dag).find((u) => tijd < u.tot) : undefined
    };
  }

  /* ---------- De berekening ---------- */
  function vrijeLokalen(v) {
    const nrs = v.duur === 2 ? [v.nr, v.nr + 1] : [v.nr];
    const vrij = [], niet = [];
    LOKALEN.forEach((l) => {
      const bezet = nrs.map((n) => les(v.dag, n, l.naam) && [n, les(v.dag, n, l.naam)]).find(Boolean);
      if (bezet) niet.push([l, "bezet in lesuur " + bezet[0] + " (" + bezet[1][0] + ", " + bezet[1][1] + ")"]);
      else if (l.plaatsen < v.aantal) niet.push([l, "vrij, maar te klein (" + l.plaatsen + " plaatsen)"]);
      else if (v.soort !== "alles" && l.soort !== v.soort) niet.push([l, "vrij, maar een ander soort lokaal", true]);
      else vrij.push(l);
    });
    const rang = (l) => VOLGORDE.indexOf(l.soort);
    vrij.sort((a, b) => rang(a) - rang(b) || a.plaatsen - b.plaatsen || a.naam.localeCompare(b.naam, "nl", { numeric: true }));
    return { vrij, niet, anders: niet.filter((n) => n[2]).map((n) => n[0]).sort((a, b) => rang(a) - rang(b)) };
  }

  function moment(v) {
    const eind = uur(v.nr + v.duur - 1);
    return DAGEN[v.dag - 1] + ", lesuur " + v.nr + (v.duur === 2 ? " en " + (v.nr + 1) : "") + " (" + uur(v.nr).van + "–" + eind.tot + ")";
  }

  /* ---------- Zoeken ---------- */
  function vulUren() {
    const dag = +$("dag").value, oud = +$("lesuur").value;
    const laatste = uren(dag).length - (+$("duur").value - 1);
    $("lesuur").replaceChildren(...uren(dag).slice(0, laatste).map((u) => new Option(u.nr + "e, " + u.van, u.nr)));
    $("lesuur").value = Math.min(oud || 1, laatste);
  }

  function reden(l, v) {
    const over = l.plaatsen - v.aantal;
    let t = l.plaatsen + " plaatsen, " + (over ? over + " over" : "precies genoeg");
    if (l.soort === "Studiezaal") t += ". Wordt ook gebruikt voor toezicht: vraag het eerst na";
    return t + ".";
  }

  function toonBericht(l, v) {
    const oud = document.querySelector(".lz-bericht");
    if (oud) oud.remove();
    const tekst = "Beste,\n\nIk wil graag lokaal " + l.naam + " gebruiken op " + moment(v) + ", met " + v.aantal +
      (v.aantal === 1 ? " leerling" : " leerlingen") + ". Volgens het weekrooster is het dan vrij. Kunnen jullie dit bevestigen?\n\nMet vriendelijke groeten";
    const veld = el("textarea", { id: "bericht", value: tekst });
    const knop = el("button", { type: "button", className: "knop", textContent: "Kopieer bericht" });
    knop.onclick = async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(veld.value); ok = true; }
      catch (e) { veld.select(); try { ok = document.execCommand("copy"); } catch (f) { /* niet beschikbaar */ } }
      knop.textContent = ok ? "Gekopieerd" : "Selecteer en kopieer de tekst";
    };
    const blok = el("div", { className: "lz-bericht" }, el("label", { htmlFor: "bericht", textContent: "Aanvraag voor het secretariaat" }), veld, knop);
    $("resultaat").append(blok);
    blok.scrollIntoView({ block: "nearest" });
    veld.focus({ preventScroll: true });
  }

  function regel(l, v) {
    const knop = el("button", { type: "button", className: "lz-tekstknop", textContent: "Vraag " + l.naam + " aan" });
    knop.onclick = () => toonBericht(l, v);
    return el("li", {}, el("div", {}, el("strong", { textContent: l.naam }), el("span", { textContent: reden(l, v) })), knop);
  }

  function toonResultaat(v) {
    const r = vrijeLokalen(v), doel = $("resultaat");
    doel.replaceChildren();
    const n = r.vrij.length;
    doel.append(
      el("h2", { textContent: n === 0 ? "Geen passend lokaal vrij" : n === 1 ? "1 lokaal past" : n + " lokalen passen" }),
      el("p", { className: "lz-moment", textContent: "Voor " + v.aantal + (v.aantal === 1 ? " leerling" : " leerlingen") + " op " + moment(v) })
    );
    if (n) {
      const b = r.vrij[0];
      const knop = el("button", { type: "button", className: "knop", textContent: "Vraag " + b.naam + " aan" });
      knop.onclick = () => toonBericht(b, v);
      doel.append(el("div", { className: "lz-beste" }, el("p", { className: "label", textContent: "Beste keuze" }), el("h3", { textContent: b.naam }), el("p", { textContent: reden(b, v) }), knop));
      if (n > 1) doel.append(el("ul", { className: "lz-lijst" }, ...r.vrij.slice(1).map((l) => regel(l, v))));
    } else {
      const blok = el("div", { className: "lz-geen" });
      const groot = LOKALEN.some((l) => l.plaatsen >= v.aantal && (v.soort === "alles" || l.soort === v.soort));
      blok.append(el("p", { textContent: groot
        ? "Alles wat past, is op dat moment bezet."
        : "Geen enkel " + (v.soort === "alles" ? "lokaal" : soortNaam(v.soort)) + " heeft " + v.aantal + " plaatsen." }));
      const later = !groot ? [] : uren(v.dag).filter((u) => u.nr !== v.nr && u.nr + v.duur - 1 <= uren(v.dag).length)
        .map((u) => Object.assign({}, v, { nr: u.nr })).filter((w) => vrijeLokalen(w).vrij.length)
        .sort((a, b) => Math.abs(a.nr - v.nr) - Math.abs(b.nr - v.nr)).slice(0, 3);
      if (later.length) {
        blok.append(el("h3", { textContent: "Wel vrij op dezelfde dag" }), ...later.map((w) => {
          const k = el("button", { type: "button", className: "lz-tekstknop lz-blok", textContent: "Lesuur " + w.nr + ", " + uur(w.nr).van + ": " + vrijeLokalen(w).vrij[0].naam });
          k.onclick = () => { $("lesuur").value = w.nr; toonResultaat(w); doel.focus(); };
          return k;
        }));
      }
      if (r.anders.length) blok.append(el("h3", { textContent: "Ander soort lokaal, zelfde moment" }), el("ul", { className: "lz-lijst" }, ...r.anders.slice(0, 3).map((l) => regel(l, v))));
      doel.append(blok);
    }
    if (r.niet.length) doel.append(el("details", {}, el("summary", { textContent: "Waarom de andere lokalen niet?" }),
      el("ul", {}, ...r.niet.map((x) => el("li", { textContent: x[0].naam + ": " + x[1] })))));
  }

  function verouderd() { // een aangepaste zoekopdracht mag nooit bij een oud resultaat staan
    $("resultaat").replaceChildren(el("p", { textContent: "Kies je moment en groep, en klik op Toon vrije lokalen." }));
  }

  /* ---------- Eén lokaal ---------- */
  function toonLokaal() {
    const l = LOKALEN.find((x) => x.naam === $("lokaal").value), t = nu(), dag = +$("lokaaldag").value;
    const bezig = t.bezig && les(t.dag, t.bezig.nr, l.naam);
    const status = !t.bezig ? "dicht" : bezig ? "bezet" : "vrij";
    const zin = { dicht: "Er is nu geen les.", vrij: "Nu vrij volgens het weekrooster, tot " + (t.bezig || {}).tot + ".", bezet: bezig ? "Nu bezet: " + bezig[0] + ", " + bezig[1] + ", tot " + t.bezig.tot + "." : "" }[status];
    $("bordje").replaceChildren(
      el("p", { className: "nr", textContent: l.naam }),
      el("div", { className: "lz-gleuf " + status, ariaHidden: "true" }, el("span", { textContent: "VRIJ" }), el("span", { textContent: "BEZET" }), el("i")),
      el("p", { textContent: zin }), el("p", { textContent: l.plaatsen + " plaatsen" }));
    $("planning").replaceChildren(...uren(dag).map((u) => {
      const b = les(dag, u.nr, l.naam), isNu = t.dag === dag && t.bezig && t.bezig.nr === u.nr;
      return el("li", { className: (b ? "" : "vrij") + (isNu ? " nu" : "") },
        el("span", {}, u.van + "–" + u.tot), el("span", {}, el("b", { textContent: b ? "Bezet" : "Vrij" }), (b ? b[0] + ", " + b[1] : "") + (isNu ? (b ? " (nu)" : "Nu") : "")));
    }));
  }

  function kiesTab(lokaal) {
    $("deel-zoek").hidden = lokaal; $("deel-lokaal").hidden = !lokaal;
    $("tab-zoek").setAttribute("aria-pressed", String(!lokaal));
    $("tab-lokaal").setAttribute("aria-pressed", String(lokaal));
    if (lokaal) toonLokaal();
  }

  /* ---------- Start ---------- */
  const t = nu(), startdag = t.volgend ? t.dag : (t.dag % 5) + 1; // na de lessen: volgende schooldag
  ["dag", "lokaaldag"].forEach((id) => {
    $(id).replaceChildren(...DAGEN.map((d, i) => new Option(d[0].toUpperCase() + d.slice(1), i + 1)));
    $(id).value = startdag;
  });
  $("soort").replaceChildren(...SOORTEN.map((s) => new Option(s[1], s[0])));
  $("lokaal").replaceChildren(...LOKALEN.map((l) => new Option(l.naam, l.naam)));
  vulUren();
  if (t.volgend) $("lesuur").value = t.volgend.nr;
  verouderd();

  $("dag").onchange = $("duur").onchange = vulUren;
  $("zoekformulier").addEventListener("input", verouderd);
  $("zoekformulier").addEventListener("submit", (e) => {
    e.preventDefault();
    const a = Number($("aantal").value), goed = Number.isInteger(a) && a >= 1 && a <= 60;
    $("fout-aantal").textContent = goed ? "" : "Vul een heel getal in van 1 tot 60.";
    $("aantal").setAttribute("aria-invalid", String(!goed));
    if (!goed) { verouderd(); $("aantal").focus(); return; }
    toonResultaat({ dag: +$("dag").value, nr: +$("lesuur").value, duur: +$("duur").value, aantal: a, soort: $("soort").value });
    $("resultaat").focus({ preventScroll: true });
    if (window.innerWidth < 900) $("resultaat").scrollIntoView({ block: "start" });
  });
  $("tab-zoek").onclick = () => kiesTab(false);
  $("tab-lokaal").onclick = () => kiesTab(true);
  $("lokaal").onchange = $("lokaaldag").onchange = toonLokaal;
  setInterval(() => { if (!$("deel-lokaal").hidden) toonLokaal(); }, 30000);

  // Link van de QR-code: lokaalzoeker.html?lokaal=B101
  const gevraagd = new URLSearchParams(location.search).get("lokaal");
  if (gevraagd) {
    const l = LOKALEN.find((x) => x.naam.toLowerCase() === gevraagd.trim().toLowerCase());
    if (l) { $("lokaal").value = l.naam; kiesTab(true); }
  }
})();
