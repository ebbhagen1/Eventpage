// ==========================================================================
// EVENEMANGSDATA I VÄSTERBOTTEN, KARTA & ANMÄLNINGSFORMULÄR — events.js
// ==========================================================================

const EVENTS_VB = [
  {
    id: "umea-film-samtal",
    title: "Kvällsvisning & Samtal om Norrländsk Dokumentär",
    date: "2026-12-04",
    time: "18:30 – 21:00",
    municipality: "Umeå",
    venue: "Väven, Umeå",
    address: "Storgatan 46A, 903 26 Umeå",
    image: "illustration-film.svg",
    imageAlt: "Illustration av en filmvisning i ett varmt upplyst rum",
    lat: 63.8258,
    lng: 20.263,
    organizer: "Västerbottens Filmförening",
    description:
      "Visning av kortfilmer producerade i norra Sverige följt av ett öppet samtal om plats, ljus och berättartempo."
  },
  {
    id: "skelleftea-design-kvall",
    title: "Industriell Form & Träarkitektur i Norr",
    date: "2026-12-10",
    time: "17:30 – 19:45",
    municipality: "Skellefteå",
    venue: "Sara kulturhus, Skellefteå",
    address: "Trädgårdsgatan 7, 931 31 Skellefteå",
    image: "illustration-arkitektur.svg",
    imageAlt: "Illustration av ett kulturhus i trä bland skogsklädda kullar",
    lat: 64.7507,
    lng: 20.9528,
    organizer: "Skellefteå Arkitektur & Form",
    description:
      "En kväll om modern träkonstruktion, akustik i offentliga rum och hur lokala material präglar framtidens miljöer."
  },
  {
    id: "robertsfors-bruk-vandring",
    title: "Fackelljusvandring & Historiskt Samtal",
    date: "2026-12-15",
    time: "19:00 – 21:00",
    municipality: "Robertsfors",
    venue: "Robertsfors Bruk, Robertsfors",
    address: "Bruksgatan 1, 915 31 Robertsfors",
    image: "illustration-bruk.svg",
    imageAlt: "Illustration av en historisk bruksmiljö med ett varmt lyktsken",
    lat: 64.1924,
    lng: 20.8511,
    organizer: "Kulturföreningen Bruket",
    description:
      "Guidad kvällsvandring genom bruksmiljön med fokus på industrihistoria, lokal gemenskap och vinterstämning."
  },
  {
    id: "vindeln-skogsforum",
    title: "Vinterforum: Friluftsliv, Karta & Beredskap",
    date: "2026-12-19",
    time: "13:00 – 16:00",
    municipality: "Vindeln",
    venue: "Vindelns Folkets Hus, Vindeln",
    address: "Storgatan 18, 922 31 Vindeln",
    image: "illustration-skog.svg",
    imageAlt: "Illustration av tallskog och berg i ett vinterlandskap",
    lat: 64.2016,
    lng: 19.7219,
    organizer: "Västerbottens Frilufts- & Samtalsnätverk",
    description:
      "Praktisk workshop och samtal om navigation i vinterlandskap, planering av dagsturer och lokal samverkan."
  }
];

const state = {
  filter: "alla",
  selectedEventId: EVENTS_VB[0].id,
  map: null,
  markers: []
};

const gridEl = document.getElementById("events-grid");
const selectEl = document.getElementById("event-select");
const formEl = document.getElementById("registration-form");
const statusEl = document.getElementById("form-status");
const mapTitleEl = document.getElementById("map-active-title");
const mapCoordsEl = document.getElementById("map-coords");
const mapAddressEl = document.getElementById("map-address");
const externalMapLinkEl = document.getElementById("external-maps-link");

function renderEventSelect() {
  selectEl.innerHTML = EVENTS_VB.map(
    (ev) => `<option value="${ev.id}">${ev.title} (${ev.municipality}, ${ev.date})</option>`
  ).join("");
  selectEl.value = state.selectedEventId;
}

