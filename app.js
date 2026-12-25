const INITIAL_MAP_VIEW = { center: [48.7, 37.8], zoom: 6 };
const map = L.map("map", {
  center: INITIAL_MAP_VIEW.center,
  zoom: INITIAL_MAP_VIEW.zoom,
  zoomControl: false,
  attributionControl: false,
  minZoom: 3,
  maxZoom: 18
});

const satelliteLayer = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  { maxZoom: 18, crossOrigin: true }
);

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const translations = {
  uk: {
    themeLight: "Світла тема", themeDark: "Темна тема", search: "ПОШУК МІСТА",
    searchPlaceholder: "Введіть назву міста...", findCity: "Знайти місто",
    recentSearches: "Недавні пошуки", savedPlaces: "Збережені місця", savePlace: "Зберегти місце",
    removePlace: "Видалити місце", noHistory: "Історія пошуку порожня", noFavorites: "Поки немає збережених місць",
    mapControls: "Інструменти", loadingMap: "Завантаження знімків...", mapReady: "Знімки завантажено",
    mapLoadError: "Не вдалося завантажити знімки", placeSaved: "Місце збережено", placeRemoved: "Місце видалено",
    removedHistory: "Запис видалено з історії", undo: "Скасувати", rename: "Перейменувати", renamed: "Місце перейменовано",
    renameTitle: "Перейменувати місце", name: "Назва", save: "Зберегти", cancel: "Скасувати",
    resetView: "Скинути вигляд", resetViewTitle: "Повернутися до початкового виду", viewReset: "Вигляд карти скинуто",
    backupExport: "Копія", backupImport: "Відновити", backupExportTitle: "Зберегти копію налаштувань та обраного",
    backupImportTitle: "Відновити копію; збережені місця буде об’єднано",
    backupExported: "Резервну копію збережено", backupImported: (count) => `Резервну копію імпортовано · місць: ${count}`,
    invalidBackup: "Файл резервної копії має невідомий формат", backupTooLarge: "Файл резервної копії завеликий",
    backupExportError: "Не вдалося створити резервну копію",
    distanceHelp: "Увімкнути вимірювання відстані", areaHelp: "Увімкнути вимірювання площі",
    cityHelp: "Показати або сховати жовті об’єкти", mapFileHelp: "Завантажити карту з файлу",
    upload: "Завантажити карту", fileHint: "CAL · KML · GeoJSON", distance: "Відстань",
    area: "Площа", reset: "Скинути", cities: "Міста", citiesTitle: "Показати або сховати жовті об’єкти",
    language: "Мова інтерфейсу", attribution: "Супутникові дані: Esri World Imagery · OpenStreetMap",
    updated: `Оновлено ${new Intl.DateTimeFormat("uk-UA").format(new Date())}`,
    searching: "Пошук...", notFound: "Місто не знайдено", searchError: "Пошук недоступний",
    loading: "Завантаження...", noCoordinates: "У файлі не знайдено координати",
    noShapes: "У файлі немає контурів або ліній для відображення", invalidFile: "Непідтримуваний формат",
    imported: (count, hidden) => `Завантажено ${count} об’єктів${hidden ? ` · ${hidden} точок приховано` : ""}`,
    citiesShown: (count) => `Жовті об’єкти показано · ${count}`,
    citiesHidden: (count) => `Жовті об’єкти приховано · ${count}`,
    measureDistance: "Клацніть на карті, щоб виміряти відстань",
    measureArea: "Позначте точки контуру, подвійне натискання — завершити",
    distanceResult: (value) => `Відстань: ${value}`,
    areaResult: (value) => `Площа: ${value}`,
    areaContinue: (value) => `Площа: ${value} · подвійне натискання — завершити`,
    areaPoints: (count) => `Точок контуру: ${count} · потрібно щонайменше 3`,
    mapLoaded: (count) => `Карту завантажено · ${count} жовтих об’єктів`
  },
  ru: {
    themeLight: "Светлая тема", themeDark: "Тёмная тема", search: "ПОИСК ГОРОДА",
    searchPlaceholder: "Введите название города...", findCity: "Найти город",
    recentSearches: "Недавние поиски", savedPlaces: "Сохранённые места", savePlace: "Сохранить место",
    removePlace: "Удалить место", noHistory: "История поиска пуста", noFavorites: "Пока нет сохранённых мест",
    mapControls: "Инструменты", loadingMap: "Загрузка снимков...", mapReady: "Снимки загружены",
    mapLoadError: "Не удалось загрузить снимки", placeSaved: "Место сохранено", placeRemoved: "Место удалено",
    removedHistory: "Запись удалена из истории", undo: "Отменить", rename: "Переименовать", renamed: "Место переименовано",
    renameTitle: "Переименовать место", name: "Название", save: "Сохранить", cancel: "Отмена",
    resetView: "Сбросить вид", resetViewTitle: "Вернуться к исходному виду", viewReset: "Вид карты сброшен",
    backupExport: "Копия", backupImport: "Восстановить", backupExportTitle: "Сохранить копию настроек и избранного",
    backupImportTitle: "Восстановить копию; сохранённые места будут объединены",
    backupExported: "Резервная копия сохранена", backupImported: (count) => `Резервная копия импортирована · мест: ${count}`,
    invalidBackup: "Неизвестный формат резервной копии", backupTooLarge: "Файл резервной копии слишком большой",
    backupExportError: "Не удалось создать резервную копию",
    distanceHelp: "Включить измерение расстояния", areaHelp: "Включить измерение площади",
    cityHelp: "Показать или скрыть жёлтые объекты", mapFileHelp: "Загрузить карту из файла",
    upload: "Загрузить карту", fileHint: "CAL · KML · GeoJSON", distance: "Расстояние",
    area: "Площадь", reset: "Сбросить", cities: "Города", citiesTitle: "Показать или скрыть жёлтые объекты",
    language: "Язык интерфейса", attribution: "Спутниковые данные: Esri World Imagery · OpenStreetMap",
    updated: `Обновлено ${new Intl.DateTimeFormat("ru-RU").format(new Date())}`,
    searching: "Поиск...", notFound: "Город не найден", searchError: "Поиск недоступен",
    loading: "Загрузка...", noCoordinates: "В файле не найдены координаты",
    noShapes: "В файле нет контуров или линий для отображения", invalidFile: "Неподдерживаемый формат",
    imported: (count, hidden) => `Загружено объектов: ${count}${hidden ? ` · скрыто точек: ${hidden}` : ""}`,
    citiesShown: (count) => `Жёлтые объекты показаны · ${count}`,
    citiesHidden: (count) => `Жёлтые объекты скрыты · ${count}`,
    measureDistance: "Щёлкните по карте, чтобы измерить расстояние",
    measureArea: "Отметьте точки контура, двойной щелчок — завершить",
    distanceResult: (value) => `Расстояние: ${value}`,
    areaResult: (value) => `Площадь: ${value}`,
    areaContinue: (value) => `Площадь: ${value} · двойной щелчок — завершить`,
    areaPoints: (count) => `Точек контура: ${count} · нужно минимум 3`,
    mapLoaded: (count) => `Карта загружена · жёлтых объектов: ${count}`
  },
  en: {
    themeLight: "Light theme", themeDark: "Dark theme", search: "SEARCH CITY",
    searchPlaceholder: "Enter a city name...", findCity: "Find city",
    recentSearches: "Recent searches", savedPlaces: "Saved places", savePlace: "Save place",
    removePlace: "Remove place", noHistory: "Search history is empty", noFavorites: "No saved places yet",
    mapControls: "Tools", loadingMap: "Loading imagery...", mapReady: "Imagery loaded",
    mapLoadError: "Imagery could not be loaded", placeSaved: "Place saved", placeRemoved: "Place removed",
    removedHistory: "Removed from search history", undo: "Undo", rename: "Rename", renamed: "Place renamed",
    renameTitle: "Rename place", name: "Name", save: "Save", cancel: "Cancel",
    resetView: "Reset view", resetViewTitle: "Return to the initial view", viewReset: "Map view reset",
    backupExport: "Backup", backupImport: "Restore", backupExportTitle: "Save a copy of settings and favorites",
    backupImportTitle: "Restore a backup; saved places will be merged",
    backupExported: "Backup saved", backupImported: (count) => `Backup imported · places: ${count}`,
    invalidBackup: "Unknown backup file format", backupTooLarge: "Backup file is too large",
    backupExportError: "Could not create the backup",
    distanceHelp: "Start measuring distance", areaHelp: "Start measuring area",
    cityHelp: "Show or hide yellow features", mapFileHelp: "Load a map file",
    upload: "Upload map", fileHint: "CAL · KML · GeoJSON", distance: "Distance",
    area: "Area", reset: "Reset", cities: "Cities", citiesTitle: "Show or hide yellow features",
    language: "Interface language", attribution: "Imagery: Esri World Imagery · OpenStreetMap",
    updated: `Updated ${new Intl.DateTimeFormat("en-GB").format(new Date())}`,
    searching: "Searching...", notFound: "City not found", searchError: "Search unavailable",
    loading: "Loading...", noCoordinates: "No coordinates found in the file",
    noShapes: "The file has no outlines or lines to display", invalidFile: "Unsupported file format",
    imported: (count, hidden) => `Loaded ${count} features${hidden ? ` · ${hidden} points hidden` : ""}`,
    citiesShown: (count) => `Yellow features shown · ${count}`,
    citiesHidden: (count) => `Yellow features hidden · ${count}`,
    measureDistance: "Click the map to measure distance",
    measureArea: "Add outline points; double-click to finish",
    distanceResult: (value) => `Distance: ${value}`,
    areaResult: (value) => `Area: ${value}`,
    areaContinue: (value) => `Area: ${value} · double-click to finish`,
    areaPoints: (count) => `Outline points: ${count} · at least 3 required`,
    mapLoaded: (count) => `Map loaded · ${count} yellow features`
  }
};

