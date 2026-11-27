// Texts for both languages (English and Arabic).
// The page uses data-i18n attributes and app.js fills them in with t()

const texts = {
  en: {
    pageTitle: "Music Playlist",
    heading: "Music Playlist",
    sub: "A playlist built on a doubly linked list",
    nowPlaying: "Now playing",
    nothingYet: "Nothing yet",
    addToStart: "Add a song to start",
    prev: "Previous",
    playPause: "Play / Pause",
    next: "Next",
    songTitle: "Song title",
    artist: "Artist",
    min: "min",
    sec: "sec",
    add: "Add",
    playNext: "Play next",
    shuffle: "Shuffle",
    moveUp: "Move up",
    moveDown: "Move down",
    remove: "Remove",
    empty: "The playlist is empty",
    fillAll: "Fill in all the fields first",
    songOf: "Song {i} of {n}",
    count: "{n} songs, {m} min",
    note: "This is a demo, no real audio is played. The progress bar just counts the song's length.",
    langButton: "عربي",
  },
  ar: {
    pageTitle: "قائمة التشغيل",
    heading: "قائمة التشغيل",
    sub: "قائمة أغاني مبنية على doubly linked list",
    nowPlaying: "يتم التشغيل الآن",
    nothingYet: "لا يوجد شيء بعد",
    addToStart: "أضف أغنية للبدء",
    prev: "السابق",
    playPause: "تشغيل / إيقاف",
    next: "التالي",
    songTitle: "اسم الأغنية",
    artist: "الفنان",
    min: "دقيقة",
    sec: "ثانية",
    add: "إضافة",
    playNext: "شغّلها بعد الحالية",
    shuffle: "عشوائي",
    moveUp: "تحريك لأعلى",
    moveDown: "تحريك لأسفل",
    remove: "حذف",
    empty: "القائمة فارغة",
    fillAll: "املأ كل الخانات أولاً",
    songOf: "أغنية {i} من {n}",
    count: "{n} أغنية، {m} دقيقة",
    note: "هذه نسخة تجريبية ولا يوجد صوت حقيقي. شريط التقدم يعد مدة الأغنية فقط.",
    langButton: "English",
  },
};

let lang = localStorage.getItem("lang");
if (lang !== "en" && lang !== "ar") {
  lang = navigator.language && navigator.language.startsWith("ar") ? "ar" : "en";
}

// get a text in the current language, and replace {x} parts with values
function t(key, vars) {
  let s = texts[lang][key];
  if (vars) {
    for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
  }
  return s;
}
