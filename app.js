let currentLanguage = localStorage.getItem('gigtrak_lang') || 'en';
let currentTheme = localStorage.getItem('gigtrak_theme') || 'dark';
let currentArtistDetails = null;
let userCityName = "Barcelona"; // Ciutat per defecte

const translations = {
  ca: {
    page_title: "Gigtrak — Descobreix Artistes i Concerts en Directe",
    nav_home: "Inici", nav_trends: "Tendències", trending_subtitle: "Descobreix els millors artistes amb concerts confirmats.",
    hero_badge: "Descobreix Música en Directe", hero_title_1: "Cerca qualsevol artista i troba els seus", hero_title_2: "concerts",
    search_placeholder: "Escriu un grup o artista (ex: Queen, Bad Bunny, Coldplay)...", search_btn: "Cercar",
    row_location: "PRÒXIMS CONCERTS A", row_top_world: "🔥 Més escoltats al món",
    back_btn: "← Tornar a la cerca", bio_title: "Biografia Oficial", read_more: "Llegir més", read_less: "Llegir menys",
    discography_title: "Discografia Principal", concerts_title: "Pròxims Concerts en Directe", concerts_desc: "Esdeveniments confirmats.",
    listen_spotify: "Escolta a Spotify 🎧", searching: "Carregant dades de", not_found: "No s'ha trobat cap artista amb aquest nom.",
    no_concerts: "No s'han trobat pròxims concerts registrats per aquest artista."
  },
  es: {
    page_title: "Gigtrak — Descubre Artistas y Conciertos en Vivo",
    nav_home: "Inicio", nav_trends: "Tendencias", trending_subtitle: "Descubre los mejores artistas con conciertos confirmados.",
    hero_badge: "Descubre Música en Vivo", hero_title_1: "Busca cualquier artista y encuentra sus", hero_title_2: "conciertos",
    search_placeholder: "Escribe un grupo o artista (ej: Queen, Bad Bunny)...", search_btn: "Buscar",
    row_location: "PRÓXIMOS CONCIERTOS EN", row_top_world: "🔥 Más escuchados en el mundo",
    back_btn: "← Volver a la búsqueda", bio_title: "Biografía Oficial", read_more: "Leer más", read_less: "Leer menos",
    discography_title: "Discografía Principal", concerts_title: "Próximos Conciertos en Vivo", concerts_desc: "Eventos confirmados.",
    listen_spotify: "Escuchar en Spotify 🎧", searching: "Cargando datos de", not_found: "No se ha encontrado ningún artista.",
    no_concerts: "No se han encontrado próximos conciertos registrados."
  },
  en: {
    page_title: "Gigtrak — Discover Artists and Live Concerts",
    nav_home: "Home", nav_trends: "Trending", trending_subtitle: "Discover top performing artists with confirmed live dates.",
    hero_badge: "Discover Live Music", hero_title_1: "Search any artist and find their", hero_title_2: "concerts",
    search_placeholder: "Type an artist or group (e.g. Queen, Bad Bunny)...", search_btn: "Search",
    row_location: "UPCOMING CONCERTS IN", row_top_world: "🔥 Most Listened Worldwide",
    back_btn: "← Back to discovery", bio_title: "Official Biography", read_more: "Read more", read_less: "Read less",
    discography_title: "Main Discography", concerts_title: "Upcoming Live Concerts", concerts_desc: "Confirmed events.",
    listen_spotify: "Listen on Spotify 🎧", searching: "Loading live data for", not_found: "No artist found with that name.",
    no_concerts: "No upcoming concerts recorded for this artist."
  },
  fr: {
    page_title: "Gigtrak — Découvrez des artistes et des concerts en direct",
    nav_home: "Accueil", nav_trends: "Tendances", trending_subtitle: "Découvrez les meilleurs artistes avec des dates confirmées.",
    hero_badge: "Découvrez la musique en direct", hero_title_1: "Cherchez un artiste et trouvez ses", hero_title_2: "concerts",
    search_placeholder: "Rechercher un artiste (ex: Daft Punk, Coldplay)...", search_btn: "Chercher",
    row_location: "PROCHAINS CONCERTS À", row_top_world: "🔥 Les plus écoutés dans le monde",
    back_btn: "← Retour à la recherche", bio_title: "Biographie Officielle", read_more: "Lire la suite", read_less: "Réduire",
    discography_title: "Discographie Principale", concerts_title: "Prochains Concerts en Direct", concerts_desc: "Événements confirmés.",
    listen_spotify: "Écouter sur Spotify 🎧", searching: "Chargement des données pour", not_found: "Aucun artiste trouvé.",
    no_concerts: "Aucun concert à venir enregistré."
  },
  de: {
    page_title: "Gigtrak — Entdecken Sie Künstler und Live-Konzerte",
    nav_home: "Startseite", nav_trends: "Trends", trending_subtitle: "Entdecken Sie Top-Künstler mit bestätigten Terminen.",
    hero_badge: "Live-Musik entdecken", hero_title_1: "Suchen Sie einen Künstler und finden Sie", hero_title_2: "Konzerte",
    search_placeholder: "Künstler oder Gruppe suchen...", search_btn: "Suchen",
    row_location: "KOMMENDE KONZERTE IN", row_top_world: "🔥 Weltweit am meisten gehört",
    back_btn: "← Zurück zur Suche", bio_title: "Offizielle Biografie", read_more: "Mehr lesen", read_less: "Weniger anzeigen",
    discography_title: "Hauptdiskografie", concerts_title: "Kommende Live-Konzerte", concerts_desc: "Bestätigte Events.",
    listen_spotify: "Auf Spotify hören 🎧", searching: "Daten werden geladen für", not_found: "Kein Künstler gefunden.",
    no_concerts: "Keine kommenden Konzerte bekannt."
  },
  it: {
    page_title: "Gigtrak — Scopri artisti e concerti dal vivo",
    nav_home: "Home", nav_trends: "Tendenze", trending_subtitle: "Scopri i migliori artisti con concerti confermati.",
    hero_badge: "Scopri la musica dal vivo", hero_title_1: "Cerca un artista e trova i suoi", hero_title_2: "concerti",
    search_placeholder: "Cerca un artista o gruppo...", search_btn: "Cerca",
    row_location: "PROSSIMI CONCERTI A", row_top_world: "🔥 Più ascoltati al mondo",
    back_btn: "← Torna alla ricerca", bio_title: "Biografia Ufficiale", read_more: "Leggi di più", read_less: "Mostra meno",
    discography_title: "Discografia Principale", concerts_title: "Prossimi Concerti dal Vivo", concerts_desc: "Eventi confermati.",
    listen_spotify: "Ascolta su Spotify 🎧", searching: "Caricamento dati per", not_found: "Nessun artista trovato.",
    no_concerts: "Nessun prossimo concerto registrato."
  }
};

