const campusData = {
  lantan: {
    kicker: "Main Campus",
    name: "蘭潭校區",
    desc:
      "嘉大的校本部，位於嘉義市東區學府路，鄰近蘭潭水庫。農學院、理工學院與生命科學院設於此，校園面積也是四校區中最大。",
    location: "嘉義市東區學府路300號",
    area: "115.86 公頃",
    colleges: "農學院、理工學院、生命科學院",
    modelFile: "models/lantan.svg",
    buildingCount: 49,
    mapLink:
      "https://www.openstreetmap.org/search?query=%E5%9C%8B%E7%AB%8B%E5%98%89%E7%BE%A9%E5%A4%A7%E5%AD%B8%E8%98%AD%E6%BD%AD%E6%A0%A1%E5%8D%80",
  },
  minxiong: {
    kicker: "Arts & Education",
    name: "民雄校區",
    desc:
      "民雄校區位於嘉義縣民雄鄉，是師範學院與人文藝術學院所在地。模型檔使用公開地圖中的校區周邊建物輪廓製作。",
    location: "嘉義縣民雄鄉文隆村85號",
    area: "20.33 公頃",
    colleges: "師範學院、人文藝術學院",
    modelFile: "models/minxiong.svg",
    buildingCount: 21,
    mapLink:
      "https://www.openstreetmap.org/search?query=%E5%9C%8B%E7%AB%8B%E5%98%89%E7%BE%A9%E5%A4%A7%E5%AD%B8%E6%B0%91%E9%9B%84%E6%A0%A1%E5%8D%80",
  },
  sinmin: {
    kicker: "Urban Campus",
    name: "新民校區",
    desc:
      "新民校區位於嘉義市西區新民路，設有管理學院與獸醫學院。模型檔由 OpenStreetMap 建物輪廓產生。",
    location: "嘉義市西區新民路580號",
    area: "11.09 公頃",
    colleges: "管理學院、獸醫學院",
    modelFile: "models/sinmin.svg",
    buildingCount: 6,
    mapLink:
      "https://www.openstreetmap.org/search?query=%E5%9C%8B%E7%AB%8B%E5%98%89%E7%BE%A9%E5%A4%A7%E5%AD%B8%E6%96%B0%E6%B0%91%E6%A0%A1%E5%8D%80",
  },
  linsen: {
    kicker: "Extension & Outreach",
    name: "林森校區",
    desc:
      "林森校區位於嘉義市東區林森東路，是早期嘉義師範學校校址。模型檔依公開地圖資料呈現市區校園的建物輪廓。",
    location: "嘉義市東區林森東路151號",
    area: "5.12 公頃",
    colleges: "產學營運及推廣處、推廣教育相關單位",
    modelFile: "models/linsen.svg",
    buildingCount: 11,
    mapLink:
      "https://www.openstreetmap.org/search?query=%E5%9C%8B%E7%AB%8B%E5%98%89%E7%BE%A9%E5%A4%A7%E5%AD%B8%E6%9E%97%E6%A3%AE%E6%A0%A1%E5%8D%80",
  },
};

const compareData = {
  lantan: {
    kicker: "Main Campus",
    name: "蘭潭校區",
    role: "校本部與自然科學、農學、理工核心",
    colleges: "農學院、理工學院、生命科學院",
    space: "最大校區，鄰近蘭潭水庫，綠地、宿舍與實作場域多。",
    focus: "適合觀察農學、理工、宿舍區、水域與大型校園道路如何分布。",
  },
  minxiong: {
    kicker: "Arts & Education",
    name: "民雄校區",
    role: "師資培育、人文藝術與校園生活場域",
    colleges: "師範學院、人文藝術學院",
    space: "建物集中，包含教育館、藝術館、音樂館、圖書館、宿舍與鵝湖。",
    focus: "適合觀察師培與藝術相關建物、宿舍生活機能和校內水域。",
  },
  sinmin: {
    kicker: "Urban Campus",
    name: "新民校區",
    role: "市區型校區，連結管理、獸醫與生活圈",
    colleges: "管理學院、獸醫學院",
    space: "校區緊鄰嘉義市區，道路尺度較都市化，建物數較少但功能明確。",
    focus: "適合比較管理學院建物與獸醫院在都市校區中的配置。",
  },
  linsen: {
    kicker: "Extension & Outreach",
    name: "林森校區",
    role: "推廣教育、產學營運與早期師範校址記憶",
    colleges: "推廣教育、產學服務、宿舍與校內支援單位",
    space: "小型市區校園，建物密度高，保留宿舍、圖書館、餐廳與推廣服務空間。",
    focus: "適合觀察小尺度校園如何承接住宿、推廣與行政服務。",
  },
};

