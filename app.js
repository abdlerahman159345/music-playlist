// Handles the page: draws the list, buttons, and the fake "playing" timer.
// The actual list logic is in playlist.js

const playlist = new Playlist();
let playing = false;
let elapsed = 0;     // seconds played of the current song
let timer = null;

// some songs to start with
const starter = [
  { title: "Blinding Lights", artist: "The Weeknd", duration: 200 },
  { title: "Believer", artist: "Imagine Dragons", duration: 204 },
  { title: "Shape of You", artist: "Ed Sheeran", duration: 234 },
  { title: "Lose Yourself", artist: "Eminem", duration: 326 },
  { title: "Counting Stars", artist: "OneRepublic", duration: 257 },
];
starter.forEach((s) => playlist.add(s));

const el = (id) => document.getElementById(id);

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + ":" + (s < 10 ? "0" : "") + s;
}

function drawPlayer() {
  const cur = playlist.current;
  if (!cur) {
    el("title").textContent = t("nothingYet");
    el("artist").textContent = t("addToStart");
    el("total").textContent = "0:00";
    el("elapsed").textContent = "0:00";
    el("fill").style.width = "0%";
    el("position").textContent = "";
  } else {
    el("title").textContent = cur.song.title;
    el("artist").textContent = cur.song.artist;
    el("total").textContent = fmt(cur.song.duration);
    el("elapsed").textContent = fmt(elapsed);
    el("fill").style.width = (elapsed / cur.song.duration) * 100 + "%";
    const index = playlist.toArray().indexOf(cur) + 1;
    el("position").textContent = t("songOf", { i: index, n: playlist.size });
  }
  el("play").innerHTML = playing ? "&#9208;" : "&#9654;";
  el("prev").disabled = !cur || !cur.prev;
  el("next").disabled = !cur || !cur.next;
}

function drawList() {
  const ul = el("list");
  ul.innerHTML = "";
  if (playlist.size === 0) {
    ul.innerHTML = '<li class="empty">' + t("empty") + "</li>";
  }
  playlist.toArray().forEach((node) => {
    const li = document.createElement("li");
    if (node === playlist.current) li.className = "current";

    const info = document.createElement("div");
    info.className = "info";
    info.innerHTML = '<div class="name"></div><div class="by"></div>';
    info.children[0].textContent = node.song.title;
    info.children[1].textContent = node.song.artist;
    info.onclick = () => {
      playlist.current = node;
      elapsed = 0;
      redraw();
    };

    const dur = document.createElement("span");
    dur.className = "dur";
    dur.textContent = fmt(node.song.duration);

    li.appendChild(info);
    li.appendChild(dur);
    li.appendChild(makeBtn("\u25B2", t("moveUp"), () => playlist.moveUp(node)));
    li.appendChild(makeBtn("\u25BC", t("moveDown"), () => playlist.moveDown(node)));
    li.appendChild(makeBtn("\u2715", t("remove"), () => {
      if (node === playlist.current) elapsed = 0;
      playlist.remove(node);
    }));
    ul.appendChild(li);
  });

  const total = playlist.totalSeconds();
  const mins = Math.floor(total / 60);
  el("count").textContent = t("count", { n: playlist.size, m: mins });
}

function makeBtn(label, title, action) {
  const b = document.createElement("button");
  b.className = "tiny";
  b.textContent = label;
  b.title = title;
  b.onclick = () => {
    action();
    redraw();
  };
  return b;
}

function redraw() {
  if (!playlist.current) stop();
  drawPlayer();
  drawList();
}

function tick() {
  const cur = playlist.current;
  if (!cur) return stop();
  elapsed++;
  if (elapsed >= cur.song.duration) {
    // song finished, go to the next one or stop at the end
    elapsed = 0;
    if (!playlist.playNext()) stop();
    drawList();
  }
  drawPlayer();
}

function start() {
  if (!playlist.current) return;
  playing = true;
  timer = setInterval(tick, 1000);
}

function stop() {
  playing = false;
  clearInterval(timer);
  timer = null;
}

el("play").onclick = () => {
  if (playing) stop(); else start();
  drawPlayer();
};

el("next").onclick = () => {
  if (playlist.playNext()) elapsed = 0;
  redraw();
};

el("prev").onclick = () => {
  if (playlist.playPrev()) elapsed = 0;
  redraw();
};

el("shuffle").onclick = () => {
  playlist.shuffle();
  redraw();
};

function readForm() {
  const title = el("in-title").value.trim();
  const artist = el("in-artist").value.trim();
  const duration = Number(el("in-min").value) * 60 + Number(el("in-sec").value);
  if (!title || !artist || duration <= 0) return null;
  return { title, artist, duration };
}

function clearForm() {
  el("add-form").reset();
}

el("add-form").onsubmit = (e) => {
  e.preventDefault();
  const song = readForm();
  if (!song) return;
  playlist.add(song);
  clearForm();
  redraw();
};

el("add-next").onclick = () => {
  const song = readForm();
  if (!song) {
    alert(t("fillAll"));
    return;
  }
  playlist.addNext(song);
  clearForm();
  redraw();
};

// switch the page between English and Arabic
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t("pageTitle");
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    n.textContent = t(n.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((n) => {
    n.title = t(n.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => {
    n.placeholder = t(n.dataset.i18nPh);
  });
  el("lang").textContent = t("langButton");
  redraw();
}

el("lang").onclick = () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
};

applyLang();