const featuredLists = {
  local: [
    { name: "Rosalía", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Rosal%C3%ADa_Motomami_Tour_Madrid_2022.jpg/400px-Rosal%C3%ADa_Motomami_Tour_Madrid_2022.jpg" },
    { name: "Bad Bunny", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400" },
    { name: "Aitana", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400" },
    { name: "Quevedo", img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400" },
    { name: "C. Tangana", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400" },
    { name: "Oques Grasses", img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400" }
  ],
  world: [
    { name: "Coldplay", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Coldplay_-_Rose_Bowl_08-21-2016_%2829131666686%29.jpg/400px-Coldplay_-_Rose_Bowl_08-21-2016_%2829131666686%29.jpg" },
    { name: "The Weeknd", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/The_Weeknd_NRJ_Music_Awards_2017.jpg/400px-The_Weeknd_NRJ_Music_Awards_2017.jpg" },
    { name: "Taylor Swift", img: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400" },
    { name: "Dua Lipa", img: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400" },
    { name: "Billie Eilish", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400" },
    { name: "AC/DC", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/ACDC_in_Tacoma_2008.jpg/400px-ACDC_in_Tacoma_2008.jpg" }
  ]
};

function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('gigtrak_theme', theme);
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
    document.getElementById('themeIcon').textContent = '🌙';
  } else {
    document.documentElement.classList.remove('dark');
    document.getElementById('themeIcon').textContent = '☀️';
  }
}
document.getElementById('themeToggle').addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark'));

async function updateLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('gigtrak_lang', lang);
  document.getElementById('langSelect').value = lang;

  // Actualitza el títol de la pestanya
  if (translations[lang] && translations[lang].page_title) {
    document.title = translations[lang].page_title;
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.getElementById('artistInput').placeholder = translations[lang].search_placeholder;

  if (currentArtistDetails) {
    const wikiData = await GigtrakAPI.getWikiData(currentArtistDetails.relations, currentLanguage);
    setupBioText(wikiData.bio);
  }
}
document.getElementById('langSelect').addEventListener('change', (e) => updateLanguage(e.target.value));

function showView(viewId) {
  ['homeView', 'trendingView', 'artistProfileView', 'statusContainer'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById(viewId).classList.remove('hidden');
}

document.getElementById('navHome').addEventListener('click', () => showView('homeView'));
document.getElementById('homeLogo').addEventListener('click', () => showView('homeView'));
document.getElementById('navTrends').addEventListener('click', () => showView('trendingView'));

function renderArtistCard(containerId, artistData) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const card = document.createElement('div');
  card.className = "min-w-[150px] max-w-[150px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl cursor-pointer hover:scale-105 transition duration-200 flex-shrink-0 space-y-2 shadow-sm";
  card.innerHTML = `
    <div class="w-full aspect-square rounded-xl bg-slate-200 dark:bg-slate-800 overflow-hidden relative">
      <img src="${artistData.img}" alt="${artistData.name}" class="w-full h-full object-cover">
    </div>
    <h4 class="font-bold text-xs text-slate-900 dark:text-white truncate">${artistData.name}</h4>
  `;

  card.addEventListener('click', () => executeSearch(artistData.name));
  container.appendChild(card);
}

async function initCarousels() {
  const location = await GigtrakAPI.getUserLocation();
  userCityName = location.city;

  document.getElementById('userCity').textContent = userCityName;
  document.getElementById('userCityTrend').textContent = userCityName;

  document.getElementById('homeLocalCarousel').innerHTML = '';
  document.getElementById('trendLocalCarousel').innerHTML = '';
  document.getElementById('trendWorldCarousel').innerHTML = '';

  featuredLists.local.forEach(item => renderArtistCard('homeLocalCarousel', item));
  featuredLists.local.forEach(item => renderArtistCard('trendLocalCarousel', item));
  featuredLists.world.forEach(item => renderArtistCard('trendWorldCarousel', item));
}

document.getElementById('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('artistInput').value.trim();
  if (q) executeSearch(q);
});

async function executeSearch(query) {
  showView('statusContainer');
  document.getElementById('statusMessage').textContent = `${translations[currentLanguage].searching} "${query}"...`;

  try {
    const artist = await GigtrakAPI.searchArtist(query);
    const details = await GigtrakAPI.getArtistDetails(artist.id);
    currentArtistDetails = details;

    const wikiData = await GigtrakAPI.getWikiData(details.relations, currentLanguage);
    const concerts = await GigtrakAPI.getArtistConcerts(artist.name);

    renderArtistProfile(details, wikiData, concerts);
    showView('artistProfileView');
  } catch (err) {
    console.error("Search error:", err);
    document.getElementById('statusMessage').textContent = translations[currentLanguage].not_found;
  }
}

function setupBioText(bioText) {
  const bioContainer = document.getElementById('artistBio');
  if (!bioText) {
    bioContainer.textContent = "No biography available in this language.";
    return;
  }

  const maxLength = 280;
  if (bioText.length <= maxLength) {
    bioContainer.textContent = bioText;
  } else {
    const shortText = bioText.substring(0, maxLength) + "...";
    bioContainer.innerHTML = `
      <span>${shortText}</span>
      <button id="toggleBioBtn" class="ml-2 text-xs font-bold text-indigo-500 hover:underline">${translations[currentLanguage].read_more}</button>
    `;

    let expanded = false;
    document.getElementById('toggleBioBtn').addEventListener('click', () => {
      expanded = !expanded;
      if (expanded) {
        bioContainer.innerHTML = `${bioText} <button id="toggleBioBtn" class="ml-2 text-xs font-bold text-indigo-500 hover:underline">${translations[currentLanguage].read_less}</button>`;
      } else {
        bioContainer.innerHTML = `${shortText} <button id="toggleBioBtn" class="ml-2 text-xs font-bold text-indigo-500 hover:underline">${translations[currentLanguage].read_more}</button>`;
      }
      setupBioToggleListener(bioText, shortText);
    });
  }
}

function setupBioToggleListener(fullText, shortText) {
  let expanded = false;
  const btn = document.getElementById('toggleBioBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    expanded = !expanded;
    const bioContainer = document.getElementById('artistBio');
    if (expanded) {
      bioContainer.innerHTML = `${fullText} <button id="toggleBioBtn" class="ml-2 text-xs font-bold text-indigo-500 hover:underline">${translations[currentLanguage].read_less}</button>`;
    } else {
      bioContainer.innerHTML = `${shortText} <button id="toggleBioBtn" class="ml-2 text-xs font-bold text-indigo-500 hover:underline">${translations[currentLanguage].read_more}</button>`;
    }
    setupBioToggleListener(fullText, shortText);
  });
}

function renderArtistProfile(artist, wikiData, concertsData) {
  document.getElementById('artistName').textContent = artist.name;
  document.getElementById('artistType').textContent = artist.type || "Artist";
  document.getElementById('artistCountry').textContent = artist.area ? artist.area.name : "Global";

  setupBioText(wikiData.bio);

  const imgContainer = document.getElementById('artistImgContainer');
  imgContainer.innerHTML = wikiData.image 
    ? `<img src="${wikiData.image}" class="w-full h-full object-cover">`
    : `<span class="text-5xl font-black text-slate-500">${artist.name.charAt(0)}</span>`;

  // Discografia
  const albumGrid = document.getElementById('albumGrid');
  albumGrid.innerHTML = '';
  if (artist['release-groups']) {
    const albums = artist['release-groups'].filter(rg => rg['primary-type'] === 'Album').slice(0, 6);
    albums.forEach(album => {
      const year = album['first-release-date'] ? album['first-release-date'].split('-')[0] : 'N/A';
      const coverUrl = GigtrakAPI.getAlbumCoverUrl(album.id);
      const spotifyUrl = `https://open.spotify.com/search/${encodeURIComponent(artist.name + " " + album.title)}`;

      albumGrid.innerHTML += `
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl flex flex-col justify-between space-y-2 shadow-sm">
          <div class="space-y-2">
            <div class="w-full aspect-square bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden flex items-center justify-center">
              <img src="${coverUrl}" alt="${album.title}" class="w-full h-full object-cover" onerror="this.onerror=null; this.parentNode.innerHTML='<span class=\'p-2 text-center text-slate-500 text-[10px]\'>No cover</span>';">
            </div>
            <p class="font-bold text-xs text-slate-900 dark:text-slate-200 truncate">${album.title}</p>
            <p class="text-[10px] font-semibold text-slate-500">${year}</p>
          </div>
          <a href="${spotifyUrl}" target="_blank" class="block text-center bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold py-1.5 rounded-lg transition">Spotify 🎧</a>
        </div>`;
    });
  }

  // Concerts
  const concertsGrid = document.getElementById('concertsGrid');
  concertsGrid.innerHTML = '';
  if (!concertsData.events || concertsData.events.length === 0) {
    concertsGrid.innerHTML = `<p class="text-sm text-slate-500 font-medium">${translations[currentLanguage].no_concerts}</p>`;
  } else {
    concertsData.events.forEach(ev => {
      concertsGrid.innerHTML += `
        <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex flex-col justify-between space-y-3 shadow-lg">
          <span class="text-xs font-extrabold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800/50 px-3 py-1 rounded-lg w-fit">${ev.dates?.start?.localDate || 'Date TBD'}</span>
          <h4 class="font-bold text-slate-900 dark:text-white text-lg leading-snug">${ev.name}</h4>
        </div>`;
    });
  }
}

document.getElementById('backBtn').addEventListener('click', () => showView('homeView'));

// Inicialització
applyTheme(currentTheme);
updateLanguage(currentLanguage);
initCarousels();