const buttons = document.querySelectorAll(".campus-switcher button");
const campusFields = {
  kicker: document.querySelector("#campus-kicker"),
  name: document.querySelector("#campus-name"),
  desc: document.querySelector("#campus-desc"),
  location: document.querySelector("#campus-location"),
  area: document.querySelector("#campus-area"),
  colleges: document.querySelector("#campus-colleges"),
  mapLink: document.querySelector("#map-link"),
  modelStatus: document.querySelector("#model-status"),
  modelHost: document.querySelector("#footprint-model"),
  downloadModel: document.querySelector("#download-model"),
};
const compareButtons = document.querySelectorAll(".compare-tabs button");
const compareFields = {
  kicker: document.querySelector("#compare-kicker"),
  name: document.querySelector("#compare-name"),
  role: document.querySelector("#compare-role"),
  colleges: document.querySelector("#compare-colleges"),
  space: document.querySelector("#compare-space"),
  focus: document.querySelector("#compare-focus"),
};
const modal = document.querySelector("#building-modal");
const modalClose = document.querySelector("#modal-close");
const modalFields = {
  kicker: document.querySelector("#building-modal-kicker"),
  title: document.querySelector("#building-modal-title"),
  nameState: document.querySelector("#building-modal-name-state"),
  osm: document.querySelector("#building-modal-osm"),
  kind: document.querySelector("#building-modal-kind"),
  area: document.querySelector("#building-modal-area"),
  use: document.querySelector("#building-modal-use"),
};
const svgCache = new Map();
let activeCampus = "lantan";