let currentLanguage = localStorage.getItem("frontline-language") || "uk";
let searchListMode = null;
function t(key, ...args) {
  const value = translations[currentLanguage][key];
  return typeof value === "function" ? value(...args) : value;
}

function setMapStatus(message, kind = "") {
  const status = $("#updateStatus");
  status.textContent = message;
  status.classList.remove("status-loading", "status-error", "status-success");
  if (kind) status.classList.add(`status-${kind}`);
}

function setLanguage(language) {
  currentLanguage = translations[language] ? language : "uk";
  localStorage.setItem("frontline-language", currentLanguage);
  document.documentElement.lang = currentLanguage;
  $("#languageSelect").value = currentLanguage;
  $("#languageSelect").setAttribute("aria-label", t("language"));
  $("#themeLabel").textContent = document.documentElement.dataset.theme === "dark" ? t("themeLight") : t("themeDark");
  $("#themeToggle").setAttribute("aria-label", `${document.documentElement.dataset.theme === "dark" ? t("themeLight") : t("themeDark")}`);
  $("#searchInput").placeholder = t("searchPlaceholder");
  $("#searchButton").setAttribute("aria-label", t("findCity"));
  $("#searchButton").title = t("findCity");
  $("#historyButton").title = t("recentSearches");
  $("#historyButton").setAttribute("aria-label", t("recentSearches"));
  $("#favoritesButton").title = t("savedPlaces");
  $("#favoritesButton").setAttribute("aria-label", t("savedPlaces"));
  $("#savePlaceButton").title = t("savePlace");
  $("#savePlaceButton").setAttribute("aria-label", t("savePlace"));
  $("#mobileControlsToggle").title = t("mapControls");
  $("#mobileControlsToggle").setAttribute("aria-label", t("mapControls"));
  $("#controlsLabel").textContent = t("mapControls");
  $("#resetViewLabel").textContent = t("resetView");
  $("#resetViewButton").title = t("resetViewTitle");
  $("#backupExportLabel").textContent = t("backupExport");
  $("#backupExportButton").title = t("backupExportTitle");
  $("#backupImportLabel").textContent = t("backupImport");
  $("#backupImportButton").title = t("backupImportTitle");
  $("#uploadLabel").textContent = t("upload");
  $("#fileName").textContent = t("fileHint");
  $("#fileButton").title = t("mapFileHelp");
  $("#distanceLabel").textContent = t("distance");
  $("#measureButton").title = t("distanceHelp");
  $("#areaLabel").textContent = t("area");
  $("#areaButton").title = t("areaHelp");
  $("#citiesLabel").textContent = t("cities");
  $("#citiesButton").title = t("cityHelp");
  $("#renameTitle").textContent = t("renameTitle");
  $("#renameLabel").textContent = t("name");
  $("#renameCancelButton").textContent = t("cancel");
  $("#renameSaveButton").textContent = t("save");
  $("#undoButton").textContent = t("undo");
  $("#attribution").textContent = t("attribution");
  if (searchListMode) renderSearchList(searchListMode);
}

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  $("#themeIcon").textContent = isDark ? "☼" : "☾";
  $("#themeLabel").textContent = isDark ? t("themeLight") : t("themeDark");
  $("#themeToggle").setAttribute(
    "aria-label",
    isDark ? t("themeLight") : t("themeDark")
  );
  localStorage.setItem("frontline-theme", isDark ? "dark" : "light");
}

setTheme(localStorage.getItem("frontline-theme") || "light");
$("#languageSelect").value = currentLanguage;
setLanguage(currentLanguage);
$("#languageSelect").addEventListener("change", (event) => {
  setLanguage(event.target.value);
  updateSaveButton();
  if (state.measuring) {
    $("#distanceLabel").textContent = state.measuringMode === "distance" ? t("reset") : t("distance");
    $("#areaLabel").textContent = state.measuringMode === "area" ? t("reset") : t("area");
  }
});
$("#themeToggle").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const state = {
  importedGroup: L.featureGroup().addTo(map),
  cityGroup: L.featureGroup().addTo(map),
  searchMarker: null,
  currentPlace: null,
  renameIdentity: null,
  viewManuallyAdjusted: false,
  mapTilesLoaded: false,
  measuring: false,
  measuringMode: null,
  measurePoints: [],
  measureLine: null,
  measureMarkers: [],
  areaPolygon: null,
  areaMarkers: []
};

const HISTORY_STORAGE_KEY = "frontline-search-history";
const FAVORITES_STORAGE_KEY = "frontline-saved-places";

function readPlaces(key) {
  try {
    const places = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(places)
      ? places.filter((place) =>
          place &&
          typeof place.name === "string" &&
          Number.isFinite(Number(place.lat)) &&
          Number.isFinite(Number(place.lon))
        )
      : [];
  } catch (_) {
    return [];
  }
}

function writePlaces(key, places) {
  localStorage.setItem(key, JSON.stringify(places));
}

let searchHistory = readPlaces(HISTORY_STORAGE_KEY);
let favoritePlaces = readPlaces(FAVORITES_STORAGE_KEY);

