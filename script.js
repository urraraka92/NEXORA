
/* =========================================
   NEXORA - JAVASCRIPT
   Catalogue YouTube + fonctions du site
========================================= */

const STORAGE_KEY = "nexora_demo_v2";

/* =========================================
   CONFIGURATION YOUTUBE API
========================================= */

// Remplace cette valeur par ta clé API YouTube Data API v3.
const YOUTUBE_API_KEY = "COLLE_TA_CLE_API_ICI";

const YOUTUBE_API_URL = "https://www.googleapis.com/youtube/v3";

let apiVideos = [];

const youtubeCategories = [
  { query: "clips musicaux officiels populaires", category: "Musique" },
  { query: "gaming jeux vidéo populaires", category: "Gaming" },
  { query: "sport highlights populaires", category: "Sport" },
  { query: "science éducation expériences", category: "Éducation" },
  { query: "humour divertissement populaire", category: "Humour" },
  { query: "technologie nouveautés populaires", category: "Technologie" },
  { query: "voyage lifestyle populaires", category: "Lifestyle" }
];

/* =========================================
   CATALOGUE DE VIDÉOS YOUTUBE
========================================= */

const sampleVideos = [
  {
    id: "yt1",
    youtubeId: "Rsxao9ptdmI",
    title: "Beating 5 Scam Arcade Games with Science",
    creator: "Mark Rober",
    category: "Éducation",
    views: 0,
    duration: "YouTube",
    symbol: "🔬",
    description: "Une expérience scientifique et des robots impressionnants.",
    likes: 0
  },
  {
    id: "yt2",
    youtubeId: "6bH9Qb_feRY",
    title: "High Speed Sports Battle",
    creator: "Dude Perfect",
    category: "Sport",
    views: 0,
    duration: "YouTube",
    symbol: "🏀",
    description: "Des défis et des performances sportives.",
    likes: 0
  },
  {
    id: "yt3",
    youtubeId: "F8UFGu2M2gM",
    title: "How simple ideas lead to scientific discoveries",
    creator: "TED-Ed",
    category: "Éducation",
    views: 0,
    duration: "YouTube",
    symbol: "💡",
    description: "Des idées simples qui peuvent mener à de grandes découvertes.",
    likes: 0
  },
  {
    id: "yt4",
    youtubeId: "p4pWafuvdrY",
    title: "How do ocean currents work?",
    creator: "TED-Ed",
    category: "Éducation",
    views: 0,
    duration: "YouTube",
    symbol: "🌊",
    description: "Découvre le fonctionnement des courants océaniques.",
    likes: 0
  },
  {
    id: "yt5",
    youtubeId: "XqZsoesa55w",
    title: "Baby Shark Dance",
    creator: "Pinkfong",
    category: "Musique",
    views: 0,
    duration: "YouTube",
    symbol: "🎵",
    description: "Une chanson très connue de Pinkfong.",
    likes: 0
  },
  {
    id: "yt6",
    youtubeId: "kJQP7kiw5Fk",
    title: "Luis Fonsi - Despacito",
    creator: "Luis Fonsi",
    category: "Musique",
    views: 0,
    duration: "YouTube",
    symbol: "🎶",
    description: "Le clip officiel de Despacito.",
    likes: 0
  },
  {
    id: "yt7",
    youtubeId: "JGwWNGJdvx8",
    title: "Ed Sheeran - Shape of You",
    creator: "Ed Sheeran",
    category: "Musique",
    views: 0,
    duration: "YouTube",
    symbol: "🎤",
    description: "Le clip officiel de Shape of You.",
    likes: 0
  },
  {
    id: "yt8",
    youtubeId: "9bZkp7q19f0",
    title: "PSY - GANGNAM STYLE",
    creator: "officialpsy",
    category: "Musique",
    views: 0,
    duration: "YouTube",
    symbol: "🎵",
    description: "Le clip officiel de Gangnam Style.",
    likes: 0
  },
  {
    id: "yt9",
    youtubeId: "OPf0YbXqDm0",
    title: "Mark Ronson - Uptown Funk",
    creator: "Mark Ronson",
    category: "Musique",
    views: 0,
    duration: "YouTube",
    symbol: "🎧",
    description: "Le clip officiel d'Uptown Funk.",
    likes: 0
  },
  {
    id: "yt10",
    youtubeId: "F4tHL8reNCs",
    title: "Johny Johny Yes Papa",
    creator: "LooLoo Kids",
    category: "Musique",
    views: 0,
    duration: "YouTube",
    symbol: "🎼",
    description: "Une chanson animée.",
    likes: 0
  },
  {
    id: "yt11",
    youtubeId: "l4WNrvVjiTw",
    title: "Bath Song",
    creator: "CoComelon",
    category: "Musique",
    views: 0,
    duration: "YouTube",
    symbol: "🎵",
    description: "Une chanson animée de CoComelon.",
    likes: 0
  },
  {
    id: "yt12",
    youtubeId: "dMH0bHeiRNg",
    title: "Evolution of Dance",
    creator: "Evolution of Dance",
    category: "Humour",
    views: 0,
    duration: "YouTube",
    symbol: "💃",
    description: "Une vidéo de danse devenue célèbre.",
    likes: 0
  },
  {
    id: "yt13",
    youtubeId: "jNQXAC9IVRw",
    title: "Me at the zoo",
    creator: "jawed",
    category: "Lifestyle",
    views: 0,
    duration: "YouTube",
    symbol: "🦁",
    description: "Une vidéo historique de YouTube.",
    likes: 0
  },
  {
    id: "yt14",
    youtubeId: "KYniUCGPGLs",
    title: "Masha and the Bear",
    creator: "Get Movies",
    category: "Humour",
    views: 0,
    duration: "YouTube",
    symbol: "🐻",
    description: "Un épisode animé de Masha et Michka.",
    likes: 0
  },
  {
    id: "yt15",
    youtubeId: "YqeW9_5kURI",
    title: "Major Lazer & DJ Snake - Lean On",
    creator: "Major Lazer",
    category: "Musique",
    views: 0,
    duration: "YouTube",
    symbol: "🎧",
    description: "Le clip officiel de Lean On.",
    likes: 0
  }
];