const buildingUseByCampus = {
  lantan: {
    "食品科學館": "食品科學相關教學、研究與實驗空間。",
    "水工及材料試驗場": "工程與材料相關試驗、實作教學空間。",
    "食品加工廠": "食品加工實習、研究與教學使用。",
    "工程館": "工程相關課程、實驗室與教師研究室使用。",
    "農藝場管理室": "農藝場域管理與農學實作支援空間。",
    "國際學院": "國際學院教學、行政與學生服務空間。",
    "應化二館": "應用化學相關教學與實驗空間。",
    "農學院": "農學院教學、研究與行政空間。",
    "電物二館": "電子物理相關教學與實驗空間。",
    "理化館": "理化基礎課程、實驗與研究使用。",
    "理工大樓": "理工學院相關系所教學、實驗與行政空間。",
    "森林生物多樣性館": "森林、生物多樣性與自然資源相關展示、教學或研究空間。",
    "行政大樓": "校區行政辦公與校務服務空間。",
    "電物一館": "電子物理相關教學與實驗空間。",
    "森林暨自然資源學系": "森林暨自然資源學系的系館與教學研究空間。",
    "學生餐廳": "學生與教職員用餐空間。",
    "木質材料與設計學系": "木質材料與設計學系的系館、實作與研究空間。",
    "學生活動中心": "社團、活動與學生公共服務空間。",
    "動物科學系": "動物科學系的系館、教學與研究空間。",
    "家禽試驗舍": "家禽相關試驗、飼養與研究空間。",
    "員生消費合作社": "校內生活用品、食品與消費服務空間。",
    "動物產品研發推廣中心": "動物產品研發、推廣與實作教學空間。",
    "嘉禾館": "校內教學、活動或服務使用的綜合建物。",
    "畜產品利用實習工廠": "畜產品加工、利用與實習教學空間。",
    "瑞穗館": "農學相關教學、研究或行政使用空間。",
    "嘉大農產品販賣部": "校內農產品展示、販售與推廣服務空間。",
    "蘭潭招待所": "訪賓接待與住宿服務空間。",
    "游泳池": "體育課程、訓練與休閒運動空間。",
    "宿舍餐廳": "宿舍區學生用餐與生活支援空間。",
    "宿舍辦公室": "學生宿舍管理與住宿服務空間。",
    "蘭潭一舍": "學生宿舍。",
    "木材利用工廠": "木材加工、材料應用與實作教學空間。",
    "蘭潭二舍": "學生宿舍。",
    "機械與能源工程學系": "機械與能源工程學系的系館、教學與實驗空間。",
    "創新育成中心": "創業育成、產學合作與新創輔導空間。",
    "蘭潭三舍": "學生宿舍。",
    "水禽研究室": "水禽相關研究、觀察與教學支援空間。",
    "蘭潭五舍": "學生宿舍。",
    "蘭潭六舍": "學生宿舍。",
    "禾康園": "校內生活服務或販售空間。",
    "嘉義大學昆蟲館": "昆蟲展示、教學與科普教育空間。"
  },
  minxiong: {
    "教育館": "師範教育相關教學、研究與行政空間。",
    "初等教育館": "初等教育相關課程、師資培育與研究空間。",
    "國立嘉義大學民雄圖書館": "民雄校區圖書借閱、閱讀與自習空間。",
    "人文館": "人文與教育相關課程、教師研究室與教學空間。",
    "大學館": "校區主要教學與活動使用的綜合建物。",
    "行政大樓": "民雄校區行政辦公與校務服務空間。",
    "科學館": "科學教育相關教學、實驗與研究空間。",
    "創意樓": "藝術、設計或創意課程相關教學空間。",
    "藝術館": "視覺藝術、展演或藝術課程使用空間。",
    "新藝樓": "藝術與創作相關教學、展演或工作室空間。",
    "音樂館": "音樂課程、練習、排練與表演支援空間。",
    "文薈廳": "演講、集會、展演與校內活動空間。",
    "社團教室": "學生社團活動與練習空間。",
    "樂育堂": "體育課程、集會與活動使用空間。",
    "綠園一舍": "學生宿舍。",
    "綠園二舍": "學生宿舍。",
    "餐廳": "學生與教職員用餐空間。",
    "學人宿舍": "教師、研究人員或訪客住宿空間。",
    "學而園": "校內學習、活動或生活支援空間。",
    "警衛室": "校門或校區安全管理空間。",
    "司令台": "操場活動、集合與典禮指揮使用。"
  },
  sinmin: {
    "管理學院A棟": "管理學院教學、辦公、研究與學生學習空間。",
    "管理學院B棟": "管理學院教學、辦公、研究與學生學習空間。",
    "嘉義大學獸醫院": "獸醫臨床教學、動物醫療與實習服務空間。",
    "學生宿舍": "學生住宿空間。",
    "警衛室": "校門或校區安全管理空間。",
    "司令台": "操場活動、集合與典禮指揮使用。"
  },
  linsen: {
    "青雲齋(女生宿舍)": "女生學生宿舍。",
    "明德齋(男生宿舍)": "男生學生宿舍。",
    "餐廳": "學生與教職員用餐空間。",
    "空大嘉義實習指導中心": "空大嘉義地區課程、實習與學習輔導空間。",
    "林森圖書館": "林森校區圖書借閱、閱讀與自習空間。",
    "輔導大樓": "學生輔導、行政服務或教學支援空間。",
    "產學營運及推廣處": "產學合作、推廣教育與校外服務行政空間。",
    "樂育堂(體育館)": "體育課程、活動與集會使用空間。"
  }
};

function inferBuildingUse(name, kind, hasRealName) {
  if (!hasRealName) return "公開資料沒有正式名稱，無法可靠判斷用途。";
  if (buildingUseByCampus[activeCampus]?.[name]) return buildingUseByCampus[activeCampus][name];
  if (name.includes("學系")) return `${name}的系館、教學與研究空間。`;
  if (name.includes("學院")) return `${name}相關教學、研究與行政空間。`;
  if (name.includes("圖書館")) return "圖書借閱、閱讀、自習與學習支援空間。";
  if (name.includes("宿舍") || kind === "dormitory") return "學生或校內人員住宿空間。";
  if (name.includes("餐廳")) return "學生與教職員用餐空間。";
  if (name.includes("行政")) return "校務行政辦公與服務空間。";
  if (name.includes("警衛")) return "校區安全管理與出入口服務空間。";
  if (name.includes("體育") || name.includes("樂育堂")) return "體育課程、集會與活動使用空間。";
  if (name.includes("活動中心")) return "學生社團、集會與校園活動空間。";
  if (name.includes("實驗") || name.includes("試驗") || name.includes("研究")) return "實驗、試驗或研究使用空間。";
  if (kind === "hospital") return "醫療服務、臨床教學或實習空間。";
  if (kind === "retail") return "校內販售或生活服務空間。";
  return "公開資料未提供更細用途；可作為校內教學、行政或服務建物參考。";
}