setMapStatus(t("updated"));
satelliteLayer.on("loading", () => {
  if (!state.mapTilesLoaded) setMapStatus(t("loadingMap"), "loading");
});
satelliteLayer.on("load", () => {
  state.mapTilesLoaded = true;
  if ($("#updateStatus").textContent === t("loadingMap")) {
    setMapStatus(t("mapReady"), "success");
  }
});
satelliteLayer.on("tileerror", () => {
  if (!state.mapTilesLoaded && $("#updateStatus").textContent === t("loadingMap")) {
    setMapStatus(t("mapLoadError"), "error");
  }
});
satelliteLayer.addTo(map);

const zoneStyles = {
  occupied: { color: "#b94b43", fillColor: "#b94b43", fillOpacity: 0.32, weight: 1.5 },
  hostile: { color: "#5d7898", fillColor: "#5d7898", fillOpacity: 0.28, weight: 1.5 },
  contested: { color: "#d4a14a", fillColor: "#d4a14a", fillOpacity: 0.23, weight: 1.5 },
  liberated: { color: "#83a76d", fillColor: "#83a76d", fillOpacity: 0.28, weight: 1.5 }
};

async function searchLocation(query) {
  const value = query.trim();
  if (!value) return;

  state.currentPlace = null;
  updateSaveButton();
  setMapStatus(t("searching"), "loading");
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=${currentLanguage}&q=${encodeURIComponent(value)}`
    );
    if (!response.ok) throw new Error(t("searchError"));
    const results = await response.json();
    if (!results.length) {
      setMapStatus(t("notFound"), "error");
      return;
    }

    const result = results[0];
    const place = {
      query: value,
      name: result.display_name,
      lat: Number(result.lat),
      lon: Number(result.lon)
    };
    searchHistory = [place, ...searchHistory.filter((item) => placeIdentity(item) !== placeIdentity(place))].slice(0, 8);
    writePlaces(HISTORY_STORAGE_KEY, searchHistory);
    showPlace(place);
    if (searchListMode === "history") renderSearchList("history");
  } catch (_) {
    setMapStatus(t("searchError"), "error");
  }
}

function placeIdentity(place) {
  return `${Number(place.lat).toFixed(5)},${Number(place.lon).toFixed(5)}`;
}

function showPlace(place) {
  const latlng = [Number(place.lat), Number(place.lon)];
  state.currentPlace = place;
  state.viewManuallyAdjusted = true;
  map.flyTo(latlng, 10);
  if (state.searchMarker) map.removeLayer(state.searchMarker);
  state.searchMarker = L.circleMarker(latlng, {
    radius: 8,
    color: "#171915",
    weight: 2,
    fillColor: "#cfff45",
    fillOpacity: 1
  }).addTo(map).bindPopup(escapeHtml(place.label || place.name)).openPopup();
  $("#searchInput").value = place.query || place.name.split(",")[0];
  updateSaveButton();
  setMapStatus(place.name, "success");
}

function updateSaveButton() {
  const button = $("#savePlaceButton");
  const saved = state.currentPlace &&
    favoritePlaces.some((place) => placeIdentity(place) === placeIdentity(state.currentPlace));
  button.textContent = saved ? "★" : "＋";
  button.disabled = !state.currentPlace;
  button.title = t(saved ? "removePlace" : "savePlace");
  button.setAttribute("aria-label", button.title);
  button.setAttribute("aria-pressed", String(Boolean(saved)));
}

function toggleSavedPlace() {
  if (!state.currentPlace) return;
  const identity = placeIdentity(state.currentPlace);
  const exists = favoritePlaces.some((place) => placeIdentity(place) === identity);
  favoritePlaces = exists
    ? favoritePlaces.filter((place) => placeIdentity(place) !== identity)
    : [state.currentPlace, ...favoritePlaces].slice(0, 12);
  writePlaces(FAVORITES_STORAGE_KEY, favoritePlaces);
  updateSaveButton();
  if (searchListMode === "favorites") renderSearchList("favorites");
  setMapStatus(t(exists ? "placeRemoved" : "placeSaved"), "success");
}

function renderSearchList(mode) {
  const list = $("#searchList");
  searchListMode = mode;
  const places = mode === "history" ? searchHistory : favoritePlaces;
  list.replaceChildren();
  list.hidden = false;

  if (!places.length) {
    const empty = document.createElement("p");
    empty.className = "search-list-empty";
    empty.textContent = t(mode === "history" ? "noHistory" : "noFavorites");
    list.append(empty);
    return;
  }

  places.forEach((place) => {
    const row = document.createElement("div");
    row.className = "search-list-item";
    row.setAttribute("role", "listitem");
    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.className = "search-place-open";
    const name = document.createElement("span");
    name.className = "search-place-name";
    name.textContent = place.label || place.name.split(",")[0];
    const detail = document.createElement("span");
    detail.className = "search-place-detail";
    detail.textContent = place.name;
    openButton.append(name, detail);
    openButton.addEventListener("click", () => {
      showPlace(place);
      closeSearchList();
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "search-place-remove";
    removeButton.textContent = "×";
    removeButton.title = t("removePlace");
    removeButton.setAttribute("aria-label", `${t("removePlace")}: ${place.label || place.name}`);
    removeButton.addEventListener("click", () => {
      const identity = placeIdentity(place);
      const placesToUpdate = mode === "history" ? searchHistory : favoritePlaces;
      const index = placesToUpdate.findIndex((item) => placeIdentity(item) === identity);
      if (index === -1) return;
      const [removedPlace] = placesToUpdate.splice(index, 1);
      if (mode === "history") {
        writePlaces(HISTORY_STORAGE_KEY, searchHistory);
      } else {
        writePlaces(FAVORITES_STORAGE_KEY, favoritePlaces);
        updateSaveButton();
      }
      renderSearchList(mode);
      showUndo(t(mode === "history" ? "removedHistory" : "placeRemoved"), () => {
        const collection = mode === "history" ? searchHistory : favoritePlaces;
        if (!collection.some((item) => placeIdentity(item) === identity)) {
          collection.splice(Math.min(index, collection.length), 0, removedPlace);
          writePlaces(mode === "history" ? HISTORY_STORAGE_KEY : FAVORITES_STORAGE_KEY, collection);
        }
        if (mode === "favorites") updateSaveButton();
        if (searchListMode === mode) renderSearchList(mode);
      });
    });

    if (mode === "favorites") {
      const renameButton = document.createElement("button");
      renameButton.type = "button";
      renameButton.className = "search-place-rename";
      renameButton.textContent = "✎";
      renameButton.title = t("rename");
      renameButton.setAttribute("aria-label", `${t("rename")}: ${place.label || place.name}`);
      renameButton.addEventListener("click", () => openRenameDialog(place));
      row.append(openButton, renameButton, removeButton);
    } else {
      row.append(openButton, removeButton);
    }
    list.append(row);
  });
}

let undoAction = null;
let undoTimer = null;

function showUndo(message, action) {
  undoAction = action;
  $("#undoMessage").textContent = message;
  $("#undoToast").hidden = false;
  clearTimeout(undoTimer);
  undoTimer = setTimeout(() => {
    $("#undoToast").hidden = true;
    undoAction = null;
  }, 6000);
}

$("#undoButton").addEventListener("click", () => {
  if (!undoAction) return;
  const action = undoAction;
  undoAction = null;
  clearTimeout(undoTimer);
  $("#undoToast").hidden = true;
  action();
});

function openRenameDialog(place) {
  const savedPlace = favoritePlaces.find((item) => placeIdentity(item) === placeIdentity(place));
  if (!savedPlace) return;
  state.renameIdentity = placeIdentity(savedPlace);
  const input = $("#renamePlaceInput");
  input.value = savedPlace.label || savedPlace.name.split(",")[0];
  $("#renameDialog").showModal();
  input.focus();
  input.select();
}

$("#renamePlaceForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const label = $("#renamePlaceInput").value.trim();
  if (!label || !state.renameIdentity) return;
  const place = favoritePlaces.find((item) => placeIdentity(item) === state.renameIdentity);
  if (!place) return;
  place.label = label;
  writePlaces(FAVORITES_STORAGE_KEY, favoritePlaces);
  if (state.currentPlace && placeIdentity(state.currentPlace) === state.renameIdentity) {
    state.currentPlace.label = label;
    if (state.searchMarker) state.searchMarker.setPopupContent(escapeHtml(label));
  }
  $("#renameDialog").close();
  if (searchListMode === "favorites") renderSearchList("favorites");
  setMapStatus(t("renamed"), "success");
});
$("#renameCancelButton").addEventListener("click", () => $("#renameDialog").close());
$("#renameDialog").addEventListener("close", () => {
  state.renameIdentity = null;
});

function closeSearchList() {
  searchListMode = null;
  $("#searchList").hidden = true;
}

function toggleSearchList(mode) {
  if (searchListMode === mode) {
    closeSearchList();
  } else {
    renderSearchList(mode);
  }
}

$("#searchButton").addEventListener("click", () => searchLocation($("#searchInput").value));
$("#searchInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") searchLocation(event.target.value);
});
$("#historyButton").addEventListener("click", () => toggleSearchList("history"));
$("#favoritesButton").addEventListener("click", () => toggleSearchList("favorites"));
$("#savePlaceButton").addEventListener("click", toggleSavedPlace);
document.addEventListener("click", (event) => {
  if (!event.target.closest(".map-search") && !event.target.closest("#renameDialog")) {
    closeSearchList();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !$("#renameDialog").open) closeSearchList();
});
$("#mobileControlsToggle").addEventListener("click", () => {
  const button = $("#mobileControlsToggle");
  const expanded = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(expanded));
  $("#mapControls").classList.toggle("is-collapsed", !expanded);
});

function resetMapView() {
  state.viewManuallyAdjusted = true;
  map.setView(INITIAL_MAP_VIEW.center, INITIAL_MAP_VIEW.zoom);
  setMapStatus(t("viewReset"), "success");
}

$("#resetViewButton").addEventListener("click", resetMapView);

function createBackup() {
  const backup = {
    version: 1,
    exportedAt: new Date().toISOString(),
    preferences: {
      theme: document.documentElement.dataset.theme,
      language: currentLanguage,
      citiesVisible: $("#citiesCheckbox").checked
    },
    favorites: favoritePlaces,
    history: searchHistory
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `based-war-map-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function normalizeBackupPlaces(places, limit) {
  if (!Array.isArray(places) || places.length > limit) throw new Error(t("invalidBackup"));
  return places.map((place) => {
    const lat = Number(place?.lat);
    const lon = Number(place?.lon);
    if (
      !place ||
      typeof place.name !== "string" ||
      !place.name.trim() ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lon) ||
      Math.abs(lat) > 90 ||
      Math.abs(lon) > 180 ||
      (place.label !== undefined && typeof place.label !== "string") ||
      (place.query !== undefined && typeof place.query !== "string")
    ) {
      throw new Error(t("invalidBackup"));
    }
    return {
      name: place.name.trim(),
      lat,
      lon,
      ...(typeof place.label === "string" && place.label.trim() ? { label: place.label.trim().slice(0, 64) } : {}),
      ...(typeof place.query === "string" ? { query: place.query.slice(0, 200) } : {})
    };
  });
}