/* =========================================
   CHARGEMENT DES 100 VIDÉOS YOUTUBE
========================================= */

async function youtubeRequest(endpoint, params) {
  const url = new URL(`${YOUTUBE_API_URL}/${endpoint}`);

  Object.entries({
    ...params,
    key: YOUTUBE_API_KEY
  }).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url);

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));

    throw new Error(
      error.error?.message || "Erreur de connexion à YouTube."
    );
  }

  return response.json();
}

function getCategoryFromYoutube(categoryId, fallback) {
  const categories = {
    "10": "Musique",
    "20": "Gaming",
    "17": "Sport",
    "27": "Éducation",
    "28": "Technologie",
    "24": "Humour",
    "19": "Lifestyle",
    "22": "Lifestyle",
    "23": "Humour"
  };

  return categories[categoryId] || fallback || "Autre";
}

async function loadPopularYouTubeVideos() {
  if (
    !YOUTUBE_API_KEY ||
    YOUTUBE_API_KEY === "COLLE_TA_CLE_API_ICI"
  ) {
    console.info(
      "NEXORA : ajoute une clé API YouTube pour charger les vidéos supplémentaires."
    );
    return;
  }

  try {
    showToast("Chargement des vidéos YouTube...");

    const foundVideos = new Map();

    // Recherche dans plusieurs catégories.
    for (const categoryInfo of youtubeCategories) {
      try {
        const result = await youtubeRequest("search", {
          part: "snippet",
          type: "video",
          q: categoryInfo.query,
          order: "viewCount",
          maxResults: 50,
          regionCode: "FR",
          relevanceLanguage: "fr",
          safeSearch: "strict",
          videoEmbeddable: "true"
        });

        for (const item of result.items || []) {
          const videoId = item.id?.videoId;

          if (!videoId || foundVideos.has(videoId)) {
            continue;
          }

          foundVideos.set(videoId, {
            youtubeId: videoId,
            fallbackCategory: categoryInfo.category,
            snippet: item.snippet
          });
        }
      } catch (error) {
        console.warn(
          `Recherche YouTube impossible pour ${categoryInfo.category}:`,
          error
        );
      }
    }

    const videoIds = [...foundVideos.keys()];

    if (videoIds.length === 0) {
      showToast("Aucune vidéo YouTube trouvée.");
      return;
    }

    const detailedVideos = [];

    // L'API videos.list accepte jusqu'à 50 identifiants par requête.
    for (let i = 0; i < videoIds.length; i += 50) {
      const batch = videoIds.slice(i, i + 50);

      const result = await youtubeRequest("videos", {
        part: "snippet,statistics,status",
        id: batch.join(",")
      });

      detailedVideos.push(...(result.items || []));
    }

    apiVideos = detailedVideos
      .filter(video => video.status?.embeddable !== false)
      .map(video => {
        const fallback = foundVideos.get(video.id);

        const snippet = video.snippet || fallback?.snippet || {};

        return {
          id: "youtube_" + video.id,
          youtubeId: video.id,
          title: snippet.title || "Vidéo YouTube",
          creator: snippet.channelTitle || "Créateur YouTube",
          category: getCategoryFromYoutube(
            snippet.categoryId,
            fallback?.fallbackCategory
          ),
          views: Number(video.statistics?.viewCount || 0),
          duration: "YouTube",
          symbol: "▶",
          description: snippet.description || "Vidéo YouTube.",
          likes: 0
        };
      })
      .sort((a, b) => b.views - a.views)
      .slice(0, 100);

    renderFeed();

    showToast(`${apiVideos.length} vidéos YouTube ajoutées !`);

  } catch (error) {
    console.error("Erreur YouTube API :", error);
    showToast("Impossible de charger les vidéos YouTube.");
  }
}