async function loadModel(data) {
  campusFields.modelHost.innerHTML = '<p class="model-loading">載入模型檔...</p>';
  try {
    let svgText = svgCache.get(data.modelFile);
    if (!svgText) {
      const response = await fetch(data.modelFile);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      svgText = await response.text();
      svgCache.set(data.modelFile, svgText);
    }
    campusFields.modelHost.innerHTML = svgText;
    campusFields.modelHost.setAttribute("aria-label", `${data.name}真實比例俯視建物模型`);
  } catch (error) {
    campusFields.modelHost.innerHTML = `<p class="model-loading">模型檔載入失敗：${error.message}</p>`;
  }
}

function openBuildingModal(group) {
  const hasRealName = group.dataset.hasRealName === "true";
  const area = Number(group.dataset.area || 0);
  modalFields.kicker.textContent = activeCampus ? campusData[activeCampus].name : "Building";
  modalFields.title.textContent = group.dataset.name || "未命名建物";
  modalFields.nameState.textContent = hasRealName ? "OpenStreetMap 有公開名稱" : "公開資料沒有正式名稱";
  modalFields.osm.textContent = group.dataset.osmId || "-";
  modalFields.kind.textContent = group.dataset.kind || "建物";
  modalFields.area.textContent = area ? `約 ${area.toLocaleString("zh-TW")} 平方公尺` : "-";
  modalFields.use.textContent = inferBuildingUse(
    group.dataset.name || "",
    group.dataset.kind || "",
    hasRealName,
  );
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

function closeBuildingModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function setCampus(campusKey) {
  const data = campusData[campusKey];
  if (!data) return;

  activeCampus = campusKey;
  document.body.dataset.campus = campusKey;
  campusFields.kicker.textContent = data.kicker;
  campusFields.name.textContent = data.name;
  campusFields.desc.textContent = data.desc;
  campusFields.location.textContent = data.location;
  campusFields.area.textContent = data.area;
  campusFields.colleges.textContent = data.colleges;
  campusFields.mapLink.href = data.mapLink;
  campusFields.downloadModel.href = data.modelFile;
  campusFields.downloadModel.download = `${campusKey}-ncyu-footprint-model.svg`;
  campusFields.modelStatus.textContent = `${data.name}：本機 SVG 俯視模型，含 ${data.buildingCount} 棟建物與公開道路/綠地/水域圖層`;

  buttons.forEach((button) => {
    const isActive = button.dataset.campus === campusKey;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  loadModel(data);
}

function setCompareCampus(campusKey) {
  const data = compareData[campusKey];
  if (!data) return;

  compareFields.kicker.textContent = data.kicker;
  compareFields.name.textContent = data.name;
  compareFields.role.textContent = data.role;
  compareFields.colleges.textContent = data.colleges;
  compareFields.space.textContent = data.space;
  compareFields.focus.textContent = data.focus;

  compareButtons.forEach((button) => {
    const isActive = button.dataset.compare === campusKey;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
}

function setupTimeline() {
  document.querySelectorAll("[data-timeline-item] button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest("[data-timeline-item]");
      const isOpen = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function setupScrollReveal() {
  const targets = document.querySelectorAll("[data-reveal], .story-flow, .model-section, .story-section, .compare-section, .campus-grid-section, .sources");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 },
  );

  targets.forEach((target) => {
    target.setAttribute("data-reveal", "");
    observer.observe(target);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => setCampus(button.dataset.campus));
});

compareButtons.forEach((button) => {
  button.addEventListener("click", () => setCompareCampus(button.dataset.compare));
});

campusFields.modelHost.addEventListener("click", (event) => {
  const group = event.target.closest?.(".building-group");
  if (group) openBuildingModal(group);
});

campusFields.modelHost.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const group = event.target.closest?.(".building-group");
  if (!group) return;
  event.preventDefault();
  openBuildingModal(group);
});

modalClose.addEventListener("click", closeBuildingModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeBuildingModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeBuildingModal();
});

setupTimeline();
setupScrollReveal();
setCompareCampus("lantan");
setCampus("lantan");