function mergePlaces(existing, imported, limit) {
  const merged = [];
  const seen = new Set();
  [...existing, ...imported].forEach((place) => {
    const identity = placeIdentity(place);
    if (!seen.has(identity)) {
      seen.add(identity);
      merged.push(place);
    }
  });
  return merged.slice(0, limit);
}

function importBackup(data) {
  if (
    !data ||
    data.version !== 1 ||
    !data.preferences ||
    !["light", "dark"].includes(data.preferences.theme) ||
    !["uk", "ru", "en"].includes(data.preferences.language) ||
    typeof data.preferences.citiesVisible !== "boolean"
  ) {
    throw new Error(t("invalidBackup"));
  }
  const importedFavorites = normalizeBackupPlaces(data.favorites, 12);
  const importedHistory = normalizeBackupPlaces(data.history, 8);
  const nextFavorites = mergePlaces(favoritePlaces, importedFavorites, 12);
  const nextHistory = mergePlaces(searchHistory, importedHistory, 8);

  writePlaces(FAVORITES_STORAGE_KEY, nextFavorites);
  writePlaces(HISTORY_STORAGE_KEY, nextHistory);
  favoritePlaces = nextFavorites;
  searchHistory = nextHistory;
  setTheme(data.preferences.theme);
  setLanguage(data.preferences.language);
  setCitiesVisibility(data.preferences.citiesVisible);
  updateSaveButton();
  if (searchListMode) renderSearchList(searchListMode);
  setMapStatus(t("backupImported", favoritePlaces.length), "success");
}

$("#backupExportButton").addEventListener("click", () => {
  try {
    createBackup();
    setMapStatus(t("backupExported"), "success");
  } catch (_) {
    setMapStatus(t("backupExportError"), "error");
  }
});
$("#backupImportButton").addEventListener("click", () => $("#backupInput").click());
$("#backupInput").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    if (file.size > 2 * 1024 * 1024) throw new Error(t("backupTooLarge"));
    const data = JSON.parse(await file.text());
    importBackup(data);
  } catch (error) {
    setMapStatus(error.message || t("invalidBackup"), "error");
  } finally {
    event.target.value = "";
  }
});

$("#citiesCheckbox").addEventListener("change", (event) => {
  setCitiesVisibility(event.target.checked);
});

function setCitiesVisibility(visible) {
  const checkbox = $("#citiesCheckbox");
  checkbox.checked = Boolean(visible);
  localStorage.setItem("frontline-cities-visible", visible ? "1" : "0");

  if (visible) {
    state.cityGroup.addTo(map);
  } else {
    map.removeLayer(state.cityGroup);
  }
  $("#citiesButton").classList.toggle("active", visible);
  setMapStatus(visible
    ? t("citiesShown", state.cityGroup.getLayers().length)
    : t("citiesHidden", state.cityGroup.getLayers().length));
}

$$(".legend-item").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".legend-item").forEach((item) => item.classList.remove("active"));
    button.classList.toggle("active", true);
  });
});

$("#importInput").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  $("#fileName").textContent = file.name;
  setMapStatus(t("loading"), "loading");

  try {
    const text = await file.text();
    const geojson = parseImportedFile(text, file.name);
    if (!geojson.features.length) throw new Error(t("noCoordinates"));
    const pointCount = countPointGeometries(geojson);
    const visibleGeojson = removePointGeometries(geojson);
    if (!visibleGeojson.features.length) throw new Error(t("noShapes"));

    localStorage.setItem("frontline-import", JSON.stringify({
      filename: file.name,
      text
    }));

    state.importedGroup.clearLayers();
    state.cityGroup.clearLayers();
    L.geoJSON(visibleGeojson, {
      style: (feature) => getFeatureStyle(feature),
      pointToLayer: (_feature, latlng) => L.circleMarker(latlng, {
        radius: 0,
        opacity: 0,
        fillOpacity: 0,
        interactive: false
      }),
      onEachFeature: (feature, layer) => {
        const name = getFeatureName(feature);
        if (name) layer.bindPopup(`<strong>${escapeHtml(name)}</strong>`);
        if (isYellowFeature(feature)) state.cityGroup.addLayer(layer);
        else state.importedGroup.addLayer(layer);
      }
    });

    state.viewManuallyAdjusted = false;
    const bounds = state.importedGroup.getBounds().extend(state.cityGroup.getBounds());
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    setCitiesVisibility($("#citiesCheckbox").checked);
    setMapStatus(t("imported", visibleGeojson.features.length, pointCount), "success");
  } catch (error) {
    setMapStatus(error.message || t("invalidFile"), "error");
  } finally {
    event.target.value = "";
  }
});