/* =========================================
   ÉTAT DE L'APPLICATION
========================================= */

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    return {
      users: saved?.users || [],
      currentUser: saved?.currentUser || null,
      subscriptions: saved?.subscriptions || [],
      likes: saved?.likes || [],
      comments: saved?.comments || {},
      history: saved?.history || []
    };
  } catch {
    return {
      users: [],
      currentUser: null,
      subscriptions: [],
      likes: [],
      comments: {},
      history: []
    };
  }
}

let state = loadState();

let uploadedVideos = [];
let activeCategory = "Tout";
let currentPage = "home";
let searchTerm = "";
let activeVideoId = null;
let toastTimer;

/* =========================================
   SAUVEGARDE
========================================= */

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* =========================================
   OUTILS
========================================= */

function getUser() {
  return state.users.find(
    user => user.email === state.currentUser
  ) || null;
}

function allVideos() {
  const videos = [
    ...uploadedVideos,
    ...sampleVideos,
    ...apiVideos
  ];

  const seen = new Set();

  return videos.filter(video => {
    if (!video.youtubeId) return true;

    if (seen.has(video.youtubeId)) {
      return false;
    }

    seen.add(video.youtubeId);
    return true;
  });
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0])
    .join("")
    .toUpperCase();
}

function formatViews(number) {
  if (number >= 1000000) {
    return (number / 1000000).toFixed(1) + " M vues";
  }

  if (number >= 1000) {
    return (number / 1000).toFixed(1) + " k vues";
  }

  return number + " vues";
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* =========================================
   COMPTE UTILISATEUR
========================================= */

function renderAccount() {
  const area = document.getElementById("accountArea");
  const currentUser = getUser();

  if (currentUser) {
    area.innerHTML = `
      <span class="account-name">
        ${escapeHTML(currentUser.name)}
      </span>

      <button class="avatar" id="profileAvatar">
        ${initials(currentUser.name)}
      </button>
    `;

    document.getElementById("profileAvatar").onclick = () => {
      navigate("profile");
    };

  } else {
    area.innerHTML = `
      <button class="btn btn-secondary" id="loginBtn">
        Connexion
      </button>
    `;

    document.getElementById("loginBtn").onclick = () => {
      openAuth("login");
    };
  }
}

/* =========================================
   FENÊTRES MODALES
========================================= */

function openModal(html) {
  document.getElementById("modalContent").innerHTML = html;
  document.getElementById("modalBackdrop").hidden = false;
}

function closeModal() {
  document.getElementById("modalBackdrop").hidden = true;
}

document.getElementById("modalClose").onclick = closeModal;

document.getElementById("modalBackdrop").addEventListener(
  "click",
  event => {
    if (event.target.id === "modalBackdrop") {
      closeModal();
    }
  }
);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

/* =========================================
   INSCRIPTION ET CONNEXION DE DÉMO
========================================= */

function openAuth(mode) {
  const login = mode === "login";

  openModal(`
    <h2>
      ${login ? "Bienvenue sur NEXORA" : "Créer ton compte"}
    </h2>

    <p class="sub">
      ${login
        ? "Retrouve ta communauté."
        : "Rejoins la communauté des créateurs."
      }
    </p>

    <form id="authForm">

      ${login ? "" : `
        <div class="field">
          <label>Nom de créateur</label>
          <input
            id="authName"
            required
            maxlength="35"
            placeholder="Ton nom"
          >
        </div>
      `}

      <div class="field">
        <label>Adresse e-mail</label>
        <input
          id="authEmail"
          type="email"
          required
          placeholder="toi@exemple.fr"
        >
      </div>

      <button class="btn btn-primary">
        ${login ? "Se connecter" : "Créer mon compte"}
      </button>

    </form>

    <span class="modal-link" id="switchAuth">
      ${login
        ? "Pas encore de compte ? Inscris-toi"
        : "Déjà inscrit ? Connecte-toi"
      }
    </span>

    <p class="sub" style="margin-top:15px;margin-bottom:0">
      Démonstration locale : ne saisis pas d'adresse ou d'information
      personnelle réelle. Cette connexion n'est pas une authentification sécurisée.
    </p>
  `);

  document.getElementById("switchAuth").onclick = () => {
    openAuth(login ? "signup" : "login");
  };

  document.getElementById("authForm").onsubmit = event => {
    event.preventDefault();

    const email = document
      .getElementById("authEmail")
      .value.trim()
      .toLowerCase();

    if (login) {
      const account = state.users.find(
        user => user.email === email
      );

      if (!account) {
        showToast("Compte introuvable. Inscris-toi d'abord.");
        return;
      }

      state.currentUser = email;

    } else {
      const name = document
        .getElementById("authName")
        .value.trim();

      if (state.users.some(user => user.email === email)) {
        showToast("Cette adresse possède déjà un compte.");
        return;
      }

      state.users.push({
        name,
        email
      });

      state.currentUser = email;
    }

    saveState();
    closeModal();
    renderAccount();

    showToast("Bienvenue sur NEXORA !");

    if (currentPage === "profile") {
      renderProfile();
    }
  };
}

/* =========================================
   AFFICHAGE DES VIDÉOS
========================================= */

function createVideoCard(video) {
  let thumbnail = "";

  if (video.objectUrl) {
    thumbnail = `
      <video
        muted
        preload="metadata"
        src="${escapeHTML(video.objectUrl)}"
      ></video>
    `;
  } else if (video.youtubeId) {
    thumbnail = `
      <img
        src="https://img.youtube.com/vi/${encodeURIComponent(video.youtubeId)}/hqdefault.jpg"
        alt="${escapeHTML(video.title)}"
        loading="lazy"
      >
    `;
  } else {
    thumbnail = `
      <div class="thumb-placeholder">
        ${escapeHTML(video.symbol || "▶")}
      </div>
    `;
  }

  return `
    <article
      class="video-card"
      data-video="${escapeHTML(video.id)}"
    >

      <div class="thumb">

        ${thumbnail}

        <span class="duration">
          ${escapeHTML(video.duration)}
        </span>

      </div>

      <div class="card-meta">

        <div class="creator-avatar">
          ${initials(video.creator)}
        </div>

        <div class="card-copy">

          <h3>${escapeHTML(video.title)}</h3>

          <p>${escapeHTML(video.creator)}</p>

          <div class="card-stats">
            ${video.youtubeId
              ? formatViews(video.views)
              : formatViews(video.views)}
          </div>

        </div>

      </div>

    </article>
  `;
}

/* =========================================
   FILTRER LES VIDÉOS
========================================= */

function getVisibleVideos() {
  let videos = allVideos();

  if (currentPage === "trending") {
    videos = [...videos].sort(
      (a, b) => b.views - a.views
    );
  }

  if (currentPage === "subscriptions") {
    videos = videos.filter(video =>
      state.subscriptions.includes(video.creator)
    );
  }

  if (currentPage === "library") {
    videos = videos.filter(video =>
      state.history.includes(video.id) ||
      state.likes.includes(video.id)
    );
  }

  if (currentPage === "profile") {
    const currentUser = getUser();

    videos = videos.filter(video =>
      currentUser && video.creator === currentUser.name
    );
  }

  if (activeCategory !== "Tout") {
    videos = videos.filter(
      video => video.category === activeCategory
    );
  }

  if (searchTerm) {
    const term = searchTerm.toLowerCase();

    videos = videos.filter(video =>
      (
        video.title + " " +
        video.creator + " " +
        video.category
      ).toLowerCase().includes(term)
    );
  }

  return videos;
}

/* =========================================
   AFFICHER LA GRILLE
========================================= */

function renderFeed() {
  const grid = document.getElementById("videoGrid");

  const titles = {
    home: "Pour toi",
    trending: "Les tendances",
    subscriptions: "Tes abonnements",
    library: "Ta bibliothèque",
    profile: "Mes vidéos"
  };

  document.getElementById("feedTitle").textContent =
    titles[currentPage] || "Vidéos";

  const videos = getVisibleVideos();

  if (videos.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <b>Aucune vidéo trouvée</b>
        Essaie une autre recherche ou une autre catégorie.
      </div>
    `;
    return;
  }

  grid.innerHTML = videos
    .map(createVideoCard)
    .join("");

  grid.querySelectorAll(".video-card").forEach(card => {
    card.onclick = () => openVideo(card.dataset.video);
  });
}

/* =========================================
   NAVIGATION
========================================= */

function navigate(page) {
  currentPage = page;
  activeCategory = "Tout";
  searchTerm = "";

  document.getElementById("searchInput").value = "";

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  document.getElementById("hero").style.display =
    page === "home" ? "flex" : "none";

  document.getElementById("categories").style.display =
    ["home", "trending"].includes(page) ? "flex" : "none";

  document.getElementById("sidebar").classList.remove("open");

  if (page === "studio") {
    renderStudio();
    return;
  }

  if (page === "profile") {
    renderProfile();
    return;
  }

  if (
    ["subscriptions", "library"].includes(page) &&
    !getUser()
  ) {
    openAuth("login");
    return;
  }

  document.querySelector(".profile-panel")?.remove();

  renderFeed();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* =========================================
   STUDIO CRÉATEUR
========================================= */

function renderStudio() {
  if (!getUser()) {
    openAuth("login");
    return;
  }

  openModal(`
    <h2>Studio créateur</h2>

    <p class="sub">
      Prépare ta vidéo et partage-la avec la communauté.
    </p>

    <form id="uploadForm">

      <div class="upload-box">
        <div style="font-size:30px">⇧</div>

        <b>Choisis une vidéo depuis ton appareil</b>

        <br>

        <input
          type="file"
          id="videoFile"
          accept="video/*"
          required
        >

      </div>

      <div class="field">
        <label>Titre de la vidéo</label>

        <input
          id="videoTitle"
          maxlength="90"
          required
          placeholder="Donne un titre à ta vidéo"
        >
      </div>

      <div class="field">
        <label>Description</label>

        <textarea
          id="videoDescription"
          maxlength="1000"
          placeholder="Décris ta vidéo..."
        ></textarea>
      </div>

      <div class="field">
        <label>Catégorie</label>

        <select id="videoCategory">
          <option>Gaming</option>
          <option>Musique</option>
          <option>Technologie</option>
          <option>Lifestyle</option>
          <option>Sport</option>
          <option>Éducation</option>
          <option>Humour</option>
          <option>Autre</option>
        </select>
      </div>

      <button class="btn btn-primary">
        Publier ma vidéo
      </button>

    </form>

    <p class="sub" style="margin-top:12px;margin-bottom:0">
      Limite de démonstration : 80 Mo. La vidéo reste disponible
      sur cette page pendant la session du navigateur.
    </p>
  `);

  const fileInput = document.getElementById("videoFile");

  fileInput.onchange = () => {
    const file = fileInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      fileInput.value = "";
      showToast("Choisis un fichier vidéo valide.");
      return;
    }

    if (file.size > 80 * 1024 * 1024) {
      fileInput.value = "";
      showToast("La vidéo dépasse la limite de 80 Mo.");
    }
  };

  document.getElementById("uploadForm").onsubmit = event => {
    event.preventDefault();

    const file = fileInput.files[0];

    if (!file) {
      showToast("Choisis une vidéo.");
      return;
    }

    const video = {
      id: "user_" + Date.now(),
      title: document.getElementById("videoTitle").value.trim(),
      description: document.getElementById("videoDescription").value.trim(),
      category: document.getElementById("videoCategory").value,
      creator: getUser().name,
      views: 0,
      duration: "VIDÉO",
      age: "À l'instant",
      colors: ["#6549a4", "#278d91"],
      symbol: "▶",
      likes: 0,
      objectUrl: URL.createObjectURL(file)
    };

    uploadedVideos.unshift(video);

    closeModal();

    showToast("Ta vidéo a été publiée sur cet appareil !");

    navigate("profile");
  };
}

/* =========================================
   PROFIL
========================================= */

function renderProfile() {
  const currentUser = getUser();

  if (!currentUser) {
    openAuth("login");
    return;
  }

  document.querySelector(".profile-panel")?.remove();

  const profile = document.createElement("div");

  profile.className = "profile-panel";

  const myVideos = uploadedVideos.filter(
    video => video.creator === currentUser.name
  );

  profile.innerHTML = `
    <div class="profile-head">

      <div class="avatar">
        ${initials(currentUser.name)}
      </div>

      <div>
        <h2>${escapeHTML(currentUser.name)}</h2>
        <p>
          Créateur NEXORA · ${myVideos.length} vidéo(s)
        </p>
      </div>

      <button class="btn btn-secondary" id="logoutBtn">
        Déconnexion
      </button>

    </div>
  `;

  document.getElementById("videoGrid").before(profile);

  document.getElementById("logoutBtn").onclick = () => {
    state.currentUser = null;

    saveState();
    renderAccount();
    navigate("home");

    showToast("Tu es déconnecté.");
  };

  renderFeed();
}

/* =========================================
   LECTEUR VIDÉO
========================================= */

function openVideo(id) {
  const video = allVideos().find(item => item.id === id);

  if (!video) return;

  activeVideoId = id;

  if (getUser() && !state.history.includes(id)) {
    state.history.unshift(id);
    state.history = state.history.slice(0, 100);
    saveState();
  }

  const liked = state.likes.includes(id);

  const subscribed = state.subscriptions.includes(
    video.creator
  );

  const comments = state.comments[id] || [];

  let player = "";

  if (video.objectUrl) {
    player = `
      <div class="player">
        <video
          src="${escapeHTML(video.objectUrl)}"
          controls
          autoplay
          playsinline
        ></video>
      </div>
    `;
  } else if (video.youtubeId) {
    player = `
      <div class="player">
        <iframe
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}?autoplay=1&rel=0"
          title="${escapeHTML(video.title)}"
          style="width:100%;height:100%;border:0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
    `;
  } else {
    player = `
      <div class="player">
        <div class="player-placeholder">
          ${escapeHTML(video.symbol)}
        </div>
      </div>
    `;
  }

  openModal(`
    <div class="video-detail">

      ${player}

      <h2>${escapeHTML(video.title)}</h2>

      <div class="detail-row">
        <span>
          ${escapeHTML(video.creator)}
          · ${video.youtubeId ? "YouTube" : formatViews(video.views)}
        </span>

        <span>${escapeHTML(video.category)}</span>
      </div>

      <p class="sub" style="margin-top:12px">
        ${escapeHTML(video.description)}
      </p>

      ${
        video.youtubeId
          ? `<p class="sub">
              Cette vidéo est diffusée par le lecteur officiel YouTube.
              <a
                href="https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}"
                target="_blank"
                rel="noopener noreferrer"
                style="color:#b3a5ff"
              >Ouvrir sur YouTube ↗</a>
            </p>`
          : ""
      }

      <div class="detail-actions">

        <button id="likeBtn">
          ${liked ? "♥" : "♡"} ${video.likes} J'aime
        </button>

        <button id="subscribeBtn">
          ${subscribed ? "Abonné ✓" : "+ S'abonner"}
        </button>

      </div>

      <div class="comments">

        <h3>Commentaires</h3>

        <form id="commentForm">

          <div class="field">
            <input
              id="commentText"
              placeholder="Écris un commentaire..."
              maxlength="300"
              ${getUser() ? "" : "disabled"}
            >
          </div>

          <button
            class="btn btn-primary"
            ${getUser() ? "" : "disabled"}
          >
            Commenter
          </button>

        </form>

        <div id="commentList">

          ${
            comments.length
              ? comments.map(comment => `
                <div class="comment">
                  <strong>${escapeHTML(comment.name)}</strong>
                  ${escapeHTML(comment.text)}
                </div>
              `).join("")
              : '<p class="sub">Aucun commentaire pour le moment.</p>'
          }

        </div>

      </div>

    </div>
  `);

  /* LIKES */

  document.getElementById("likeBtn").onclick = () => {
    if (!getUser()) {
      closeModal();
      openAuth("login");
      return;
    }

    if (state.likes.includes(id)) {
      state.likes = state.likes.filter(item => item !== id);
      video.likes = Math.max(0, video.likes - 1);
    } else {
      state.likes.push(id);
      video.likes++;
    }

    saveState();
    openVideo(id);
  };

  /* ABONNEMENTS */

  document.getElementById("subscribeBtn").onclick = () => {
    if (!getUser()) {
      closeModal();
      openAuth("login");
      return;
    }

    if (state.subscriptions.includes(video.creator)) {
      state.subscriptions = state.subscriptions.filter(
        name => name !== video.creator
      );
    } else {
      state.subscriptions.push(video.creator);
    }

    saveState();
    openVideo(id);
  };

  /* COMMENTAIRES */

  document.getElementById("commentForm").onsubmit = event => {
    event.preventDefault();

    if (!getUser()) return;

    const input = document.getElementById("commentText");
    const text = input.value.trim();

    if (!text) return;

    if (!state.comments[id]) {
      state.comments[id] = [];
    }

    state.comments[id].push({
      name: getUser().name,
      text
    });

    saveState();
    openVideo(id);
  };
}

/* =========================================
   RECHERCHE
========================================= */

document.getElementById("searchForm").onsubmit = event => {
  event.preventDefault();

  searchTerm = document
    .getElementById("searchInput")
    .value.trim();

  currentPage = "home";

  document.getElementById("hero").style.display = "none";
  document.getElementById("categories").style.display = "none";

  document.querySelector(".profile-panel")?.remove();

  renderFeed();
};

/* =========================================
   CATÉGORIES
========================================= */

document.querySelectorAll(".chip").forEach(button => {
  button.onclick = () => {
    activeCategory = button.dataset.category;

    document.querySelectorAll(".chip").forEach(chip => {
      chip.classList.toggle("selected", chip === button);
    });

    renderFeed();
  };
});

/* =========================================
   NAVIGATION DES BOUTONS
========================================= */

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");

  if (pageButton) {
    event.preventDefault();
    navigate(pageButton.dataset.page);
  }
});

/* =========================================
   MENU MOBILE
========================================= */

document.getElementById("menuToggle").onclick = () => {
  document.getElementById("sidebar").classList.toggle("open");
};

/* =========================================
   DÉMARRAGE DU SITE
========================================= */

renderAccount();
renderFeed();

// Charge les vidéos supplémentaires après l'affichage initial.
loadPopularYouTubeVideos();