function renderEvents() {
  const filtered =
    state.filter === "alla"
      ? EVENTS_VB
      : EVENTS_VB.filter((ev) => ev.municipality === state.filter);

  gridEl.innerHTML = filtered
    .map(
      (ev) => `
      <article id="${ev.id}" class="cinema-panel event-card" data-event-id="${ev.id}">
        <img class="event-card-image" src="${ev.image}" alt="${ev.imageAlt}" width="720" height="480" loading="lazy" />
        <div>
          <div style="display: flex; justify-content: space-between; gap: 0.75rem; align-items: center; margin-bottom: 0.85rem;">
            <span class="cinema-badge-warm">${ev.municipality}</span>
            <span class="cinema-label cinema-nums">${ev.date}</span>
          </div>

          <h3 class="cinema-subtitle">${ev.title}</h3>

          <p class="cinema-copy" style="margin-top: 0.85rem;">
            ${ev.description}
          </p>

          <ul class="event-meta-list" style="margin-top: 1.1rem;">
            <li><strong>Tid:</strong> <span class="cinema-nums">${ev.time}</span></li>
            <li><strong>Plats:</strong> ${ev.venue} (${ev.address})</li>
            <li><strong>Arrangör:</strong> ${ev.organizer}</li>
          </ul>
        </div>

        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem;">
          <button type="button" class="cinema-link cinema-label" data-locate-id="${ev.id}">
            Visa på karta &rarr;
          </button>

          <button type="button" class="v2-wirebtn cinema-label" data-select-id="${ev.id}">
            Anmäl dig
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function syncEventSelection(eventId, scrollToTarget = null) {
  const ev = EVENTS_VB.find((item) => item.id === eventId) || EVENTS_VB[0];
  state.selectedEventId = ev.id;
  selectEl.value = ev.id;

  mapTitleEl.textContent = ev.venue;
  mapCoordsEl.textContent = `${ev.lat.toFixed(4)}° N, ${ev.lng.toFixed(4)}° E`;
  mapAddressEl.textContent = `${ev.address} — Arrangör: ${ev.organizer}`;
  externalMapLinkEl.href = `https://www.google.com/maps/search/?api=1&query=${ev.lat},${ev.lng}`;

  if (state.map && window.google?.maps) {
    state.map.panTo({ lat: ev.lat, lng: ev.lng });
    state.map.setZoom(12);
  }

  if (scrollToTarget) {
    document.getElementById(scrollToTarget)?.scrollIntoView({ behavior: "smooth" });
  }
}

function initGoogleMap() {
  const mapContainer = document.getElementById("google-map");
  const fallbackEl = document.getElementById("map-fallback");
  const firstEvent = EVENTS_VB.find((e) => e.id === state.selectedEventId) || EVENTS_VB[0];

  if (!window.google?.maps) {
    if (fallbackEl) fallbackEl.hidden = false;
    return;
  }

  if (fallbackEl) fallbackEl.hidden = true;

  state.map = new window.google.maps.Map(mapContainer, {
    center: { lat: firstEvent.lat, lng: firstEvent.lng },
    zoom: 9,
    mapTypeControl: false,
    streetViewControl: false
  });

  state.markers = EVENTS_VB.map((ev) => {
    const marker = new window.google.maps.Marker({
      position: { lat: ev.lat, lng: ev.lng },
      map: state.map,
      title: `${ev.title} — ${ev.venue}`
    });

    marker.addListener("click", () => {
      syncEventSelection(ev.id);
    });

    return marker;
  });
}

function loadGoogleMapsScriptIfConfigured() {
  const apiKey = (window.GOOGLE_MAPS_API_KEY || "").trim();
  if (!apiKey) {
    initGoogleMap();
    return;
  }

  window.initVbGoogleMap = initGoogleMap;
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&callback=initVbGoogleMap`;
  script.async = true;
  script.defer = true;
  script.onerror = () => initGoogleMap();
  document.head.appendChild(script);
}

// Filterknappar
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.filter = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderEvents();
  });
});

// Klick på "Visa på karta" eller "Anmäl dig" i korten
gridEl.addEventListener("click", (e) => {
  const locateBtn = e.target.closest("[data-locate-id]");
  if (locateBtn) {
    syncEventSelection(locateBtn.dataset.locateId, "karta");
    return;
  }

  const selectBtn = e.target.closest("[data-select-id]");
  if (selectBtn) {
    syncEventSelection(selectBtn.dataset.selectId, "anmalan");
    document.getElementById("full-name")?.focus();
  }
});

// Synka karta när dropdown i formuläret ändras
selectEl.addEventListener("change", (e) => {
  syncEventSelection(e.target.value);
});

// Hantera anmälningsformulär
formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullName = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email-input").value.trim();
  const spots = Number(document.getElementById("spots-input").value);
  const ev = EVENTS_VB.find((item) => item.id === selectEl.value) || EVENTS_VB[0];

  if (!fullName || !email || !email.includes("@") || spots < 1) {
    statusEl.hidden = false;
    statusEl.textContent = "Kontrollera att namn, giltig e-postadress och antal platser är ifyllda.";
    return;
  }

  const registration = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    eventId: ev.id,
    eventTitle: ev.title,
    municipality: ev.municipality,
    fullName,
    email,
    spots,
    createdAt: new Date().toISOString()
  };

  const saved = JSON.parse(localStorage.getItem("vb_registrations") || "[]");
  saved.push(registration);
  localStorage.setItem("vb_registrations", JSON.stringify(saved));

  statusEl.hidden = false;
  statusEl.textContent = `Anmälan registrerad för ${fullName} (${spots} ${spots === 1 ? "plats" : "platser"}) till "${ev.title}" i ${ev.municipality}.`;
  formEl.reset();
  selectEl.value = ev.id;
});

// Initiering
renderEventSelect();
renderEvents();
syncEventSelection(state.selectedEventId);
loadGoogleMapsScriptIfConfigured();