function countPointGeometries(geojson) {
  let count = 0;
  geojson.features.forEach((feature) => {
    if (feature.geometry?.type === "Point" || feature.geometry?.type === "MultiPoint") count += 1;
  });
  return count;
}

function removePointGeometries(geojson) {
  const features = geojson.features
    .filter((feature) => {
      const type = feature.geometry?.type;
      return type && type !== "Point" && type !== "MultiPoint";
    })
    .filter((feature) => {
      if (feature.geometry?.type !== "GeometryCollection") return true;
      feature.geometry.geometries = feature.geometry.geometries.filter((geometry) =>
        geometry.type !== "Point" && geometry.type !== "MultiPoint"
      );
      return feature.geometry.geometries.length > 0;
    });

  return { ...geojson, features };
}

async function restoreImportedMap() {
  const saved = localStorage.getItem("frontline-import");
  if (!saved) {
    const savedVisibility = localStorage.getItem("frontline-cities-visible");
    setCitiesVisibility(savedVisibility !== "0");
    return;
  }

  try {
    const { filename, text } = JSON.parse(saved);
    const geojson = parseImportedFile(text, filename);
    const visibleGeojson = removePointGeometries(geojson);

    state.importedGroup.clearLayers();
    state.cityGroup.clearLayers();
    L.geoJSON(visibleGeojson, {
      style: (feature) => getFeatureStyle(feature),
      onEachFeature: (feature, layer) => {
        if (isYellowFeature(feature)) state.cityGroup.addLayer(layer);
        else state.importedGroup.addLayer(layer);
      }
    });

    const bounds = state.importedGroup.getBounds().extend(state.cityGroup.getBounds());
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    const savedVisibility = localStorage.getItem("frontline-cities-visible");
    setCitiesVisibility(savedVisibility !== "0");
  } catch (_) {
    localStorage.removeItem("frontline-import");
  }
}

restoreImportedMap();

async function loadAttachedWarMap() {
  try {
    const response = await fetch("./Based War Map (2).kml");
    if (!response.ok) return;
    const text = await response.text();
    const geojson = parseImportedFile(text, "Based War Map (2).kml");
    const visibleGeojson = removePointGeometries(geojson);

    state.importedGroup.clearLayers();
    state.cityGroup.clearLayers();
    L.geoJSON(visibleGeojson, {
      style: (feature) => getFeatureStyle(feature),
      onEachFeature: (feature, layer) => {
        if (isYellowFeature(feature)) state.cityGroup.addLayer(layer);
        else state.importedGroup.addLayer(layer);
      }
    });

    localStorage.setItem("frontline-import", JSON.stringify({
      filename: "Based War Map (2).kml",
      text
    }));

    const bounds = state.importedGroup.getBounds().extend(state.cityGroup.getBounds());
    if (bounds.isValid() && !state.viewManuallyAdjusted) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    }

    const savedVisibility = localStorage.getItem("frontline-cities-visible");
    setCitiesVisibility(savedVisibility !== "0");
    setMapStatus(t("mapLoaded", state.cityGroup.getLayers().length), "success");
  } catch (_) {
    // The local file may be unavailable in some browser security contexts.
  }
}

loadAttachedWarMap();

function parseImportedFile(text, filename) {
  const lowerName = filename.toLowerCase();

  if (lowerName.endsWith(".json") || lowerName.endsWith(".geojson")) {
    const data = JSON.parse(text);
    if (data.type === "FeatureCollection") return data;
    if (data.type === "Feature") return { type: "FeatureCollection", features: [data] };
    if (data.type && data.coordinates) {
      return { type: "FeatureCollection", features: [{ type: "Feature", properties: {}, geometry: data }] };
    }
  }

  if (/kml|xml/i.test(text) || lowerName.endsWith(".kml") || lowerName.endsWith(".xml")) {
    const geojson = kmlToGeoJSON(text);
    if (geojson.features.length) return geojson;
  }

  return parseCoordinateText(text);
}

function kmlToGeoJSON(kmlText) {
  const doc = new DOMParser().parseFromString(kmlText, "application/xml");
  const features = [];
  const styles = readKmlStyles(doc);

  doc.querySelectorAll("Placemark").forEach((placemark) => {
    const name = placemark.querySelector("name")?.textContent?.trim() || "Об’єкт";
    const description = placemark.querySelector("description")?.textContent?.trim() || "";
    const style = readKmlPlacemarkStyle(placemark, styles);
    const extendedData = readKmlExtendedData(placemark);
    const geometries = readKmlGeometries(placemark);
    const folderNames = getKmlFolderNames(placemark);
    const folderName = folderNames.join(" / ");
    const styleUrl = placemark.querySelector(":scope > styleUrl")?.textContent?.trim() || "";
    const city = folderNames.some((name) =>
      /(^|[^a-zа-яё])міста([^a-zа-яё]|$)|(^|[^a-z])cities([^a-z]|$)/i.test(name)
    );

    geometries.forEach((geometry) => {
      features.push({
        type: "Feature",
        properties: { name, description, zone: "contested", city, folder: folderName, styleUrl, ...extendedData, ...style },
        geometry
      });
    });
  });

  return { type: "FeatureCollection", features };
}

function getKmlFolderNames(placemark) {
  const names = [];
  let element = placemark.parentElement;

  while (element) {
    if (element.tagName === "Folder") {
      const name = element.querySelector(":scope > name")?.textContent?.trim();
      if (name) names.push(name);
    }
    element = element.parentElement;
  }

  return names;
}

function readKmlExtendedData(placemark) {
  const properties = {};

  placemark.querySelectorAll("ExtendedData Data").forEach((data) => {
    const key = data.getAttribute("name");
    const value = data.querySelector("value")?.textContent?.trim();
    if (key && value) properties[key] = value;
  });

  placemark.querySelectorAll("ExtendedData SchemaData SimpleData").forEach((data) => {
    const key = data.getAttribute("name");
    const value = data.textContent?.trim();
    if (key && value) properties[key] = value;
  });

  return properties;
}

function readKmlGeometries(placemark) {
  const geometries = [];

  placemark.querySelectorAll("Point").forEach((point) => {
    const coordinates = point.querySelector("coordinates");
    if (coordinates) {
      const geometry = parseCoordinates(coordinates.textContent, "Point");
      if (geometry) geometries.push(geometry);
    }
  });

  placemark.querySelectorAll("LineString").forEach((line) => {
    const coordinates = line.querySelector("coordinates");
    if (coordinates) {
      const geometry = parseCoordinates(coordinates.textContent, "LineString");
      if (geometry) geometries.push(geometry);
    }
  });

  placemark.querySelectorAll("Polygon").forEach((polygon) => {
    const outer = polygon.querySelector("outerBoundaryIs coordinates");
    if (!outer) return;
    const exterior = parseCoordinatePairs(outer.textContent);
    if (!exterior.length) return;

    const holes = [];
    polygon.querySelectorAll("innerBoundaryIs coordinates").forEach((inner) => {
      const hole = parseCoordinatePairs(inner.textContent);
      if (hole.length) holes.push(hole);
    });

    geometries.push({
      type: "Polygon",
      coordinates: [exterior, ...holes]
    });
  });

  placemark.querySelectorAll("Track").forEach((track) => {
    const coordinates = [];
    track.querySelectorAll("coord").forEach((coord) => {
      const [lon, lat] = coord.textContent.trim().split(/\s+/).map(Number);
      if (Number.isFinite(lon) && Number.isFinite(lat)) coordinates.push([lon, lat]);
    });
    if (coordinates.length) geometries.push({ type: "LineString", coordinates });
  });

  if (geometries.length === 1) return geometries;
  if (geometries.length > 1) return [{
    type: "GeometryCollection",
    geometries
  }];
  return geometries;
}

