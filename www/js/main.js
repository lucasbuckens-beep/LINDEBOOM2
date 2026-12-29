/* =====================================================================
   GEDEELDE GEGEVENS: menu, contactgegevens en voettekst van elke pagina.
   Vervang alleen tekst tussen de aanhalingstekens.

   NIEUWE PAGINA?
   1. Kopieer een bestaande pagina, bijvoorbeeld over-ons.html naar nieuws.html.
   2. Pas in de kopie <title> en de teksten aan.
   3. Voeg hieronder bij MENU een regel toe. De pagina staat dan meteen in
      het menu van elke pagina.
   ===================================================================== */
const MENU = [
  { tekst: "Home",         pagina: "index.html" },
  { tekst: "Ons aanbod",   pagina: "aanbod.html" },
  { tekst: "Over ons",     pagina: "over-ons.html" },
  { tekst: "Contact",      pagina: "contact.html" },
  { tekst: "Lokaalzoeker", pagina: "lokaalzoeker.html" },
];

const SITE = {
  naam:          "De Lindenboom",
  onderNaam:     "Scholengemeenschap Gent",
  volledigeNaam: "Scholengemeenschap De Lindenboom vzw",
  onderschrift:  "Kleuter-, lager en secundair onderwijs in Gent",
  /* Makers van de website: onderaan elke pagina */
  makers: "Website gemaakt door Lucas, Zoë en Aitor voor een studieopdracht.",

  /* Contactgegevens (fictief): verschijnen in de voettekst en op Contact */
  contact: [
    "Voorbeeldstraat 1",
    "9000 Gent",
    "09 000 00 00",
    "info@delindenboom.example",
  ],
  logo:          "images/logo-lindenboom.png",
  balk:          "Dit is een fictieve school, gemaakt voor een studieopdracht.",
  slot:          "De Lindenboom is een fictieve school. Namen, aanbod, uren en contactgegevens zijn verzonnen.",
  smartschool:   "Demo: deze fictieve school heeft geen Smartschool-link.",
};

/* ---------- Kop, menu, voettekst en Smartschool-melding ---------- */
(() => {
  const huidige = location.pathname.split("/").pop() || "index.html";
  const links = MENU.map(({ tekst, pagina }) =>
    `<a href="${pagina}"${pagina === huidige ? ' aria-current="page"' : ""}>${tekst}</a>`).join("");

  document.getElementById("kop").innerHTML = `<div class="binnen">
    <a class="merk" href="index.html"><img src="${SITE.logo}" alt="" width="182" height="242"><span>${SITE.naam}<small>${SITE.onderNaam}</small></span></a>
    <button type="button" class="menuknop" id="menuknop" aria-expanded="false" aria-controls="menu"><span class="streepjes" aria-hidden="true"></span><span id="menutekst">Menu</span></button>
    <nav class="menu" id="menu" aria-label="Hoofdmenu">${links}<button type="button" data-smartschool>Smartschool</button></nav></div>`;
  document.getElementById("kop").insertAdjacentHTML("beforebegin", `<p class="balk">${SITE.balk}</p>`);

  document.getElementById("voet").innerHTML = `<div class="binnen">
    <div><strong>${SITE.volledigeNaam}</strong><br>${SITE.onderschrift}</div>
    <address>${SITE.contact.join("<br>")}</address>
    <nav aria-label="Voettekst">${links}</nav>
    <p>${SITE.slot}<br>${SITE.makers}</p></div>`;
  document.getElementById("voet").insertAdjacentHTML("afterend", '<div class="melding" id="melding" role="status"></div>');

  /* Contactgegevens op de pagina Contact */
  const adres = document.getElementById("adres");
  if (adres) adres.innerHTML = SITE.contact.join("<br>");

  /* Foto bovenaan de pagina: ontbreekt het bestand, dan blijft de tekening staan */
  document.querySelectorAll("img.foto").forEach((foto) => {
    if (foto.complete && !foto.naturalWidth) foto.remove();
    else foto.addEventListener("error", () => foto.remove());
  });

  /* Hamburgermenu op smartphone */
  const knop = document.getElementById("menuknop");
  const menu = document.getElementById("menu");
  const zetMenu = (open) => {
    menu.classList.toggle("is-open", open);
    knop.setAttribute("aria-expanded", open);
    document.getElementById("menutekst").textContent = open ? "Sluiten" : "Menu";
  };
  knop.addEventListener("click", () => zetMenu(!menu.classList.contains("is-open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a, button")) zetMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { zetMenu(false); knop.focus(); }
  });

  /* Smartschool-knoppen: er is geen echte link, dus een eerlijke melding */
  let klok;
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-smartschool]")) return;
    const melding = document.getElementById("melding");
    melding.textContent = SITE.smartschool;
    clearTimeout(klok);
    klok = setTimeout(() => { melding.textContent = ""; }, 6000);
  });
})();

/* ---------- Contactformulier: controleert de velden, verstuurt en bewaart niets ---------- */
(() => {
  const form = document.getElementById("formulier");
  if (!form) return; // alleen op contact.html
  const klaar = document.getElementById("klaar");
  const fouten = {
    naam: "Vul je naam in.",
    email: "Vul je e-mailadres in.",
    school: "Kies een school.",
    onderwerp: "Kies een onderwerp.",
    bericht: "Schrijf je bericht.",
  };
  const zetFout = (id, tekst) => {
    const veld = document.getElementById(id);
    if (tekst) veld.setAttribute("aria-invalid", "true"); else veld.removeAttribute("aria-invalid");
    document.getElementById(id + "-mis").textContent = tekst;
  };

  /* Een link zoals contact.html?school=Kleuter&onderwerp=Inschrijven kiest al de juiste waarde */
  const keuze = new URLSearchParams(location.search);
  for (const id of ["school", "onderwerp"]) {
    const optie = [...form[id].options].find((o) => o.value && o.value === keuze.get(id));
    if (optie) optie.selected = true;
  }

  form.addEventListener("input", (e) => { zetFout(e.target.id, ""); klaar.textContent = ""; });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    klaar.textContent = "";
    let eerste;
    for (const id in fouten) {
      const waarde = form[id].value.trim();
      let mis = waarde ? "" : fouten[id];
      if (id === "email" && waarde && !/^\S+@\S+\.\S+$/.test(waarde)) mis = "Dit e-mailadres klopt niet. Voorbeeld: naam@voorbeeld.be";
      zetFout(id, mis);
      if (mis && !eerste) eerste = form[id];
    }
    if (eerste) { eerste.focus(); return; }
    form.reset();
    klaar.textContent = "Demo: je bericht is niet verstuurd.";
  });

  document.getElementById("verstuur").disabled = false;
})();