function parseCoordinatePairs(text) {
  return text.trim().split(/\s+/).map((item) => {
    const [lon, lat] = item.split(",").map(Number);
    return [lon, lat];
  }).filter(([lon, lat]) => Number.isFinite(lon) && Number.isFinite(lat));
}

function readKmlStyles(doc) {
  const styles = {};

  doc.querySelectorAll("Style").forEach((styleNode) => {
    const id = styleNode.getAttribute("id");
    if (!id) return;

    const lineColor = styleNode.querySelector("LineStyle color")?.textContent?.trim();
    const polyColor = styleNode.querySelector("PolyStyle color")?.textContent?.trim();
    const iconColor = styleNode.querySelector("IconStyle color")?.textContent?.trim();
    const iconUrl = styleNode.querySelector("IconStyle Icon href")?.textContent?.trim();
    const lineWidth = Number(styleNode.querySelector("LineStyle width")?.textContent);
    const fillEnabled = styleNode.querySelector("PolyStyle fill")?.textContent?.trim() !== "0";

    styles[`#${id}`] = {
      color: lineColor ? kmlColorToCss(lineColor) : undefined,
      fillColor: polyColor ? kmlColorToCss(polyColor) : undefined,
      fillOpacity: polyColor && fillEnabled ? kmlOpacity(polyColor) : 0,
      weight: Number.isFinite(lineWidth) && lineWidth > 0 ? lineWidth : 1.5,
      markerFillColor: iconColor ? kmlColorToCss(iconColor) : undefined,
      icon: iconUrl || undefined
    };
  });

  doc.querySelectorAll("StyleMap").forEach((styleMap) => {
    const id = styleMap.getAttribute("id");
    if (!id) return;
    const normal = [...styleMap.querySelectorAll("Pair")].find((pair) =>
      pair.querySelector("key")?.textContent?.trim() === "normal"
    );
    const styleUrl = normal?.querySelector("styleUrl")?.textContent?.trim();
    if (styleUrl) styles[`#${id}`] = styles[styleUrl] || {};
  });

  return styles;
}

function readKmlPlacemarkStyle(placemark, styles) {
  let result = {};
  const styleUrl = placemark.querySelector("styleUrl")?.textContent?.trim();
  if (styleUrl) result = styles[styleUrl] || styles[styleUrl.replace(/^#/, "")] || {};

  const inlineStyle = placemark.querySelector(":scope > Style");
  if (inlineStyle) {
    const lineColor = inlineStyle.querySelector("LineStyle color")?.textContent?.trim();
    const polyColor = inlineStyle.querySelector("PolyStyle color")?.textContent?.trim();
    const iconColor = inlineStyle.querySelector("IconStyle color")?.textContent?.trim();
    const iconUrl = inlineStyle.querySelector("IconStyle Icon href")?.textContent?.trim();
    const lineWidth = Number(inlineStyle.querySelector("LineStyle width")?.textContent);
    result = {
      ...result,
      color: lineColor ? kmlColorToCss(lineColor) : result.color,
      fillColor: polyColor ? kmlColorToCss(polyColor) : result.fillColor,
      fillOpacity: polyColor ? kmlOpacity(polyColor) : result.fillOpacity,
      weight: Number.isFinite(lineWidth) && lineWidth > 0 ? lineWidth : result.weight,
      markerFillColor: iconColor ? kmlColorToCss(iconColor) : result.markerFillColor,
      icon: iconUrl || result.icon
    };
  }

  return result;
}

function kmlColorToCss(kmlColor) {
  const hex = kmlColor.replace(/[^0-9a-f]/gi, "").slice(-8);
  if (hex.length === 8) {
    const blue = hex.slice(2, 4);
    const green = hex.slice(4, 6);
    const red = hex.slice(6, 8);
    return `#${red}${green}${blue}`;
  }
  if (hex.length === 6) return `#${hex}`;
  return undefined;
}

function kmlOpacity(kmlColor) {
  const clean = kmlColor.replace(/[^0-9a-f]/gi, "");
  if (clean.length < 8) return 0.7;
  return Number.parseInt(clean.slice(0, 2), 16) / 255;
}

function getFeatureName(feature) {
  const properties = feature.properties || {};
  return properties.name || properties.title || properties.label || properties.description || "";
}

function isYellowFeature(feature) {
  if (!feature || !feature.geometry) return false;
  if (feature.geometry.type === "Point" || feature.geometry.type === "MultiPoint") return false;

  const properties = feature.properties || {};
  const style = getFeatureStyle(feature);
  const styleText = [
    properties.styleUrl,
    properties.folder,
    properties.name,
    properties.description,
    properties.category,
    properties.kind,
    properties.type
  ].filter(Boolean).join(" ").toLowerCase();

  if (/ffd600|ffea00|ffd700|ffff00|yellow|желт|жовт/i.test(styleText)) return true;

  const values = [
    style.color,
    style.fillColor,
    properties.color,
    properties.fill,
    properties.fillColor,
    properties.stroke,
    properties.strokeColor,
    properties.lineColor
  ];

  return values.some((value) => isYellowFill(value));
}

function isCityFeature(feature) {
  if (!feature || !feature.geometry) return false;

  const polygonGeometry =
    feature.geometry.type === "Polygon" ||
    feature.geometry.type === "MultiPolygon" ||
    (
      feature.geometry.type === "GeometryCollection" &&
      feature.geometry.geometries?.some((geometry) =>
        geometry.type === "Polygon" || geometry.type === "MultiPolygon"
      )
    );

  if (!polygonGeometry) return false;

  const properties = feature.properties || {};
  if (properties.city === true || String(properties.city).toLowerCase() === "true") return true;

  const styleText = [
    properties.styleUrl,
    properties.folder,
    properties.name,
    properties.description,
    properties.category,
    properties.kind,
    properties.type
  ].filter(Boolean).join(" ");

  if (/poly-(ffd600|ffea00)|line-(ffd600|ffea00)|yellow|жёлт|желт/i.test(styleText)) {
    return true;
  }
  const text = [
    getFeatureName(feature),
    properties.description,
    properties.category,
    properties.kind,
    properties.type
  ].filter(Boolean).join(" ").toLowerCase();

  const nameLooksLikeCity =
    /(місто|город|city|town|settlement|населений пункт|municipality|район міста|urban|built.?up)/i.test(text);

  const style = getFeatureStyle(feature);
  const fillColor = style.fillColor || feature.properties?.fill || feature.properties?.fillColor;
  return nameLooksLikeCity || isYellowFill(fillColor);
}

function isYellowFill(color) {
  if (typeof color !== "string") return false;
  const clean = color.trim().replace(/^#/, "");
  if (!/^[0-9a-f]{6}$/i.test(clean)) return false;

  const red = Number.parseInt(clean.slice(0, 2), 16);
  const green = Number.parseInt(clean.slice(2, 4), 16);
  const blue = Number.parseInt(clean.slice(4, 6), 16);

  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const saturation = max === 0 ? 0 : (max - min) / max;

  let hue = 0;
  if (max === red) hue = ((green - blue) / (max - min || 1) + 0) * 60;
  if (max === green) hue = ((blue - red) / (max - min || 1) + 2) * 60;
  if (max === blue) hue = ((red - green) / (max - min || 1) + 4) * 60;
  if (hue < 0) hue += 360;

  return saturation > 0.25 && hue >= 35 && hue <= 70;
}

function getFeatureStyle(feature) {
  const properties = feature.properties || {};
  const zone = properties.zone;
  const base = zoneStyles[zone] || zoneStyles.contested;

  const color =
    properties.color ||
    properties.stroke ||
    properties.strokeColor ||
    properties.lineColor ||
    base.color;
  const fillColor =
    properties.fill ||
    properties.fillColor ||
    properties["fill-color"] ||
    properties["marker-color"] ||
    base.fillColor;
  const markerFillColor =
    properties.markerFillColor ||
    properties["marker-color"] ||
    fillColor;
  const weight = Number(properties.weight || properties.strokeWidth || properties["stroke-width"]);

  return {
    ...base,
    color,
    fillColor,
    markerFillColor,
    markerColor: properties.markerColor || properties["marker-color"] || color,
    weight: Number.isFinite(weight) && weight > 0 ? weight : base.weight,
    opacity: properties.opacity ?? properties["stroke-opacity"] ?? 1,
    fillOpacity: properties.fillOpacity ?? properties["fill-opacity"] ?? base.fillOpacity,
    radius: Number(properties.radius) > 0 ? Number(properties.radius) : 6
  };
}

function getFeatureIconUrl(feature) {
  const properties = feature.properties || {};
  const candidates = [
    properties.icon,
    properties.iconUrl,
    properties.iconURL,
    properties["icon-url"],
    properties["marker-icon"]
  ];
  const url = candidates.find((value) => typeof value === "string" && value.trim());
  return url ? url.trim() : null;
}

function createSymbolMarker(latlng, feature, style) {
  const name = getFeatureName(feature);
  const symbol = getMarkerSymbol(feature);
  const markerColor = symbol === "■" ? "#7ea2c4" : symbol === "✹" ? "#ef6a45" : (style.markerFillColor || style.fillColor || style.color || "#cfff45");

  const html = `
    <span class="custom-map-marker" style="--marker-color:${escapeCssColor(markerColor)}">
      <span class="marker-core">${escapeHtml(symbol)}</span>
    </span>
  `;

  const icon = L.divIcon({
    className: "symbol-marker-container",
    html,
    iconSize: [34, 42],
    iconAnchor: [17, 38],
    popupAnchor: [0, -34],
    title: name
  });

  return L.marker(latlng, { icon });
}

function getMarkerSymbol(feature) {
  const properties = feature.properties || {};
  const nameText = [
    properties.name,
    properties.title,
    properties.description,
    properties.category,
    properties.kind,
    properties.type
  ].filter((item) => typeof item === "string").join(" ").toLowerCase();

  if (/(^|[^a-zа-яё])москва([^a-zа-яё]|$)|^moscow([^a-z]|$)|киев|kyiv|kiev/.test(nameText)) {
    return "■";
  }

  if (feature.geometry?.type === "Point") {
    const [lon, lat] = feature.geometry.coordinates || [];
    const nearMoscow = lon >= 37.3 && lon <= 37.8 && lat >= 55.5 && lat <= 55.9;
    const nearKyiv = lon >= 30.3 && lon <= 30.7 && lat >= 50.2 && lat <= 50.6;
    if (nearMoscow || nearKyiv) return "■";
    return "✹";
  }

  const candidates = [
    properties.name,
    properties.title,
    properties.description,
    properties.category,
    properties.kind,
    properties.type,
    properties.symbol,
    properties.icon,
    properties["marker-symbol"]
  ];

  const value = candidates.find((item) => typeof item === "string" && item.trim());
  if (!value) return "●";

  const normalized = value.trim().toLowerCase();
  if (/explosion|blast|explosive|detonation|взрыв|вибух|прилёт|прилет|приліт|попадание|попадання|impact|hit/.test(normalized)) return "✹";
  if (/fire|flame|burning|пожар|пожеж|горіння|занятие огнем|паління/.test(normalized)) return "🔥";
  if (/smoke|smog|дым|дим|заслон/.test(normalized)) return "≋";
  if (/shelling|barrage|gunfire|shooting|обстрел|обстріл|артобстрел|артобстріл|залп|стрельба/.test(normalized)) return "⌁";
  if (/mine|mining|landmine|міна|мина|розмін/.test(normalized)) return "×";
  if (/air.?raid|rocket.?attack|missile.?attack|авіаудар|авиаудар|ракетний удар|ракетная атака/.test(normalized)) return "▼";
  if (/bomb|бомба|авиабомб|авіабомб/.test(normalized)) return "◆";
  if (/aerodrome|airport|airstrip|airbase|plane|aviation|аеродром|аэродром|самолет|самолёт|літак|авиа/.test(normalized)) return "✈";
  if (/tank|armor|armoured|бронетех|танк/.test(normalized)) return "▲";
  if (/artillery|missile|rocket|arty|артилер|артилері|ракет/.test(normalized)) return "✹";
  if (/infantry|soldier|troop|піхот|солдат|війсь/.test(normalized)) return "◆";
  if (/ship|naval|fleet|морський|кораб|флот/.test(normalized)) return "⚓";
  if (/drone|uav|бплa|бпла|дрон/.test(normalized)) return "◉";
  if (/target|цель|danger|attack|удар|strike/.test(normalized)) return "◎";
  if (/city|town|settlement|місто|містеч|село|город|насел/.test(normalized)) return "■";
  if (/hospital|medical|clinic|лікар|шпит|лікарня|больниц/.test(normalized)) return "＋";
  if (/bridge|міст/.test(normalized)) return "Ⅱ";
  if (/checkpoint|blockpost|блокпост|кпп/.test(normalized)) return "▥";
  if (/warning|alert|trivia|тривог|увага/.test(normalized)) return "!";
  if (/point|marker|pin|точка|маркер/.test(normalized)) return "●";
  if (value.length <= 2) return value;
  return "●";
}

function formatMarkerLabel(feature, name) {
  const symbol = getMarkerSymbol(feature);
  const cleanName = String(name).replace(/\s+/g, " ").trim();
  const shortName = cleanName.length > 28 ? `${cleanName.slice(0, 28)}…` : cleanName;
  return `${symbol} ${escapeHtml(shortName)}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function escapeCssColor(value) {
  return /^#[0-9a-f]{3,8}$/i.test(value) || /^rgba?\([^)]*\)$/i.test(value) ? value : "#cfff45";
}

function parseCoordinates(text, type) {
  const pairs = text.trim().split(/\s+/).map((item) => {
    const [lon, lat] = item.split(",").map(Number);
    return [lon, lat];
  }).filter(([lon, lat]) => Number.isFinite(lon) && Number.isFinite(lat));

  if (type === "Point" && pairs[0]) return { type: "Point", coordinates: pairs[0] };
  if (type === "LineString" && pairs.length) return { type: "LineString", coordinates: pairs };
  if (type === "Polygon" && pairs.length) return { type: "Polygon", coordinates: [pairs] };
  return null;
}

function parseCoordinateText(text) {
  const features = [];

  // Supports CAL/coordinate exports containing lat/lon or lon/lat pairs.
  const pairPattern = /(?:lat(?:itude)?\s*[=:]\s*(-?\d+(?:\.\d+)?)\s*[;,\s]+(?:lon(?:gitude)?\s*[=:]\s*)?(-?\d+(?:\.\d+)?))|(?:lon(?:gitude)?\s*[=:]\s*(-?\d+(?:\.\d+)?)\s*[;,\s]+(?:lat(?:itude)?\s*[=:]\s*)?(-?\d+(?:\.\d+)?))|(-?\d{1,3}(?:\.\d+)?)[,\s]+(-?\d{1,3}(?:\.\d+)?)/gi;
  let match;
  let index = 0;

  while ((match = pairPattern.exec(text)) && index < 500) {
    let lat;
    let lon;

    if (match[1] !== undefined) {
      lat = Number(match[1]);
      lon = Number(match[2]);
    } else if (match[3] !== undefined) {
      lon = Number(match[3]);
      lat = Number(match[4]);
    } else {
      const first = Number(match[5]);
      const second = Number(match[6]);
      if (Math.abs(first) <= 90 && Math.abs(second) <= 180) {
        lat = first;
        lon = second;
      } else {
        lon = first;
        lat = second;
      }
    }

    if (Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
      features.push({
        type: "Feature",
        properties: { name: `Точка ${++index}`, zone: "contested" },
        geometry: { type: "Point", coordinates: [lon, lat] }
      });
    }
  }

  return { type: "FeatureCollection", features };
}

$("#measureButton").addEventListener("click", () => {
  if (state.measuring && state.measuringMode === "distance") {
    clearMeasurement();
    return;
  }
  startMeasuring("distance");
});

$("#areaButton").addEventListener("click", () => {
  if (state.measuring && state.measuringMode === "area") {
    clearMeasurement();
    return;
  }
  startMeasuring("area");
});

function startMeasuring(mode) {
  clearMeasurement();
  state.measuring = true;
  state.measuringMode = mode;
  state.measurePoints = [];
  const isArea = mode === "area";
  $(`#${isArea ? "areaButton" : "measureButton"}`).classList.add("active");
  $("#distanceLabel").textContent = isArea ? t("distance") : t("reset");
  $("#areaLabel").textContent = isArea ? t("reset") : t("area");
  setMapStatus(isArea ? t("measureArea") : t("measureDistance"));
  map.getContainer().style.cursor = "crosshair";
  if (isArea) map.doubleClickZoom.disable();
}

function clearMeasurement() {
  state.measuring = false;
  state.measuringMode = null;
  state.measurePoints = [];
  state.measureMarkers.forEach((marker) => map.removeLayer(marker));
  state.measureMarkers = [];
  if (state.measureLine) map.removeLayer(state.measureLine);
  state.measureLine = null;
  state.areaMarkers.forEach((marker) => map.removeLayer(marker));
  state.areaMarkers = [];
  if (state.areaPolygon) map.removeLayer(state.areaPolygon);
  state.areaPolygon = null;
  $("#measureButton").classList.remove("active");
  $("#areaButton").classList.remove("active");
  $("#distanceLabel").textContent = t("distance");
  $("#areaLabel").textContent = t("area");
  setMapStatus(t("updated"));
  map.getContainer().style.cursor = "";
  map.doubleClickZoom.enable();
}

map.on("click", (event) => {
  if (!state.measuring) return;

  if (state.measuringMode === "area") {
    addAreaPoint(event.latlng);
    return;
  }

  state.measurePoints.push(event.latlng);
  const marker = L.circleMarker(event.latlng, {
    radius: 5,
    color: "#171915",
    weight: 2,
    fillColor: "#cfff45",
    fillOpacity: 1
  }).addTo(map);
  state.measureMarkers.push(marker);

  if (state.measureLine) map.removeLayer(state.measureLine);
  if (state.measurePoints.length >= 2) {
    state.measureLine = L.polyline(state.measurePoints, {
      color: "#cfff45",
      weight: 3,
      dashArray: "8 7"
    }).addTo(map);

    let meters = 0;
    for (let i = 1; i < state.measurePoints.length; i += 1) {
      meters += state.measurePoints[i - 1].distanceTo(state.measurePoints[i]);
    }

    const label = formatDistance(meters);
    marker.bindTooltip(label, {
      permanent: true,
      direction: "top",
      className: "distance-tooltip",
      offset: [0, -5]
    }).openTooltip();
    setMapStatus(t("distanceResult", label));
  }
});

map.on("dblclick", (event) => {
  if (!state.measuring || state.measuringMode !== "area") return;
  L.DomEvent.stop(event);
  if (state.measurePoints.length >= 3) finishAreaMeasurement();
});

function addAreaPoint(latlng) {
  state.measurePoints.push(latlng);
  const marker = L.circleMarker(latlng, {
    radius: 4,
    color: "#171915",
    weight: 1.5,
    fillColor: "#cfff45",
    fillOpacity: 1
  }).addTo(map);
  state.areaMarkers.push(marker);

  if (state.areaPolygon) map.removeLayer(state.areaPolygon);
  if (state.measurePoints.length >= 3) {
    state.areaPolygon = L.polygon(state.measurePoints, {
      color: "#cfff45",
      weight: 2,
      fillColor: "#cfff45",
      fillOpacity: 0.15
    }).addTo(map);
    const area = calculateArea(state.measurePoints);
    const label = formatArea(area);
    state.areaPolygon.bindTooltip(label, {
      permanent: true,
      direction: "center",
      className: "area-tooltip"
    }).openTooltip();
    setMapStatus(t("areaContinue", label));
  } else {
    setMapStatus(t("areaPoints", state.measurePoints.length));
  }
}

function finishAreaMeasurement() {
  state.measuring = false;
  map.getContainer().style.cursor = "";
  map.doubleClickZoom.enable();
  const area = calculateArea(state.measurePoints);
  const label = formatArea(area);
  setMapStatus(t("areaResult", label));
  $("#areaButton").classList.remove("active");
  $("#areaLabel").textContent = label;
}

function calculateArea(points) {
  const earthRadius = 6378137;
  let total = 0;
  for (let i = 0; i < points.length; i += 1) {
    const current = points[i];
    const next = points[(i + 1) % points.length];
    const currentLat = current.lat * Math.PI / 180;
    const nextLat = next.lat * Math.PI / 180;
    const deltaLon = (next.lng - current.lng) * Math.PI / 180;
    total += deltaLon * (2 + Math.sin(currentLat) + Math.sin(nextLat));
  }
  return Math.abs(total * earthRadius * earthRadius / 2);
}

function formatArea(squareMeters) {
  const locale = currentLanguage === "uk" ? "uk-UA" : currentLanguage === "ru" ? "ru-RU" : "en-GB";
  if (squareMeters >= 1_000_000) {
    const unit = currentLanguage === "en" ? "km²" : "км²";
    return `${(squareMeters / 1_000_000).toLocaleString(locale, { maximumFractionDigits: 2 })} ${unit}`;
  }
  if (squareMeters >= 10_000) {
    const unit = currentLanguage === "en" ? "ha" : "га";
    return `${(squareMeters / 10_000).toLocaleString(locale, { maximumFractionDigits: 2 })} ${unit}`;
  }
  const unit = currentLanguage === "en" ? "m²" : "м²";
  return `${Math.round(squareMeters).toLocaleString(locale)} ${unit}`;
}

function formatDistance(meters) {
  const locale = currentLanguage === "uk" ? "uk-UA" : currentLanguage === "ru" ? "ru-RU" : "en-GB";
  if (meters >= 1000) {
    const unit = currentLanguage === "en" ? "km" : "км";
    return `${(meters / 1000).toLocaleString(locale, { maximumFractionDigits: 2 })} ${unit}`;
  }
  const unit = currentLanguage === "en" ? "m" : "м";
  return `${Math.round(meters).toLocaleString(locale)} ${unit}`;
}
