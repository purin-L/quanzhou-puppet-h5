const scenes = document.querySelectorAll(".scene");
const startBtn = document.querySelector("#startBtn");
const restartBtn = document.querySelector("#restartBtn");
const musicToggleBtn = document.querySelector("#musicToggleBtn");

const puppetCards = document.querySelectorAll(".puppet-card");
const puppetChoices = document.querySelector(".puppet-choices");
const selectedPuppetImgs = document.querySelectorAll("[data-selected-puppet]");

const scene02 = document.querySelector("#scene02");
const scene02EnterOverlay = document.querySelector("#scene02EnterOverlay");
const scene02EntryProgress = document.querySelector("#scene02EntryProgress");
const scene02EntryStatus = document.querySelector("#scene02EntryStatus");

const scene02GuideItems = document.querySelectorAll(".scene02-guide-item");
const scene02NextBtn = document.querySelector("#scene02NextBtn");
const scene02ActionTitle = document.querySelector("#scene02ActionTitle");

const scene02DiscoveryText =
  document.querySelector("#scene02DiscoveryText") ||
  document.querySelector("#scene02ActionText");

const scene02Controls = {
  door:
    document.querySelector(".scene02-control-door") ||
    document.querySelector("#scene02ControlDoor"),
  eave:
    document.querySelector(".scene02-control-eave") ||
    document.querySelector("#scene02ControlEave"),
  brick:
    document.querySelector(".scene02-control-brick") ||
    document.querySelector("#scene02ControlBrick"),
  window:
    document.querySelector(".scene02-control-window") ||
    document.querySelector("#scene02ControlWindow")
};

const scene02DoorClue = document.querySelector("#scene02DoorClue");

const scene02DoorBtn =
  document.querySelector("#scene02DoorBtn") ||
  document.querySelector("#scene02TapBtn");

const scene02EaveHoldBtn =
  document.querySelector("#scene02EaveHoldBtn") ||
  document.querySelector("#scene02HoldBtn");

const scene02BrickPad =
  document.querySelector("#scene02BrickPad") ||
  document.querySelector("#scene02ScrubPad");

const scene02WindowPad =
  document.querySelector("#scene02WindowPad") ||
  document.querySelector("#scene02DragPad");

const scene02CultureNote = document.querySelector("#scene02CultureNote");

const scene02EaveReveal =
  document.querySelector(".scene02-eave-reveal") ||
  document.querySelector("#scene02EaveReveal");

const scene02LayerIntro = document.querySelector("#scene02LayerIntro");
const scene02IntroSummary = document.querySelector("#scene02IntroSummary");
const scene02IntroSummaryText = document.querySelector("#scene02IntroSummaryText");
const scene02IntroConclusion = document.querySelector("#scene02IntroConclusion");

const introLayerMap = {
  citong:
    document.querySelector("#introLayerFlower") ||
    document.querySelector("#introFlower"),
  towers:
    document.querySelector("#introLayerTowers") ||
    document.querySelector("#introTowers"),
  leftBuilding:
    document.querySelector("#introLayerLeftBuilding") ||
    document.querySelector("#introLeftBuilding"),
  rightBuilding:
    document.querySelector("#introLayerRightBuilding") ||
    document.querySelector("#introRightBuilding")
};

const introBubbles = {
  citong:
    document.querySelector('.intro-bubble[data-bubble="citong"]') ||
    document.querySelector("#bubbleCitong"),
  towers:
    document.querySelector('.intro-bubble[data-bubble="towers"]') ||
    document.querySelector("#bubbleTowers"),
  leftBuilding:
    document.querySelector('.intro-bubble[data-bubble="left-building"]') ||
    document.querySelector("#bubbleLeftBuilding"),
  rightBuilding:
    document.querySelector('.intro-bubble[data-bubble="right-building"]') ||
    document.querySelector("#bubbleRightBuilding")
};

const scoreBox = document.querySelector("#scoreBox");
const blessingCards = document.querySelectorAll(".blessing-card");
const blessingText = document.querySelector("#blessingText");
const beatPoints = document.querySelectorAll(".beat-point");
const nextBtns = document.querySelectorAll(".next-btn");

const stampOverlay = document.querySelector("#stampOverlay");
const stampDropImg = document.querySelector("#stampDropImg");
const stampTicketWrap = document.querySelector("#stampTicketWrap");
const stampPlacedLayer = document.querySelector("#stampPlacedLayer");
const sideTicketStampSlots = document.querySelectorAll("#sideTicketStamps [data-stamp-slot]");

const state = {
  currentScene: 1,
  selectedPuppet: "",
  blessing: "",
  progress: {
    street: false,
    listen: false,
    score: false,
    awake: false,
    blessing: false,
    show: false
  }
};

const puppetMap = {
  xiaosheng: {
    src: "./assets/puppets/puppet_xiaosheng.png",
    name: "小生木偶"
  },
  huadan: {
    src: "./assets/puppets/puppet_huadan.png",
    name: "花旦木偶"
  },
  choujue: {
    src: "./assets/puppets/puppet_choujue.png",
    name: "丑角木偶"
  }
};

const blessingMap = {
  success: "愿我今日行路有风，所遇皆顺。",
  inspiration: "愿我灵感如南音入耳，慢慢生长。",
  luck: "愿我把好运牵在手中，轻轻登场。"
};

const stampMap = {
  street: {
    src: "./assets/stamps/stamp_street.png",
    index: 0
  },
  listen: {
    src: "./assets/stamps/stamp_listen.png",
    index: 1
  },
  score: {
    src: "./assets/stamps/stamp_score.png",
    index: 2
  },
  awake: {
    src: "./assets/stamps/stamp_awake.png",
    index: 3
  },
  blessing: {
    src: "./assets/stamps/stamp_blessing.png",
    index: 4
  },
  show: {
    src: "./assets/stamps/stamp_show.png",
    index: 5
  }
};

const stampPositions = [
  { x: "27.8%", y: "69.2%" },
  { x: "50.0%", y: "69.2%" },
  { x: "72.2%", y: "69.2%" },
  { x: "27.8%", y: "81.0%" },
  { x: "50.0%", y: "81.0%" },
  { x: "72.2%", y: "81.0%" }
];

let eaveMaskPaths = [];
let eaveMainMaskPath = null;
let eaveBrushPoint = null;
let eaveFullMaskRect = null;
let eaveMaskReady = false;

let scene02EntryStarted = false;
let scene02IntroPlayed = false;
let scene02IntroPlaying = false;

let scene02CurrentIndex = 0;
let scene02Locked = false;
let brickDragActive = false;
let brickMaxProgress = 0;
let windowDragActive = false;
let windowStartX = 0;

const scene02Order = ["door", "eave", "brick", "window"];

const scene02Steps = {
  door: false,
  eave: false,
  brick: false,
  window: false
};

const scene02Meta = {
  door: {
    title: "第一处：轻敲木门",
    text: "先敲一敲老街木门，听听门后有没有戏声回应。",
    doneTitle: "木门轻响",
    doneText: "门环一响，像把沉睡的街巷轻轻唤醒。"
  },
  eave: {
    title: "第二处：描屋檐",
    text: "长按描摹屋檐，让燕尾脊从雾色里慢慢显出来。",
    doneTitle: "燕尾初现",
    doneText: "屋檐向两侧微微扬起，像一笔写进天空的闽南线条。"
  },
  brick: {
    title: "第三处：擦红砖",
    text: "按住并擦拭墙面，把藏在街巷里的红砖纹理唤出来。",
    doneTitle: "红砖显影",
    doneText: "砖色一点点透出来，老街的烟火气也跟着浮现。"
  },
  window: {
    title: "第四处：推花窗",
    text: "顺着窗后的光，把花窗慢慢推开，寻找通往戏台的入口。",
    doneTitle: "花窗透光",
    doneText: "窗格被推开，里面的灯影和南音声一起涌了出来。"
  }
};

const scene02IntroSteps = [
  {
    key: "citong",
    summary: "刺桐花映着古厝飞檐，也让泉州自古有了“刺桐城”的名字。",
    duration: 2800
  },
  {
    key: "towers",
    summary: "远处的东西塔，是泉州古城天际线里最醒目的历史记忆。",
    duration: 3000
  },
  {
    key: "leftBuilding",
    summary: "红砖古厝、石脚与花窗，勾勒出泉州街巷最温柔的生活肌理。",
    duration: 3000
  },
  {
    key: "rightBuilding",
    summary: "骑楼、灯笼与招幡，把老街的人间烟火与戏影慢慢点亮。",
    duration: 3000
  }
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* ===============================
   全局音频系统
================================ */

const audioMap = {
  bgmBase: "./assets/audio/bgm_base_loop.mp3",
  nanyinTrack: "./assets/audio/nanyin_track_01.mp3",

  pipa: "./assets/audio/instrument_pipa.mp3",
  sanxian: "./assets/audio/instrument_sanxian.mp3",
  xiao: "./assets/audio/instrument_xiao.mp3",
  paiban: "./assets/audio/instrument_paiban.mp3",

  stampHit: "./assets/audio/stamp_hit.mp3",
  paperUnfold: "./assets/audio/paper_unfold.mp3",
  uiTap: "./assets/audio/ui_tap.mp3",
  endingChime: "./assets/audio/ending_chime.mp3",
  softWhoosh: "./assets/audio/soft_whoosh.mp3",
uiSelect: "./assets/audio/ui_select.mp3",
stoneProgress: "./assets/audio/stone_progress.mp3"
};

const sounds = {};

Object.entries(audioMap).forEach(([key, src]) => {
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = 0.65;
  sounds[key] = audio;
});

if (sounds.bgmBase) {
  sounds.bgmBase.loop = true;
  sounds.bgmBase.volume = 0.28;
}

if (sounds.nanyinTrack) {
  sounds.nanyinTrack.loop = true;
  sounds.nanyinTrack.volume = 0.55;
}

let audioStarted = false;
let userMusicEnabled = localStorage.getItem("puppetH5MusicEnabled") !== "false";

function setAllAudioMuted(muted) {
  Object.values(sounds).forEach((audio) => {
    audio.muted = muted;
  });
}

function pauseAllAudio() {
  Object.values(sounds).forEach((audio) => {
    try {
      audio.pause();
    } catch (error) {}
  });
}

function updateMusicToggleUI() {
  if (!musicToggleBtn) return;

  musicToggleBtn.classList.toggle("is-on", userMusicEnabled);
  musicToggleBtn.classList.toggle("is-off", !userMusicEnabled);

  musicToggleBtn.setAttribute("aria-pressed", userMusicEnabled ? "true" : "false");
  musicToggleBtn.setAttribute("aria-label", userMusicEnabled ? "关闭音乐" : "打开音乐");

  const text = musicToggleBtn.querySelector(".music-toggle-text");
  if (text) {
    text.textContent = userMusicEnabled ? "开" : "关";
  }
}

function toggleMusic() {
  userMusicEnabled = !userMusicEnabled;
  localStorage.setItem("puppetH5MusicEnabled", userMusicEnabled ? "true" : "false");

  setAllAudioMuted(!userMusicEnabled);
  updateMusicToggleUI();

  if (!userMusicEnabled) {
    pauseAllAudio();
    return;
  }

  audioStarted = true;
  handleSceneAudio(state.currentScene);
}

function playSound(key, restart = true) {
  if (!userMusicEnabled) return;

  const audio = sounds[key];
  if (!audio) return;

  try {
    if (restart) {
      audio.currentTime = 0;
    }

    audio.play().catch(() => {});
  } catch (error) {}
}

function stopSound(key) {
  const audio = sounds[key];
  if (!audio) return;

  try {
    audio.pause();
    audio.currentTime = 0;
  } catch (error) {}
}

function stopInstrumentSounds() {
  ["pipa", "xiao", "sanxian", "paiban"].forEach((key) => {
    stopSound(key);
  });
}

function startAudioOnce() {
  if (audioStarted) return;
  if (!userMusicEnabled) return;

  audioStarted = true;

  if (state.currentScene !== 7) {
    playSound("bgmBase", false);
  }
}

function handleSceneAudio(sceneNum) {
  if (!userMusicEnabled) {
    pauseAllAudio();
    return;
  }

  stopInstrumentSounds();

  if (!audioStarted) return;

  if (sceneNum === 7) {
    stopSound("bgmBase");
    playSound("nanyinTrack", false);
    return;
  }

  stopSound("nanyinTrack");

  if (sceneNum !== 7) {
    playSound("bgmBase", false);
  }

  if (sceneNum === 8) {
    playSound("endingChime");
  }
}

function playInstrumentSound(key) {
  const map = {
    pipa: "pipa",
    dongxiao: "xiao",
    xiao: "xiao",
    sanxian: "sanxian",
    paiban: "paiban"
  };

  const soundKey = map[key];

  if (!soundKey) return;

  stopInstrumentSounds();
  playSound(soundKey);
}

document.addEventListener(
  "pointerdown",
  () => {
    startAudioOnce();
  },
  { once: true }
);

if (musicToggleBtn) {
  musicToggleBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleMusic();
  });
}

function showScene(num) {
  state.currentScene = num;

  handleSceneAudio(num);

  scenes.forEach((scene) => {
    scene.classList.remove("active");
  });

  const target = document.querySelector(`#scene${String(num).padStart(2, "0")}`);

  if (target) {
    target.classList.add("active");
  }

  updateSelectedPuppet();

  if (num === 2) {
    resetScene02Runtime();

    requestAnimationFrame(() => {
      initEaveDrawingLayer();
    });

    setTimeout(() => {
      startScene02EntryProgress();
    }, 420);
  }

  if (num === 3) {
    resetScene03Runtime();
  }

  if (num === 4) {
    resetScene04Runtime();
  }

  if (num === 5) {
    resetScene05Runtime();
  }

  if (num === 6) {
  resetScene06Runtime();
}

if (num === 7) {
  resetScene07Runtime();
}
if (num === 8) {
  resetScene08Runtime();
}

}

function resetScene02Runtime() {
  scene02EntryStarted = false;
  scene02IntroPlayed = false;
  scene02IntroPlaying = false;
  scene02CurrentIndex = 0;
  scene02Locked = false;
  brickDragActive = false;
  brickMaxProgress = 0;
  windowDragActive = false;
  windowStartX = 0;

  scene02Steps.door = false;
  scene02Steps.eave = false;
  scene02Steps.brick = false;
  scene02Steps.window = false;

  if (!scene02) return;

  scene02.classList.remove(
    "scene02-entered",
    "playing-intro",
    "intro-ready-bg",
    "intro-finished",
    "stage-door",
    "stage-eave",
    "stage-brick",
    "stage-window",
    "scene02-open",
    "door-awake"
  );

  scene02.style.setProperty("--brick-progress", "0%");
  scene02.style.setProperty("--hold-progress", "0%");
  scene02.style.setProperty("--window-progress", "0%");
  scene02.style.setProperty("--window-open-opacity", "0");
  scene02.style.setProperty("--window-close-opacity", "1");
  scene02.style.setProperty("--window-light-opacity", "0");
  scene02.style.setProperty("--window-y", "0px");
  scene02.style.setProperty("--window-scale", "1");

  if (scene02EntryProgress) {
    scene02EntryProgress.classList.remove("is-loading");
  }

  if (scene02LayerIntro) {
    scene02LayerIntro.style.display = "";
    scene02LayerIntro.classList.remove("fade-out");
  }

  if (scene02NextBtn) {
    scene02NextBtn.disabled = true;
    scene02NextBtn.textContent = "进入戏台";
  }

  resetIntroVisualState();
  updateScene02Guide();
  updateScene02Control();
}

function updateSelectedPuppet() {
  if (!state.selectedPuppet) return;

  const puppet = puppetMap[state.selectedPuppet];

  if (!puppet) return;

  selectedPuppetImgs.forEach((img) => {
    img.src = puppet.src;
    img.alt = puppet.name;
  });
}

/* ===============================
   盖章：落下后留在戏票上
================================ */

function getStampInfo(key) {
  return stampMap[key] || null;
}

function getStampPositionByKey(key) {
  const info = getStampInfo(key);
  if (!info) return stampPositions[0];

  return stampPositions[info.index] || stampPositions[0];
}

function getStampSrcByKey(key) {
  const info = getStampInfo(key);
  return info ? info.src : "";
}

function getEarnedStampKeys(extraKey = "") {
  const keys = Object.keys(state.progress).filter((key) => state.progress[key]);

  if (extraKey && !keys.includes(extraKey)) {
    keys.push(extraKey);
  }

  return keys;
}

function createPlacedStampElement(key, isNew = false) {
  const src = getStampSrcByKey(key);
  const pos = getStampPositionByKey(key);

  if (!src || !pos) return null;

  const img = document.createElement("img");
  img.src = src;
  img.alt = "已获得印章";
  img.dataset.stampKey = key;
  img.style.left = pos.x;
  img.style.top = pos.y;

  if (isNew) {
    img.classList.add("just-added");
  }

  return img;
}

function renderOverlayPlacedStamps(extraKey = "") {
  if (!stampPlacedLayer) return;

  stampPlacedLayer.innerHTML = "";

  const keys = getEarnedStampKeys(extraKey);

  keys.forEach((key) => {
    const img = createPlacedStampElement(key, key === extraKey);
    if (img) stampPlacedLayer.appendChild(img);
  });
}

function syncSideTicketStamps() {
  if (!sideTicketStampSlots.length) return;

  sideTicketStampSlots.forEach((slot) => {
    const key = slot.dataset.stampSlot;
    slot.classList.toggle("is-earned", Boolean(state.progress[key]));
  });
}

async function playStampOverlay(key) {
  const info = getStampInfo(key);

  if (!info || !stampOverlay || !stampDropImg || !stampTicketWrap) return;

  const pos = getStampPositionByKey(key);

  renderOverlayPlacedStamps();

  stampTicketWrap.style.setProperty("--stamp-x", pos.x);
  stampTicketWrap.style.setProperty("--stamp-y", pos.y);

  stampDropImg.src = info.src;
  stampDropImg.classList.remove("is-hidden-after-drop");

  stampOverlay.classList.remove("hide");
  stampOverlay.classList.add("show");

  await sleep(320);

  stampOverlay.classList.add("drop");
playSound("stampHit");

  await sleep(680);

  renderOverlayPlacedStamps(key);
  stampDropImg.classList.add("is-hidden-after-drop");

  await sleep(560);

  stampOverlay.classList.add("hide");

  await sleep(300);

  stampOverlay.classList.remove("drop");
  stampOverlay.classList.remove("show");
  stampOverlay.classList.remove("hide");
  stampDropImg.classList.remove("is-hidden-after-drop");

  await sleep(120);
}

async function markProgress(key) {
  if (state.progress[key]) return;

  await playStampOverlay(key);

  state.progress[key] = true;
  syncSideTicketStamps();
}

/* ===============================
   第一幕
================================ */

puppetCards.forEach((card) => {
  card.addEventListener("click", () => {
    const role = card.dataset.puppet;

    if (!role || !puppetMap[role]) return;

    puppetCards.forEach((item) => {
      item.classList.remove(
        "selected",
        "action-xiaosheng",
        "action-huadan",
        "action-choujue"
      );
    });

    card.classList.add("selected");
    card.classList.add(`action-${role}`);
    playSound("uiSelect");

    if (puppetChoices) {
      puppetChoices.classList.add("has-selected");
    }

    state.selectedPuppet = role;

    if (startBtn) {
      startBtn.disabled = false;
      startBtn.textContent = "开始入戏";
      startBtn.classList.add("is-ready");
    }

    updateSelectedPuppet();
  });
});

if (startBtn) {
  startBtn.addEventListener("click", () => {
    if (!state.selectedPuppet) return;

    playSound("paperUnfold");
    showScene(2);
  });
}

/* ===============================
   第二幕：开始前进度条
================================ */

async function startScene02EntryProgress() {
  if (!scene02 || !scene02EntryProgress) return;
  if (scene02EntryStarted) return;

  scene02EntryStarted = true;
  scene02Locked = true;
  playSound("stoneProgress");

  scene02.classList.remove("scene02-entered");

  if (scene02EntryStatus) {
    scene02EntryStatus.textContent = "石板路慢慢亮起，我正走进泉州古街。";
  }

  if (scene02EnterOverlay) {
    scene02EnterOverlay.style.opacity = "1";
    scene02EnterOverlay.style.visibility = "visible";
    scene02EnterOverlay.style.pointerEvents = "auto";
  }

  scene02EntryProgress.classList.remove("is-loading");
  void scene02EntryProgress.offsetWidth;

  await sleep(120);

  scene02EntryProgress.classList.add("is-loading");

  await sleep(2000);

  if (scene02EntryStatus) {
    scene02EntryStatus.textContent = "红砖、灯影与街巷声，正引我靠近戏台。";
  }

  await sleep(450);

  if (scene02EnterOverlay) {
    scene02EnterOverlay.style.opacity = "";
    scene02EnterOverlay.style.visibility = "";
    scene02EnterOverlay.style.pointerEvents = "";
  }

  scene02.classList.add("scene02-entered");

  await sleep(500);

  scene02Locked = false;

  stopSound("stoneProgress");

await playScene02LayerIntro();
}

/* ===============================
   第二幕：开场导览
================================ */

function resetIntroVisualState() {
  Object.values(introLayerMap).forEach((el) => {
    if (!el) return;
    el.classList.remove("is-shown", "is-focus");
  });

  Object.values(introBubbles).forEach((el) => {
    if (!el) return;
    el.classList.remove("is-active");
  });

  if (scene02IntroSummary) {
    scene02IntroSummary.classList.remove("is-active");
  }

  if (scene02IntroConclusion) {
    scene02IntroConclusion.classList.remove("is-active");
  }

  if (scene02LayerIntro) {
    scene02LayerIntro.classList.remove("fade-out");
  }
}

async function playScene02LayerIntro() {
  if (!scene02 || scene02IntroPlayed || scene02IntroPlaying) return;

  scene02IntroPlayed = true;
  scene02IntroPlaying = true;
  scene02Locked = true;

  resetIntroVisualState();

  scene02.classList.add("playing-intro");

  await sleep(450);

  if (scene02IntroSummary) {
    scene02IntroSummary.classList.add("is-active");
  }

  for (const step of scene02IntroSteps) {
    const layer = introLayerMap[step.key];
    const bubble = introBubbles[step.key];

    if (layer) {
      layer.classList.add("is-shown");
      layer.classList.add("is-focus");
    }

    Object.values(introBubbles).forEach((item) => {
      if (item) item.classList.remove("is-active");
    });

    if (bubble) {
      bubble.classList.add("is-active");
    }

    if (scene02IntroSummaryText) {
      scene02IntroSummaryText.textContent = step.summary;
    }

    await sleep(step.duration);

    if (bubble) {
      bubble.classList.remove("is-active");
    }

    if (layer) {
      layer.classList.remove("is-focus");
    }

    await sleep(320);
  }

  if (scene02IntroSummary) {
    scene02IntroSummary.classList.remove("is-active");
  }

  if (scene02IntroConclusion) {
    scene02IntroConclusion.classList.add("is-active");
  }

  await sleep(3400);

  if (scene02IntroConclusion) {
    scene02IntroConclusion.classList.remove("is-active");
  }

  scene02.classList.add("intro-ready-bg");

  await sleep(250);

  if (scene02LayerIntro) {
    scene02LayerIntro.classList.add("fade-out");
  }

  await sleep(850);

  scene02.classList.remove("playing-intro");
  scene02.classList.add("intro-finished");

  if (scene02LayerIntro) {
    scene02LayerIntro.style.display = "none";
  }

  scene02IntroPlaying = false;
  scene02Locked = false;

  setScene02Stage("door");
  updateScene02Guide();
  updateScene02Control();
}

/* ===============================
   第二幕：屋檐绘制
================================ */

function initEaveDrawingLayer() {
  eaveMaskPaths = Array.from(document.querySelectorAll(".eave-mask-path"));

  eaveMainMaskPath =
    document.querySelector(".eave-mask-main") ||
    document.querySelector("#eaveRevealPath") ||
    document.querySelector("#eaveStrokeGuide");

  eaveBrushPoint = document.querySelector("#eaveBrushPoint");

  eaveFullMaskRect = document.querySelector(".eave-mask-full");

if (eaveFullMaskRect) {
  eaveFullMaskRect.setAttribute("x", "500");
  eaveFullMaskRect.setAttribute("width", "0");
  eaveFullMaskRect.setAttribute("opacity", "0");
}

  if (!eaveMaskPaths.length) return;

  eaveMaskPaths.forEach((path) => {
    let length = 0;

    try {
      length = path.getTotalLength();
    } catch (error) {
      length = 1000;
    }

    if (!length || Number.isNaN(length)) {
      length = 1000;
    }

    path.dataset.length = String(length);
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = String(length);
  });

  eaveMaskReady = true;
  updateEaveTrace(0);
}

function updateEaveTrace(progress) {
  if (!eaveMaskReady) {
    initEaveDrawingLayer();
  }

  const safeProgress = Math.max(0, Math.min(progress, 1));

  eaveMaskPaths.forEach((path, index) => {
    const length = Number(path.dataset.length || 1000);
    const delay = index * 0.08;
    const localProgress = Math.max(0, Math.min((safeProgress - delay) / 0.78, 1));

    path.style.strokeDashoffset = String(length * (1 - localProgress));
  });

  if (eaveFullMaskRect) {
  const fullProgress = Math.max(0, Math.min((safeProgress - 0.18) / 0.82, 1));
  const fullWidth = 1000 * fullProgress;
  const fullX = (1000 - fullWidth) / 2;

  eaveFullMaskRect.setAttribute("x", String(fullX));
  eaveFullMaskRect.setAttribute("width", String(fullWidth));
  eaveFullMaskRect.setAttribute("opacity", fullProgress <= 0 ? "0" : String(0.35 + fullProgress * 0.65));
}

  if (eaveBrushPoint && eaveMainMaskPath) {
    const length = Number(eaveMainMaskPath.dataset.length || 1000);

    let point = {
      x: 45,
      y: 218
    };

    try {
      point = eaveMainMaskPath.getPointAtLength(length * safeProgress);
    } catch (error) {
      point = {
        x: 45 + safeProgress * 910,
        y: 218
      };
    }

    eaveBrushPoint.setAttribute("cx", point.x);
    eaveBrushPoint.setAttribute("cy", point.y);
  }
}

function resetEaveDrawing() {
  if (!scene02EaveReveal) return;

  scene02EaveReveal.classList.remove("eave-drawing", "eave-complete");
  updateEaveTrace(0);
}

/* ===============================
   第二幕：阶段控制
================================ */

function setScene02Stage(stage) {
  if (!scene02) return;

  scene02.classList.remove("stage-door", "stage-eave", "stage-brick", "stage-window");
  scene02.classList.add(`stage-${stage}`);

  if (stage === "eave") {
    resetEaveDrawing();
  }
}

function setScene02VisualProgress(step, progress) {
  if (!scene02) return;

  const safeProgress = Math.max(0, Math.min(progress, 1));
  const percent = `${safeProgress * 100}%`;

  if (step === "eave") {
    scene02.style.setProperty("--hold-progress", percent);
    updateEaveTrace(safeProgress);
  }

  if (step === "brick") {
    scene02.style.setProperty("--brick-progress", percent);
  }

  if (step === "window") {
    const openOpacity = safeProgress;
    const closeOpacity = 1 - safeProgress;
    const lightOpacity = Math.min(1, safeProgress * 1.25);
    const windowY = `${-10 * safeProgress}px`;
    const windowScale = `${1 + safeProgress * 0.06}`;

    scene02.style.setProperty("--window-progress", percent);
    scene02.style.setProperty("--window-open-opacity", openOpacity.toFixed(3));
    scene02.style.setProperty("--window-close-opacity", closeOpacity.toFixed(3));
    scene02.style.setProperty("--window-light-opacity", lightOpacity.toFixed(3));
    scene02.style.setProperty("--window-y", windowY);
    scene02.style.setProperty("--window-scale", windowScale);
  }
}

function resetWindowProgress() {
  if (!scene02) return;

  scene02.style.setProperty("--window-progress", "0%");
  scene02.style.setProperty("--window-open-opacity", "0");
  scene02.style.setProperty("--window-close-opacity", "1");
  scene02.style.setProperty("--window-light-opacity", "0");
  scene02.style.setProperty("--window-y", "0px");
  scene02.style.setProperty("--window-scale", "1");
}

function resetHoldProgress() {
  if (!scene02) return;

  scene02.style.setProperty("--hold-progress", "0%");
}

function updateScene02Guide() {
  scene02GuideItems.forEach((item) => {
    const step = item.dataset.stepLabel || item.dataset.step;

    item.classList.remove("is-current", "is-done");

    if (scene02Steps[step]) {
      item.classList.add("is-done");
    }

    if (scene02Order[scene02CurrentIndex] === step && !scene02Steps[step]) {
      item.classList.add("is-current");
    }
  });
}

function updateScene02Control() {
  const current = scene02Order[scene02CurrentIndex];

  Object.values(scene02Controls).forEach((control) => {
    if (control) control.classList.remove("is-active");
  });

  if (!scene02Locked && scene02Controls[current]) {
    scene02Controls[current].classList.add("is-active");
  }

  resetHoldProgress();

  if (current === "eave") {
    resetEaveDrawing();
  }

  if (current === "brick") {
    brickMaxProgress = 0;
    setScene02VisualProgress("brick", 0);
  }

  if (current === "window") {
    resetWindowProgress();
  }

  if (current && scene02Meta[current]) {
    if (scene02ActionTitle) {
      scene02ActionTitle.textContent = scene02Meta[current].title;
    }

    if (scene02DiscoveryText) {
      scene02DiscoveryText.textContent = scene02Meta[current].text;
    }
  }
}

function hideScene02Controls() {
  Object.values(scene02Controls).forEach((control) => {
    if (control) control.classList.remove("is-active");
  });
}

async function showScene02Note(text, duration = 1700) {
  if (!scene02CultureNote) return;

  scene02CultureNote.textContent = text;
  scene02CultureNote.classList.add("show");

  await sleep(duration);

  scene02CultureNote.classList.remove("show");

  await sleep(280);
}

async function completeScene02Step(step) {
  if (scene02Locked) return;

  const expectedStep = scene02Order[scene02CurrentIndex];

  if (step !== expectedStep) return;

  scene02Locked = true;
  scene02Steps[step] = true;

  hideScene02Controls();
  updateScene02Guide();

  if (scene02ActionTitle) {
    scene02ActionTitle.textContent = scene02Meta[step].doneTitle;
  }

  if (scene02DiscoveryText) {
    scene02DiscoveryText.textContent = scene02Meta[step].doneText;
  }

  if (step === "door") {
    scene02.classList.add("door-awake");

    await sleep(650);

    scene02.classList.remove("door-awake");

    await showScene02Note("轻敲之后，门后的灯影像是悄悄应了一声。");

    scene02CurrentIndex = 1;
    setScene02Stage("eave");

    scene02Locked = false;

    updateScene02Guide();
    updateScene02Control();

    return;
  }

  if (step === "eave") {
    setScene02VisualProgress("eave", 1);

    if (scene02EaveReveal) {
      scene02EaveReveal.classList.remove("eave-drawing");
      scene02EaveReveal.classList.add("eave-complete");
    }

    if (scene02EaveHoldBtn) {
      scene02EaveHoldBtn.classList.remove("is-holding");
    }

    await showScene02Note(
      "燕尾脊从笔触里舒展开来，像老街抬起的一弯眉眼。",
      1900
    );

    resetEaveDrawing();

    scene02CurrentIndex = 2;

    setScene02Stage("brick");
    setScene02VisualProgress("brick", 0);

    scene02Locked = false;

    updateScene02Guide();
    updateScene02Control();

    return;
  }

  if (step === "brick") {
    setScene02VisualProgress("brick", 1);

    await showScene02Note("红砖纹理慢慢显出，像把街巷里的日子一层层擦亮。");

    scene02.style.setProperty("--brick-progress", "0%");

    scene02CurrentIndex = 3;

    setScene02Stage("window");
    resetWindowProgress();

    scene02Locked = false;

    updateScene02Guide();
    updateScene02Control();

    return;
  }

  if (step === "window") {
    setScene02VisualProgress("window", 1);

    await sleep(240);

    scene02.classList.add("scene02-open");

    await showScene02Note("花窗一开，戏台的光先走出来，南音也跟着近了。", 1500);

    await markProgress("street");

    if (scene02NextBtn) {
      scene02NextBtn.disabled = false;
      scene02NextBtn.textContent = "进入戏台";
    }

    if (scene02ActionTitle) {
      scene02ActionTitle.textContent = "戏台已显现";
    }

    if (scene02DiscoveryText) {
      scene02DiscoveryText.textContent =
        "我从花影、砖墙和灯影之间穿过，终于看见通向南音戏台的入口。";
    }

    scene02Locked = false;

    return;
  }
}

/* ===============================
   第二幕：木门
================================ */

function handleDoorTap() {
  if (scene02Locked) return;
  if (scene02Order[scene02CurrentIndex] !== "door") return;

  setTimeout(() => {
    completeScene02Step("door");
  }, 220);
}

if (scene02DoorBtn) {
  scene02DoorBtn.addEventListener("click", handleDoorTap);
}

if (scene02DoorClue) {
  scene02DoorClue.addEventListener("click", handleDoorTap);
}

/* ===============================
   第二幕：屋檐长按
================================ */

if (scene02EaveHoldBtn) {
  let holdTimer = null;
  let holdStart = 0;
  const holdDuration = 1450;

  function stopEaveHold(reset = true) {
    if (holdTimer) {
      cancelAnimationFrame(holdTimer);
      holdTimer = null;
    }

    scene02EaveHoldBtn.classList.remove("is-holding");

    if (reset && !scene02Steps.eave) {
      if (scene02EaveReveal) {
        scene02EaveReveal.classList.remove("eave-drawing", "eave-complete");
      }

      setScene02VisualProgress("eave", 0);
      resetHoldProgress();
    }
  }

  function tickEaveHold() {
    const elapsed = performance.now() - holdStart;
    const progress = Math.min(elapsed / holdDuration, 1);

    setScene02VisualProgress("eave", progress);

    if (progress >= 1) {
      stopEaveHold(false);
      completeScene02Step("eave");
      return;
    }

    holdTimer = requestAnimationFrame(tickEaveHold);
  }

  scene02EaveHoldBtn.addEventListener("pointerdown", (event) => {
    if (scene02Locked) return;
    if (scene02Order[scene02CurrentIndex] !== "eave") return;

    initEaveDrawingLayer();

    if (scene02EaveReveal) {
      scene02EaveReveal.classList.remove("eave-complete");
      scene02EaveReveal.classList.add("eave-drawing");
    }

    scene02EaveHoldBtn.classList.add("is-holding");

    holdStart = performance.now();

    scene02EaveHoldBtn.setPointerCapture(event.pointerId);

    tickEaveHold();
  });

  scene02EaveHoldBtn.addEventListener("pointerup", () => stopEaveHold(true));
  scene02EaveHoldBtn.addEventListener("pointerleave", () => stopEaveHold(true));
  scene02EaveHoldBtn.addEventListener("pointercancel", () => stopEaveHold(true));
}

/* ===============================
   第二幕：红砖擦拭
================================ */

if (scene02BrickPad) {
  function updateBrickByClientX(clientX) {
    if (scene02Locked) return;
    if (scene02Order[scene02CurrentIndex] !== "brick") return;

    const rect = scene02BrickPad.getBoundingClientRect();

    let progress = (clientX - rect.left) / rect.width;

    progress = Math.max(0, Math.min(progress, 1));
    brickMaxProgress = Math.max(brickMaxProgress, progress);

    setScene02VisualProgress("brick", brickMaxProgress);

    if (brickMaxProgress >= 0.92) {
      brickDragActive = false;
      completeScene02Step("brick");
    }
  }

  scene02BrickPad.addEventListener("pointerdown", (event) => {
  if (scene02Locked) return;
  if (scene02Order[scene02CurrentIndex] !== "brick") return;

  playSound("uiTap");

  brickDragActive = true;
  scene02BrickPad.setPointerCapture(event.pointerId);

  updateBrickByClientX(event.clientX);
});

  scene02BrickPad.addEventListener("pointermove", (event) => {
    if (!brickDragActive) return;

    updateBrickByClientX(event.clientX);
  });

  scene02BrickPad.addEventListener("pointerup", () => {
    brickDragActive = false;
  });

  scene02BrickPad.addEventListener("pointercancel", () => {
    brickDragActive = false;
  });

  scene02BrickPad.addEventListener("pointerleave", () => {
    brickDragActive = false;
  });
}

/* ===============================
   第二幕：花窗拖动
================================ */

if (scene02WindowPad) {
  function updateWindowByClientX(clientX) {
    if (scene02Locked) return;
    if (scene02Order[scene02CurrentIndex] !== "window") return;

    let progress = (clientX - windowStartX) / 130;

    progress = Math.max(0, Math.min(progress, 1));

    setScene02VisualProgress("window", progress);

    if (progress >= 0.88) {
      windowDragActive = false;
      completeScene02Step("window");
    }
  }

  scene02WindowPad.addEventListener("pointerdown", (event) => {
  if (scene02Locked) return;
  if (scene02Order[scene02CurrentIndex] !== "window") return;

  playSound("uiTap");

  windowDragActive = true;
  windowStartX = event.clientX;

  scene02WindowPad.setPointerCapture(event.pointerId);

  updateWindowByClientX(event.clientX);
});

  scene02WindowPad.addEventListener("pointermove", (event) => {
    if (!windowDragActive) return;

    updateWindowByClientX(event.clientX);
  });

  scene02WindowPad.addEventListener("pointerup", () => {
    windowDragActive = false;

    if (!scene02Steps.window) {
      resetWindowProgress();
    }
  });

  scene02WindowPad.addEventListener("pointercancel", () => {
    windowDragActive = false;

    if (!scene02Steps.window) {
      resetWindowProgress();
    }
  });

  scene02WindowPad.addEventListener("pointerleave", () => {
    if (!windowDragActive) return;

    windowDragActive = false;

    if (!scene02Steps.window) {
      resetWindowProgress();
    }
  });
}

updateScene02Guide();
updateScene02Control();

/* ===============================
   第三幕：南音入耳
================================ */

const scene03 = document.querySelector("#scene03");
const scene03NextBtn = document.querySelector("#scene03NextBtn");
const instrumentStatus = document.querySelector("#instrumentStatus");
const scene03CultureTip = document.querySelector("#scene03CultureTip");
const scene03TipLabel = document.querySelector("#scene03TipLabel");
const scene03TipText = document.querySelector("#scene03TipText");
const scene03GongcheLine = document.querySelector("#scene03GongcheLine");
const scene03Instruments = document.querySelectorAll("#scene03 .scene03-instrument");

const activeInstruments = new Set();

const scene03Order = ["pipa", "dongxiao", "sanxian", "paiban"];

const scene03InstrumentInfo = {
  pipa: {
    name: "琵琶",
    label: "南音琵琶",
    status: "琵琶声已亮。接着听出洞箫。",
    tip: "拨弦如语，引出南音的幽远与细腻。"
  },
  dongxiao: {
    name: "洞箫",
    label: "南音洞箫",
    status: "洞箫声已亮。接着听出三弦。",
    tip: "一管清气，吹开南音的空灵与悠长。"
  },
  sanxian: {
    name: "三弦",
    label: "南音三弦",
    status: "三弦声已亮。最后听出拍板。",
    tip: "三线清越，勾勒出南音的节奏与骨架。"
  },
  paiban: {
    name: "拍板",
    label: "南音拍板",
    status: "四部声源已经点亮，第一行工乂谱浮现。",
    tip: "板起板落，定住南音的节拍与气口。"
  }
};

let scene03TypingTimer = null;
let scene03TypingEndTimer = null;

function clearScene03Typing() {
  if (scene03TypingTimer) {
    clearTimeout(scene03TypingTimer);
    scene03TypingTimer = null;
  }

  if (scene03TypingEndTimer) {
    clearTimeout(scene03TypingEndTimer);
    scene03TypingEndTimer = null;
  }
}

function hideScene03Tip() {
  if (!scene03CultureTip) return;

  clearScene03Typing();

  scene03CultureTip.classList.remove(
    "show",
    "tip-start",
    "tip-pipa",
    "tip-dongxiao",
    "tip-sanxian",
    "tip-paiban"
  );

  scene03CultureTip.classList.add("tip-start");

  if (scene03TipLabel) {
    scene03TipLabel.textContent = "南音小记";
  }

  if (scene03TipText) {
    scene03TipText.textContent = "";
    scene03TipText.classList.remove("typing");
  }
}

function typeScene03Text(text, speed = 60) {
  if (!scene03TipText) return;

  clearScene03Typing();

  scene03TipText.textContent = "";
  scene03TipText.classList.add("typing");

  let index = 0;

  function step() {
    scene03TipText.textContent = text.slice(0, index);

    if (index < text.length) {
      index += 1;
      scene03TypingTimer = setTimeout(step, speed);
    } else {
      scene03TypingEndTimer = setTimeout(() => {
        scene03TipText.classList.remove("typing");
      }, 180);
    }
  }

  step();
}

function getScene03CurrentKey() {
  return scene03Order[activeInstruments.size] || "";
}

function updateScene03Status() {
  if (!instrumentStatus) return;

  const currentKey = getScene03CurrentKey();

  if (activeInstruments.size === 0) {
    instrumentStatus.textContent = "点击亮起的乐器，辨认南音声源。";
    return;
  }

  if (activeInstruments.size < scene03Order.length) {
    const currentName = scene03InstrumentInfo[currentKey].name;
    instrumentStatus.textContent = `我已经听出 ${activeInstruments.size} 件乐器。下一件：${currentName}。`;
    return;
  }

  instrumentStatus.textContent = "四部声源已经点亮，第一行工乂谱在舞台前沿浮现。";
}

function updateScene03InstrumentState() {
  const currentKey = getScene03CurrentKey();

  scene03Instruments.forEach((item) => {
    const key = item.dataset.instrument;

    item.classList.remove("is-available", "is-locked");

    if (activeInstruments.has(key)) {
      item.classList.add("active");
      return;
    }

    item.classList.remove("active");

    if (key === currentKey) {
      item.classList.add("is-available");
    } else {
      item.classList.add("is-locked");
    }
  });
}

function setScene03TipPosition(key) {
  if (!scene03CultureTip) return;

  scene03CultureTip.classList.remove(
    "tip-start",
    "tip-pipa",
    "tip-dongxiao",
    "tip-sanxian",
    "tip-paiban"
  );

  if (key && scene03InstrumentInfo[key]) {
    scene03CultureTip.classList.add(`tip-${key}`);
  } else {
    scene03CultureTip.classList.add("tip-start");
  }
}

function showScene03Tip(text, key = "", label = "南音小记") {
  if (!scene03CultureTip) return;

  if (scene03TipLabel) {
    scene03TipLabel.textContent = label;
  }

  setScene03TipPosition(key);
  scene03CultureTip.classList.add("show");
  typeScene03Text(text, 60);
}

function triggerScene03Pulse() {
  if (!scene03) return;

  scene03.classList.remove("scene03-pulse");
  void scene03.offsetWidth;
  scene03.classList.add("scene03-pulse");

  window.setTimeout(() => {
    scene03.classList.remove("scene03-pulse");
  }, 1200);
}

function completeScene03() {
  if (!scene03) return;

  scene03.classList.add("scene03-complete");
  hideScene03Tip();

  if (scene03NextBtn) {
    scene03NextBtn.disabled = false;
    scene03NextBtn.textContent = "进入工乂谱";
  }

  if (scene03GongcheLine) {
  scene03GongcheLine.setAttribute("aria-hidden", "false");

  scene03GongcheLine.classList.remove("is-pop");
  void scene03GongcheLine.offsetWidth;
  scene03GongcheLine.classList.add("is-pop");
}

  updateScene03Status();
}

function resetScene03Runtime() {
  activeInstruments.clear();
  clearScene03Typing();

  if (!scene03) return;

  scene03.classList.remove("scene03-complete", "scene03-pulse");

  if (scene03NextBtn) {
    scene03NextBtn.disabled = true;
    scene03NextBtn.textContent = "听齐四声部后继续";
  }

  if (scene03GongcheLine) {
    scene03GongcheLine.setAttribute("aria-hidden", "true");
  }

  hideScene03Tip();
  updateScene03Status();
  updateScene03InstrumentState();
}

function handleInstrumentClick(item) {
  const key = item.dataset.instrument;
  const currentKey = getScene03CurrentKey();

  if (!key || !scene03InstrumentInfo[key]) return;

  if (activeInstruments.has(key)) {
    triggerScene03Pulse();

    showScene03Tip(
      `${scene03InstrumentInfo[key].name}已经点亮，继续寻找下一件乐器。`,
      key,
      scene03InstrumentInfo[key].label
    );

    return;
  }

  if (key !== currentKey) {
    const currentName = scene03InstrumentInfo[currentKey]?.name || "下一件乐器";

    showScene03Tip(
      `先听出${currentName}，再继续点亮其他声部。`,
      currentKey,
      "听音提示"
    );

    return;
  }

  activeInstruments.add(key);

playInstrumentSound(key);

const info = scene03InstrumentInfo[key];

  if (instrumentStatus) {
    instrumentStatus.textContent = info.status;
  }

  showScene03Tip(info.tip, key, info.label);
  updateScene03InstrumentState();
  triggerScene03Pulse();

  if (activeInstruments.size >= scene03Order.length) {
  /*
    第四件乐器点亮后：
    先让最后一条打字机完整打完，
    再停顿一会儿，最后弹出第一行工乂谱。
  */
  const typingSpeed = 60;
  const finalTipDuration = info.tip.length * typingSpeed;
  const extraReadDelay = 1300;

  window.setTimeout(() => {
    completeScene03();
  }, finalTipDuration + extraReadDelay);
}
}

scene03Instruments.forEach((item) => {
  item.addEventListener("click", () => {
    handleInstrumentClick(item);
  });
});

updateScene03Status();
updateScene03InstrumentState();

/* ===============================
   第四幕：工乂谱节奏长按交互
================================ */

const scene04 = document.querySelector("#scene04");
const scene04IntroText = document.querySelector("#scene04IntroText");
const scene04IntroContinueBtn = document.querySelector("#scene04IntroContinueBtn");

const scene04ScrollBox = document.querySelector("#scene04ScrollBox");
const scene04ScrollContinueBtn = document.querySelector("#scene04ScrollContinueBtn");

const scene04NextBtn = document.querySelector("#scene04NextBtn");
const scene04Tip = document.querySelector("#scene04Tip");

const scene04RhythmAudio = document.querySelector("#scene04RhythmAudio");
const scene04RhythmStatus = document.querySelector("#scene04RhythmStatus");
const scene04RhythmPlayfield = document.querySelector("#scene04RhythmPlayfield");
const scene04RhythmNotesLayer = document.querySelector("#scene04RhythmNotes");
const scene04HitPads = Array.from(document.querySelectorAll("#scene04 .scene04-hit-pad"));
const scene04RetryBtn = document.querySelector("#scene04RetryBtn");
const scene04RhythmStartBtn = document.querySelector("#scene04RhythmStartBtn");

const scene04IntroCopy =
  "你知道南音工乂谱吗？\n" +
  "它不是普通文字，\n" +
  "而是泉州南音古调留下的路。\n" +
  "我已听见四部声源，\n" +
  "现在顺着谱字与光路，\n" +
  "慢慢拨出泉州南音。";

const scene04RhythmSymbols = ["乂", "工", "六", "思", "一"];

const scene04RhythmPattern = [
  { lane: 0, symbol: "乂", arrive: 3800, hold: 620 },
  { lane: 1, symbol: "工", arrive: 5300, hold: 680 },
  { lane: 2, symbol: "六", arrive: 6800, hold: 620 },
  { lane: 3, symbol: "思", arrive: 8300, hold: 760 },
  { lane: 4, symbol: "一", arrive: 9800, hold: 620 },
  { lane: 1, symbol: "工", arrive: 11300, hold: 680 },
  { lane: 0, symbol: "乂", arrive: 12800, hold: 760 },
  { lane: 2, symbol: "六", arrive: 14300, hold: 620 },
  { lane: 3, symbol: "思", arrive: 15800, hold: 760 },
  { lane: 4, symbol: "一", arrive: 17300, hold: 820 }
];

let scene04IntroTypingTimer = null;
let scene04IntroContinueTimer = null;
let scene04ScrollTimer = null;
let scene04ScrollButtonTimer = null;

let scene04RhythmRAF = null;
let scene04RhythmRunning = false;
let scene04RhythmStartTime = 0;
let scene04RhythmNotes = [];
let scene04HoldingNote = null;
let scene04HoldingLane = -1;
let scene04WarnTimer = null;
let scene04HasPlayedOnce = false;

const scene04FallDuration = 3200;
const scene04HitWindow = 520;
const scene04MissWindow = 720;

function clearScene04IntroTyping() {
  if (scene04IntroTypingTimer) {
    clearTimeout(scene04IntroTypingTimer);
    scene04IntroTypingTimer = null;
  }

  if (scene04IntroContinueTimer) {
    clearTimeout(scene04IntroContinueTimer);
    scene04IntroContinueTimer = null;
  }
}

function clearScene04ScrollTimers() {
  if (scene04ScrollTimer) {
    clearTimeout(scene04ScrollTimer);
    scene04ScrollTimer = null;
  }

  if (scene04ScrollButtonTimer) {
    clearTimeout(scene04ScrollButtonTimer);
    scene04ScrollButtonTimer = null;
  }
}

function stopScene04RhythmLoop() {
  scene04RhythmRunning = false;

  if (scene04RhythmRAF) {
    cancelAnimationFrame(scene04RhythmRAF);
    scene04RhythmRAF = null;
  }

  if (scene04RhythmAudio) {
    scene04RhythmAudio.pause();
    scene04RhythmAudio.currentTime = 0;
  }
}

function startScene04IntroTyping() {
  clearScene04IntroTyping();

  if (!scene04IntroText) {
    showScene04IntroContinueBtn();
    return;
  }

  scene04IntroText.textContent = "";
  scene04IntroText.classList.add("typing");

  if (scene04IntroContinueBtn) {
    scene04IntroContinueBtn.classList.remove("is-visible");
    scene04IntroContinueBtn.disabled = true;
  }

  let index = 0;

  function step() {
    scene04IntroText.textContent = scene04IntroCopy.slice(0, index);

    if (index < scene04IntroCopy.length) {
      index += 1;
      scene04IntroTypingTimer = setTimeout(step, 48);
      return;
    }

    scene04IntroText.classList.remove("typing");

    scene04IntroContinueTimer = setTimeout(() => {
      showScene04IntroContinueBtn();
    }, 2000);
  }

  step();
}

function showScene04IntroContinueBtn() {
  if (!scene04IntroContinueBtn) return;

  scene04IntroContinueBtn.disabled = false;
  scene04IntroContinueBtn.classList.add("is-visible");
}

function enterScene04ScrollAfterIntro() {
  if (!scene04) return;

  /*
    只有第四幕还没进入交互状态时，才能从打字机进入画卷。
    如果已经进入交互页或已经完成交互，就绝不能再回画卷。
  */
  if (
    scene04.classList.contains("scene04-ready") ||
    scene04.classList.contains("scene04-complete") ||
    scoreBox?.classList.contains("done")
  ) {
    return;
  }

  playSound("paperUnfold");
  clearScene04ScrollTimers();

  scene04.classList.remove("scene04-ready", "scene04-complete");
  scene04.classList.add("scene04-scroll-mode");

  if (scene04ScrollBox) {
    scene04ScrollBox.classList.remove("is-open", "is-scrollable");
    scene04ScrollBox.scrollTop = 0;
  }

  if (scene04ScrollContinueBtn) {
    scene04ScrollContinueBtn.classList.remove("is-visible");
    scene04ScrollContinueBtn.disabled = true;
  }

  let buttonShown = false;

  function finishScrollOpen() {
    if (buttonShown) return;

    buttonShown = true;

    if (scene04ScrollBox) {
      scene04ScrollBox.classList.add("is-scrollable");
    }

    showScene04ScrollContinueBtn();
  }

  scene04ScrollTimer = setTimeout(() => {
    if (!scene04ScrollBox) {
      finishScrollOpen();
      return;
    }

    const handleScrollOpenEnd = (event) => {
      if (event.propertyName !== "max-height") return;

      scene04ScrollBox.removeEventListener("transitionend", handleScrollOpenEnd);

      scene04ScrollButtonTimer = setTimeout(() => {
        finishScrollOpen();
      }, 700);
    };

    scene04ScrollBox.addEventListener("transitionend", handleScrollOpenEnd);
    scene04ScrollBox.classList.add("is-open");

    scene04ScrollButtonTimer = setTimeout(() => {
      finishScrollOpen();
    }, 8000);
  }, 260);
}

function showScene04ScrollContinueBtn() {
  if (!scene04ScrollContinueBtn) return;

  scene04ScrollContinueBtn.disabled = false;
  scene04ScrollContinueBtn.classList.add("is-visible");
}

function enterScene04PracticeAfterScroll() {
  if (!scene04) return;

  clearScene04ScrollTimers();

  scene04.classList.remove("scene04-scroll-mode", "scene04-complete");
  scene04.classList.add("scene04-ready");

  if (scene04ScrollContinueBtn) {
    scene04ScrollContinueBtn.classList.remove("is-visible");
    scene04ScrollContinueBtn.disabled = true;
  }

  prepareScene04Practice();
}

if (scene04IntroContinueBtn) {
  scene04IntroContinueBtn.addEventListener("click", () => {
    enterScene04ScrollAfterIntro();
  });
}

if (scene04ScrollContinueBtn) {
  scene04ScrollContinueBtn.addEventListener("click", () => {
    enterScene04PracticeAfterScroll();
  });
}

function setScene04Tip(text, isWarn = false) {
  if (!scene04Tip) return;

  scene04Tip.textContent = text;
  scene04Tip.classList.toggle("warn", isWarn);

  if (isWarn) {
    clearTimeout(scene04WarnTimer);

    scene04WarnTimer = setTimeout(() => {
      scene04Tip.classList.remove("warn");
    }, 520);
  }
}

function updateScene04RhythmStatus() {
  if (!scene04RhythmStatus) return;

  const hitCount = scene04RhythmNotes.filter((note) => note.state === "hit").length;
  const missCount = scene04RhythmNotes.filter((note) => note.state === "missed").length;

  scene04RhythmStatus.textContent = `已点亮 ${hitCount} / ${scene04RhythmPattern.length} 个谱字，漏接 ${missCount} 个。`;
}

function createScene04Note(item, index) {
  const el = document.createElement("div");
  el.className = "scene04-note";
  el.textContent = item.symbol;
  el.style.setProperty("--lane", item.lane);
  el.style.setProperty("--hold-rate", "0");

  if (scene04RhythmNotesLayer) {
    scene04RhythmNotesLayer.appendChild(el);
  }

  return {
    ...item,
    id: index,
    el,
    state: "waiting",
    holdStart: 0,
    holdRate: 0,
    y: -90
  };
}

function clearScene04Notes() {
  if (scene04RhythmNotesLayer) {
    scene04RhythmNotesLayer.innerHTML = "";
  }

  scene04RhythmNotes = [];
  scene04HoldingNote = null;
  scene04HoldingLane = -1;
}

function unlockScene04Next() {
  scene04HasPlayedOnce = true;

  if (scene04NextBtn) {
    scene04NextBtn.disabled = false;
    scene04NextBtn.textContent = "唤醒木偶";
  }

  if (scoreBox) {
    scoreBox.classList.add("done");
  }
}

function prepareScene04Practice() {
  stopScene04RhythmLoop();
  clearScene04Notes();

  if (scene04) {
    scene04.classList.remove("scene04-complete");
    scene04.classList.remove("scene04-scroll-mode");
    scene04.classList.add("scene04-ready");
  }

  if (scoreBox && !scene04HasPlayedOnce) {
    scoreBox.classList.remove("done");
  }

  if (scene04NextBtn && !scene04HasPlayedOnce) {
    scene04NextBtn.disabled = true;
    scene04NextBtn.textContent = "完成工乂谱节奏";
  }

  if (scene04RetryBtn) {
    scene04RetryBtn.classList.remove("is-visible");
  }

  if (scene04RhythmStartBtn) {
    scene04RhythmStartBtn.classList.remove("is-hidden");
    scene04RhythmStartBtn.disabled = false;
  }

  scene04HitPads.forEach((pad) => {
    pad.classList.remove("is-pressing", "is-wrong");
  });

  if (scene04Tip) {
    scene04Tip.classList.remove("warn");
    scene04Tip.textContent = "谱字落到判定线附近时，按住对应字位直到点亮。";
  }

  scene04RhythmNotes = scene04RhythmPattern.map((item, index) => createScene04Note(item, index));

  updateScene04RhythmStatus();
}

function startScene04RhythmGame() {
  if (!scene04RhythmPlayfield) return;

  if (scene04RhythmStartBtn) {
    scene04RhythmStartBtn.classList.add("is-hidden");
    scene04RhythmStartBtn.disabled = true;
  }

  if (scene04RetryBtn) {
    scene04RetryBtn.classList.remove("is-visible");
  }

  scene04RhythmRunning = true;
  scene04RhythmStartTime = performance.now();

  if (scene04RhythmAudio) {
    scene04RhythmAudio.currentTime = 0;
    scene04RhythmAudio.play().catch(() => {});
  }

  setScene04Tip("看准下落谱字，到达判定线时开始长按。");

  scene04RhythmRAF = requestAnimationFrame(updateScene04RhythmFrame);
}

if (scene04RhythmStartBtn) {
  scene04RhythmStartBtn.addEventListener("click", () => {
    startScene04RhythmGame();
  });
}

function getScene04PlayfieldMetrics() {
  const rect = scene04RhythmPlayfield.getBoundingClientRect();

  return {
    width: rect.width || 1,
    height: rect.height || 1,
    hitY: (rect.height || 1) - 82,
    bottomY: (rect.height || 1) - 30
  };
}

function updateScene04NotePosition(note, y) {
  note.y = y;

  if (note.el) {
    note.el.style.transform = `translate(-50%, ${y}px)`;
  }
}

function markScene04NoteHit(note) {
  if (!note || note.state === "hit") return;

  note.state = "hit";

  if (note.el) {
    note.el.classList.remove("is-holding");
    note.el.classList.add("is-hit");
  }

  if (scene04HoldingNote === note) {
    scene04HoldingNote = null;
    scene04HoldingLane = -1;
  }

  updateScene04RhythmStatus();
  setScene04Tip(`${note.symbol} 已点亮，继续接住下一枚谱字。`);

  setTimeout(() => {
    if (note.el && note.el.parentNode) {
      note.el.parentNode.removeChild(note.el);
    }
  }, 430);

  checkScene04RhythmFinish();
}

function markScene04NoteMissed(note) {
  if (!note || note.state === "hit" || note.state === "missed") return;

  note.state = "missed";

  const metrics = getScene04PlayfieldMetrics();
  updateScene04NotePosition(note, metrics.bottomY);

  if (note.el) {
    note.el.classList.remove("is-holding");
    note.el.classList.add("is-visible", "is-missed");
    note.el.style.setProperty("--hold-rate", "0");
  }

  if (scene04HoldingNote === note) {
    scene04HoldingNote = null;
    scene04HoldingLane = -1;
  }

  updateScene04RhythmStatus();
  setScene04Tip(`${note.symbol} 掉到底部了。完成这一轮后可继续，也可再试一次。`, true);

  checkScene04RhythmFinish();
}

function updateScene04RhythmFrame(now) {
  if (!scene04RhythmRunning) return;

  const elapsed = now - scene04RhythmStartTime;
  const metrics = getScene04PlayfieldMetrics();
  const startY = -72;
  const targetY = metrics.hitY;
  const missY = metrics.bottomY;

  scene04RhythmNotes.forEach((note) => {
    if (note.state === "hit" || note.state === "missed") return;

    const spawnAt = note.arrive - scene04FallDuration;

    if (elapsed < spawnAt) return;

    if (note.state === "waiting") {
      note.state = "falling";

      if (note.el) {
        note.el.classList.add("is-visible");
      }
    }

    if (note.state === "holding") {
      const holdRate = Math.min((now - note.holdStart) / note.hold, 1);
      note.holdRate = holdRate;

      if (note.el) {
        note.el.style.setProperty("--hold-rate", holdRate.toFixed(3));
      }

      if (holdRate >= 1) {
        markScene04NoteHit(note);
        return;
      }
    }

    if (note.state === "falling" || note.state === "holding") {
      const fallRate = Math.max(0, Math.min((elapsed - spawnAt) / scene04FallDuration, 1.18));
      const y = startY + (targetY - startY) * fallRate;

      updateScene04NotePosition(note, y);

      if (elapsed > note.arrive + scene04MissWindow && note.state !== "holding") {
        markScene04NoteMissed(note);
        updateScene04NotePosition(note, missY);
      }
    }
  });

  scene04RhythmRAF = requestAnimationFrame(updateScene04RhythmFrame);
}

function findScene04TouchableNote(lane) {
  if (!scene04RhythmRunning) return null;

  const elapsed = performance.now() - scene04RhythmStartTime;

  let best = null;
  let bestDelta = Infinity;

  scene04RhythmNotes.forEach((note) => {
    if (note.lane !== lane) return;
    if (note.state !== "falling") return;

    const delta = Math.abs(elapsed - note.arrive);

    if (delta <= scene04HitWindow && delta < bestDelta) {
      best = note;
      bestDelta = delta;
    }
  });

  return best;
}

function pressScene04Pad(pad, event) {
  if (!scene04 || !scene04.classList.contains("scene04-ready")) return;

  if (!scene04RhythmRunning) {
    setScene04Tip("先点击“开始接谱”，再按照下落谱字长按。", true);
    return;
  }

  const lane = Number(pad.dataset.lane);

  pad.classList.add("is-pressing");

  try {
    pad.setPointerCapture(event.pointerId);
  } catch (error) {}

  const note = findScene04TouchableNote(lane);

  if (!note) {
    pad.classList.remove("is-wrong");
    void pad.offsetWidth;
    pad.classList.add("is-wrong");

    const symbol = scene04RhythmSymbols[lane] || "谱字";
    setScene04Tip(`等 ${symbol} 下落到判定线附近，再开始长按。`, true);
    return;
  }

  note.state = "holding";
  note.holdStart = performance.now();

  if (note.el) {
    note.el.classList.add("is-holding");
  }

  scene04HoldingNote = note;
  scene04HoldingLane = lane;

  setScene04Tip(`按住 ${note.symbol} 不放，让谱字完成发光。`);
}

function releaseScene04Pad(pad, event) {
  pad.classList.remove("is-pressing");

  try {
    pad.releasePointerCapture(event.pointerId);
  } catch (error) {}

  if (!scene04HoldingNote) return;

  const lane = Number(pad.dataset.lane);

  if (scene04HoldingLane !== lane) return;

  if (scene04HoldingNote.state === "holding") {
    scene04HoldingNote.state = "falling";
    scene04HoldingNote.holdStart = 0;
    scene04HoldingNote.holdRate = 0;

    if (scene04HoldingNote.el) {
      scene04HoldingNote.el.classList.remove("is-holding");
      scene04HoldingNote.el.style.setProperty("--hold-rate", "0");
    }

    setScene04Tip("松得太早了，要长按到谱字完全点亮。", true);
  }

  scene04HoldingNote = null;
  scene04HoldingLane = -1;
}

scene04HitPads.forEach((pad) => {
  pad.addEventListener("pointerdown", (event) => {
    pressScene04Pad(pad, event);
  });

  pad.addEventListener("pointerup", (event) => {
    releaseScene04Pad(pad, event);
  });

  pad.addEventListener("pointercancel", (event) => {
    releaseScene04Pad(pad, event);
  });

  pad.addEventListener("pointerleave", (event) => {
    if (pad.classList.contains("is-pressing")) {
      releaseScene04Pad(pad, event);
    }
  });
});

function checkScene04RhythmFinish() {
  const finished = scene04RhythmNotes.every(
    (note) => note.state === "hit" || note.state === "missed"
  );

  if (!finished) return;

  const missCount = scene04RhythmNotes.filter((note) => note.state === "missed").length;

  scene04RhythmRunning = false;

  if (scene04RhythmRAF) {
    cancelAnimationFrame(scene04RhythmRAF);
    scene04RhythmRAF = null;
  }

  if (scene04RhythmAudio) {
    scene04RhythmAudio.pause();
  }

  if (scene04) {
    scene04.classList.remove("scene04-scroll-mode");
    scene04.classList.add("scene04-ready", "scene04-complete");
  }

  unlockScene04Next();

  if (scene04RetryBtn) {
    scene04RetryBtn.classList.add("is-visible");
  }

  if (missCount > 0) {
    setScene04Tip(`这一轮漏接了 ${missCount} 个谱字。可以进入下一幕，也可以点“再试一次”重新练习。`, true);
  } else {
    setScene04Tip("全部谱字都已接住，工乂谱的声路被我点亮了。");
  }
}

if (scene04RetryBtn) {
  scene04RetryBtn.addEventListener("click", () => {
    prepareScene04Practice();
  });
}

function resetScene04Runtime() {
  clearScene04IntroTyping();
  clearScene04ScrollTimers();
  stopScene04RhythmLoop();

  scene04HasPlayedOnce = false;

  if (!scene04) return;

  scene04.classList.remove(
    "scene04-ready",
    "scene04-scroll-mode",
    "scene04-complete",
    "scene04-vibrate"
  );

  if (scene04IntroText) {
    scene04IntroText.textContent = "";
    scene04IntroText.classList.remove("typing");
  }

  if (scene04IntroContinueBtn) {
    scene04IntroContinueBtn.classList.remove("is-visible");
    scene04IntroContinueBtn.disabled = true;
  }

  if (scene04ScrollBox) {
    scene04ScrollBox.classList.remove("is-open", "is-scrollable");
    scene04ScrollBox.scrollTop = 0;
  }

  if (scene04ScrollContinueBtn) {
    scene04ScrollContinueBtn.classList.remove("is-visible");
    scene04ScrollContinueBtn.disabled = true;
  }

  clearScene04Notes();

  if (scoreBox) {
    scoreBox.classList.remove("done");
  }

  if (scene04NextBtn) {
    scene04NextBtn.disabled = true;
    scene04NextBtn.textContent = "完成工乂谱节奏";
  }

  if (scene04RetryBtn) {
    scene04RetryBtn.classList.remove("is-visible");
  }

  if (scene04RhythmStartBtn) {
    scene04RhythmStartBtn.classList.remove("is-hidden");
    scene04RhythmStartBtn.disabled = false;
  }

  if (scene04Tip) {
    scene04Tip.classList.remove("warn");
    scene04Tip.textContent = "谱字落到判定线附近时，按住对应字位直到点亮。";
  }

  startScene04IntroTyping();
}

/* ===============================
   第五幕：偶身初醒 分层木偶版
================================ */

const scene05 = document.querySelector("#scene05");
const scene05GuideCard = document.querySelector("#scene05GuideCard");
const scene05GuideText = document.querySelector("#scene05GuideText");
const scene05StepTitle = document.querySelector("#scene05StepTitle");
const scene05StepText = document.querySelector("#scene05StepText");
const scene05NextBtn = document.querySelector("#scene05NextBtn");
const scene05RoleIntro = document.querySelector("#scene05RoleIntro");
const scene05RoleImg = document.querySelector("#scene05RoleImg");
const scene05RoleTitle = document.querySelector("#scene05RoleTitle");
const scene05RoleText = document.querySelector("#scene05RoleText");
const scene05RoleTags = document.querySelector("#scene05RoleTags");
const scene05RolePrevBtn = document.querySelector("#scene05RolePrevBtn");
const scene05RoleNextBtn = document.querySelector("#scene05RoleNextBtn");
const scene05RoleContinueBtn = document.querySelector("#scene05RoleContinueBtn");
const scene05RoleDots = document.querySelectorAll("#scene05RoleDots [data-role-dot]");

const scene05RoleOrder = ["xiaosheng", "huadan", "choujue"];

const scene05RoleCulture = {
  xiaosheng: {
    name: "小生木偶",
    img: "./assets/puppets/puppet_xiaosheng.png",
    text:
      "小生多表现书生、少年或俊秀人物。泉州提线木偶讲究线规与身段，抬头、拱手、转身都要稳而有神，呈现清朗端正的气质。",
    tags: ["行当：生", "气质：清朗", "动作：端正"]
  },

  huadan: {
    name: "花旦木偶",
    img: "./assets/puppets/puppet_huadan.png",
    text:
      "花旦多表现女性角色的灵动与柔美。衣袖轻摆、眼神流转、步态轻盈，都靠提线细细牵出，让木偶也能传达细腻情绪。",
    tags: ["行当：旦", "气质：细腻", "动作：轻盈"]
  },

  choujue: {
    name: "丑角木偶",
    img: "./assets/puppets/puppet_choujue.png",
    text:
      "丑角常带来诙谐与活泼的舞台气氛。点头、摆手、转身可以更夸张，节奏更明快，让木偶戏多一分生动趣味。",
    tags: ["行当：丑", "气质：诙谐", "动作：活泼"]
  }
};

let scene05RoleIndex = 0;

function getScene05SelectedRoleIndex() {
  const role = state.selectedPuppet || "xiaosheng";
  const index = scene05RoleOrder.indexOf(role);

  return index >= 0 ? index : 0;
}

function updateScene05RoleIntro() {
  const role = scene05RoleOrder[scene05RoleIndex];
  const info = scene05RoleCulture[role];

  if (!info) return;

  if (scene05RoleImg) {
    scene05RoleImg.src = info.img;
    scene05RoleImg.alt = info.name;
  }

  if (scene05RoleTitle) {
    scene05RoleTitle.textContent = info.name;
  }

  if (scene05RoleText) {
    scene05RoleText.textContent = info.text;
  }

  if (scene05RoleTags) {
    scene05RoleTags.innerHTML = "";

    info.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      scene05RoleTags.appendChild(span);
    });
  }

  scene05RoleDots.forEach((dot) => {
    dot.classList.toggle("is-active", dot.dataset.roleDot === role);
  });
}

function openScene05RoleIntro() {
  if (!scene05 || !scene05RoleIntro) return;

  scene05RoleIndex = getScene05SelectedRoleIndex();
  updateScene05RoleIntro();

  scene05.classList.add("scene05-culture-mode");
}

function closeScene05RoleIntro() {
  if (!scene05) return;

  scene05.classList.remove("scene05-culture-mode");
}

function switchScene05Role(direction) {
  scene05RoleIndex += direction;

  if (scene05RoleIndex < 0) {
    scene05RoleIndex = scene05RoleOrder.length - 1;
  }

  if (scene05RoleIndex >= scene05RoleOrder.length) {
    scene05RoleIndex = 0;
  }

  updateScene05RoleIntro();
}

if (scene05RolePrevBtn) {
  scene05RolePrevBtn.addEventListener("click", () => {
    switchScene05Role(-1);
  });
}

if (scene05RoleNextBtn) {
  scene05RoleNextBtn.addEventListener("click", () => {
    switchScene05Role(1);
  });
}

if (scene05RoleContinueBtn) {
  scene05RoleContinueBtn.addEventListener("click", () => {
    closeScene05RoleIntro();
  });
}


const scene05Tokens = document.querySelectorAll("#scene05 .scene05-token");
const scene05StepDots = document.querySelectorAll("#scene05 .scene05-step-dot");
const scene05LayerImgs = document.querySelectorAll("#scene05 [data-puppet-layer]");
const scene05ActiveParts = new Set();

const scene05LayeredBase = "./assets/puppets/layered";

const scene05PartOrder = ["eye", "cloth", "sleeve", "headwear"];

const scene05PartMeta = {
  eye: {
    title: "第一步：点亮眼神",
    text: "先点击“眼神”纹样，让木偶抬头，看见戏台的灯。",
    done: "眼神被点亮，木偶像听见古调一样，轻轻抬起头。",
    className: "part-eye-done"
  },
  cloth: {
    title: "第二步：显出衣纹",
    text: "继续点击“衣纹”纹样，让戏服纹路沿衣身浮现。",
    done: "衣纹慢慢显出，戏服有了登台前的第一口气。",
    className: "part-cloth-done"
  },
  sleeve: {
    title: "第三步：牵动袖口",
    text: "点击“袖口”纹样，让双袖随着南音节拍舒展开。",
    done: "袖口被牵动，水袖像一笔灯影，在台前轻轻摆开。",
    className: "part-sleeve-done"
  },
  headwear: {
    title: "第四步：完成头饰",
    text: "最后点击“头饰”纹样，让木偶具备完整登台条件。",
    done: "头饰亮起，木偶的神采终于完整了。",
    className: "part-headwear-done"
  }
};

function getScene05Role() {
  if (state.selectedPuppet && puppetMap[state.selectedPuppet]) {
    return state.selectedPuppet;
  }

  return "xiaosheng";
}

function loadScene05LayeredPuppet() {
  const role = getScene05Role();

  scene05LayerImgs.forEach((img) => {
    const layer = img.dataset.puppetLayer;

    if (!layer) return;

    img.src = `${scene05LayeredBase}/${role}/${layer}.png`;
    img.alt = "";
  });
}

function getScene05CurrentPart() {
  return scene05PartOrder[scene05ActiveParts.size] || "";
}

function updateScene05UI() {
  const current = getScene05CurrentPart();

  scene05Tokens.forEach((token) => {
    const key = token.dataset.token;

    token.classList.remove("is-current", "is-done");

    if (scene05ActiveParts.has(key)) {
      token.classList.add("is-done");
      return;
    }

    if (key === current) {
      token.classList.add("is-current");
    }
  });

  scene05StepDots.forEach((dot) => {
    const key = dot.dataset.stepDot;

    dot.classList.remove("is-current", "is-done");

    if (scene05ActiveParts.has(key)) {
      dot.classList.add("is-done");
    }

    if (key === current && !scene05ActiveParts.has(key)) {
      dot.classList.add("is-current");
    }
  });

  if (current && scene05PartMeta[current]) {
    if (scene05StepTitle) {
      scene05StepTitle.textContent = scene05PartMeta[current].title;
    }

    if (scene05StepText) {
      scene05StepText.textContent = scene05PartMeta[current].text;
    }
  }
}

function completeScene05Part(key) {
  if (!scene05 || !key || scene05ActiveParts.has(key)) return;

  const current = getScene05CurrentPart();

  if (key !== current) {
    const token = document.querySelector(`#scene05 .scene05-token[data-token="${key}"]`);

    if (token) {
      token.classList.remove("is-wrong");
      void token.offsetWidth;
      token.classList.add("is-wrong");
    }

    if (scene05StepText && current && scene05PartMeta[current]) {
      scene05StepText.textContent = `请先完成「${scene05PartMeta[current].title}」，再点亮下一处纹样。`;
    }

    return;
  }

  const meta = scene05PartMeta[key];

  scene05ActiveParts.add(key);
  playSound("uiSelect");

  if (meta?.className) {
    scene05.classList.add(meta.className);
  }

  if (scene05StepText && meta) {
    scene05StepText.textContent = meta.done;
  }

  if (scene05GuideCard) {
    scene05GuideCard.classList.add("is-faded");
  }

  updateScene05UI();

  if (scene05ActiveParts.size >= scene05PartOrder.length) {
    completeScene05();
  }
}

function completeScene05() {
  if (!scene05) return;

  scene05.classList.add("scene05-awake");

  if (scene05NextBtn) {
    scene05NextBtn.disabled = false;
    scene05NextBtn.textContent = "接住祝福";
  }
}

function resetScene05Runtime() {
  scene05ActiveParts.clear();

  if (!scene05) return;

  loadScene05LayeredPuppet();

  scene05.classList.remove(
    "scene05-awake",
    "part-eye-done",
    "part-cloth-done",
    "part-sleeve-done",
    "part-headwear-done"
  );

  if (scene05GuideCard) {
    scene05GuideCard.classList.remove("is-faded");
  }

  if (scene05GuideText) {
    scene05GuideText.textContent =
      "木偶的神气藏在眼神、衣纹、袖口与头饰里。请依次点亮四处纹样，让它慢慢醒来。";
  }

  if (scene05NextBtn) {
    scene05NextBtn.disabled = true;
    scene05NextBtn.textContent = "点亮四处纹样";
  }

  scene05Tokens.forEach((token) => {
    token.classList.remove("is-current", "is-done", "is-wrong");
  });

  updateScene05UI();

  if (typeof openScene05RoleIntro === "function") {
    openScene05RoleIntro();
  }
}
scene05Tokens.forEach((token) => {
  token.addEventListener("click", () => {
    const key = token.dataset.token;
    completeScene05Part(key);
  });
});



/* ===============================
   第六幕：潮偶送福 分层动作版
================================ */

const scene06 = document.querySelector("#scene06");
const scene06NextBtn = document.querySelector("#scene06NextBtn");
const scene06FinaleNote = document.querySelector("#scene06FinaleNote");
const scene06LayerImgs = document.querySelectorAll("#scene06 [data-scene06-puppet-layer]");
const scene06BlessingCards = document.querySelectorAll("#scene06 .blessing-card");

const scene06LayeredBase = "./assets/puppets/layered";

const scene06BlessingMeta = {
  success: {
    text: "顺遂签已起。木偶双手拱起，愿我今日顺遂，步步有光。",
    actionText: "木偶双手拱起，身体微微前倾，完成一段行礼祝愿。",
    className: "blessing-success",
    nextText: "带着顺遂入戏"
  },

  inspiration: {
    text: "灵感签已起。袖中像藏着一段南音，愿我心中有响，灵感自来。",
    actionText: "木偶袖身轻抬，袖间浮出音符，像把灵感牵入戏中。",
    className: "blessing-inspiration",
    nextText: "带着灵感入戏"
  },

  luck: {
    text: "好运签已起。灯花次第亮起，愿我好戏登场，花开满路。",
    actionText: "木偶侧身移步，灯花亮起，完成好戏登场的祝福动作。",
    className: "blessing-luck",
    nextText: "带着好运入戏"
  }
};

function getScene06Role() {
  if (state.selectedPuppet && puppetMap[state.selectedPuppet]) {
    return state.selectedPuppet;
  }

  return "xiaosheng";
}

function loadScene06LayeredPuppet() {
  const role = getScene06Role();

  scene06LayerImgs.forEach((img) => {
    const layer = img.dataset.scene06PuppetLayer;

    if (!layer) return;

    img.src = `${scene06LayeredBase}/${role}/${layer}.png`;
    img.alt = "";
  });
}

function resetScene06Runtime() {
  state.blessing = "";

  if (!scene06) return;

  loadScene06LayeredPuppet();

  scene06.classList.remove(
    "scene06-complete",
    "blessing-success",
    "blessing-inspiration",
    "blessing-luck"
  );

  scene06BlessingCards.forEach((card) => {
    card.classList.remove("active", "is-muted");
    card.disabled = false;
  });

  if (blessingText) {
    blessingText.textContent = "请选择一枚祝福签，牵动木偶完成对应的祝福动作。";
  }

  if (scene06FinaleNote) {
    scene06FinaleNote.textContent = "祝福签已落入戏台，木偶准备继续合演。";
  }

  if (scene06NextBtn) {
    scene06NextBtn.disabled = true;
    scene06NextBtn.textContent = "选择一枚祝福签";
  }
}

function playScene06BlessingAction(key) {
  if (!scene06) return;

  scene06.classList.remove(
    "blessing-success",
    "blessing-inspiration",
    "blessing-luck"
  );

  const meta = scene06BlessingMeta[key];

  if (!meta) return;

  void scene06.offsetWidth;
  scene06.classList.add(meta.className);
}

function chooseScene06Blessing(card) {
  const key = card.dataset.blessing;
  const meta = scene06BlessingMeta[key];

  if (!key || !meta) return;

  state.blessing = key;
  playSound("uiSelect");

  scene06BlessingCards.forEach((item) => {
    item.classList.remove("active", "is-muted");

    if (item === card) {
      item.classList.add("active");
    } else {
      item.classList.add("is-muted");
    }
  });

  if (blessingText) {
    blessingText.textContent = meta.text;
  }

  if (scene06FinaleNote) {
    scene06FinaleNote.textContent = meta.actionText;
  }

  playScene06BlessingAction(key);

  if (scene06) {
    scene06.classList.add("scene06-complete");
  }

  if (scene06NextBtn) {
    scene06NextBtn.disabled = false;
    scene06NextBtn.textContent = meta.nextText;
  }
}

scene06BlessingCards.forEach((card) => {
  card.addEventListener("click", () => {
    if (state.currentScene !== 6) return;

    chooseScene06Blessing(card);
  });
});

/* ===============================
   第七幕：声偶合演
   无线木偶专用版 + 三段交互 + 自动盖章 + 谢幕进入第八幕
================================ */

const scene07 = document.querySelector("#scene07");

const scene07Puppet =
  document.querySelector("#scene07Puppet") ||
  document.querySelector("#scene07 [data-selected-puppet]");
  const scene07PuppetRig = document.querySelector("#scene07PuppetRig");

const scene07RigLayerEls = scene07PuppetRig
  ? {
      shadow: scene07PuppetRig.querySelector('[data-rig-layer="shadow"]'),
      feet: scene07PuppetRig.querySelector('[data-rig-layer="feet"]'),
      body: scene07PuppetRig.querySelector('[data-rig-layer="body"]'),
      leftArm: scene07PuppetRig.querySelector('[data-rig-layer="leftArm"]'),
      rightArm: scene07PuppetRig.querySelector('[data-rig-layer="rightArm"]'),
      leftHand: scene07PuppetRig.querySelector('[data-rig-layer="leftHand"]'),
      rightHand: scene07PuppetRig.querySelector('[data-rig-layer="rightHand"]'),
      head: scene07PuppetRig.querySelector('[data-rig-layer="head"]')
    }
  : {};

const scene07BeatText = document.querySelector("#scene07BeatText");

const scene07BeatBtns = Array.from(
  document.querySelectorAll("#scene07 .scene07-beat-btn")
);

const scene07FinalBtn = document.querySelector("#scene07FinalBtn");

const scene07BlessingScroll = document.querySelector("#scene07BlessingScroll");
const scene07BlessingScrollTitle = document.querySelector("#scene07BlessingScrollTitle");
const scene07BlessingScrollBody = document.querySelector("#scene07BlessingScrollBody");

const scene07BlessingScrollCopy = {
  success: {
    title: "顺遂签",
    body: "行路有风，所遇皆顺"
  },
  inspiration: {
    title: "灵感签",
    body: "心中有响，灵感自来"
  },
  luck: {
    title: "好运签",
    body: "好运在手，好戏登场"
  }
};



/* 第七幕专用无线木偶图片：只影响第七幕，不影响前面几幕 */
const enableScene07LayeredPuppet = true;

const scene07PuppetMap = {
  xiaosheng: "./assets/puppets/layered/xiaosheng/full.png",
  huadan: "./assets/puppets/layered/huadan/full.png",
  choujue: "./assets/puppets/layered/choujue/full.png"
};

const scene07LayeredPuppetMap = {
  xiaosheng: {
    folder: "./assets/puppets/layered/xiaosheng",
    shadow: "base_shadow.png",
    feet: "scene07_xiaosheng_feet.png",
    body: "body.png",
    leftArm: "left_arm.png",
    rightArm: "right_arm.png",
    leftHand: "scene07_xiaosheng_left_hand.png",
    rightHand: "scene07_xiaosheng_right_hand.png",
    head: "head.png"
  },

  huadan: {
    folder: "./assets/puppets/layered/huadan",
    shadow: "base_shadow.png",
    feet: "scene07_huadan_feet.png",
    body: "body.png",
    leftArm: "left_arm.png",
    rightArm: "right_arm.png",
    leftHand: "scene07_huadan_left_hand.png",
    rightHand: "scene07_huadan_right_hand.png",
    head: "head.png"
  },

  choujue: {
    folder: "./assets/puppets/layered/choujue",
    shadow: "base_shadow.png",
    feet: "scene07_choujue_feet.png",
    body: "body.png",
    leftArm: "left_arm.png",
    rightArm: "right_arm.png",
    leftHand: "scene07_choujue_left_hand.png",
    rightHand: "scene07_choujue_right_hand.png",
    head: "head.png"
  }
};

function updateScene07LayeredPuppet(role) {
  if (!scene07 || !scene07PuppetRig || !enableScene07LayeredPuppet) {
    if (scene07) {
      scene07.classList.remove("scene07-layered-enabled");
      scene07.classList.add("scene07-layered-fallback");
    }

    return;
  }

  const safeRole = scene07LayeredPuppetMap[role] ? role : "xiaosheng";
  const config = scene07LayeredPuppetMap[safeRole];

  let hasLoadError = false;

  scene07.classList.remove("scene07-layered-enabled");
  scene07.classList.remove("scene07-layered-fallback");
  scene07PuppetRig.dataset.role = safeRole;

  Object.entries(scene07RigLayerEls).forEach(([key, img]) => {
    if (!img || !config[key]) return;

    img.onerror = () => {
      hasLoadError = true;
      scene07.classList.remove("scene07-layered-enabled");
      scene07.classList.add("scene07-layered-fallback");
    };

    img.src = `${config.folder}/${config[key]}`;
  });

  window.requestAnimationFrame(() => {
    if (!hasLoadError) {
      scene07.classList.add("scene07-layered-enabled");
      scene07.classList.remove("scene07-layered-fallback");
    }
  });
}

function updateScene07BlessingScroll() {
  if (!scene07PuppetRig) return;

  const role = state.selectedPuppet || "xiaosheng";
  const blessing = state.blessing || "success";

  const titleMap = {
    success: "顺遂签",
    inspiration: "灵感签",
    luck: "好运签"
  };

  const signText = titleMap[blessing] || "祝福签";


  // 横幅上只显示签名，不再显示具体签文
  if (scene07BlessingScrollTitle) {
    scene07BlessingScrollTitle.textContent = signText;
  }

  if (scene07BlessingScrollBody) {
    scene07BlessingScrollBody.textContent = "";
  }

  if (scene07BlessingScroll) {
    scene07BlessingScroll.setAttribute("aria-hidden", "true");
  }
}

function showScene07BlessingScroll() {
  if (!scene07 || !scene07BlessingScroll) return;
  if (scene07ScrollShown) return;

  scene07ScrollShown = true;

  updateScene07BlessingScroll();

  scene07BlessingScroll.setAttribute("aria-hidden", "false");

  scene07.classList.remove("scene07-scroll-show");
  void scene07.offsetWidth;
  scene07.classList.add("scene07-scroll-show");
}

const scene07Wait =
  typeof sleep === "function"
    ? sleep
    : (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

const activeBeats = new Set();

let scene07Step = 0;
let scene07MusicTimer = null;
let scene07MusicIndex = 0;

let scene07HoldTimer = null;
let scene07HoldDone = false;

let scene07SwipeActive = false;
let scene07SwipeStartX = 0;

let scene07DoubleTapCount = 0;
let scene07DoubleTapTimer = null;

let scene07Stamping = false;
let scene07Finished = false;
let scene07ActionPlaying = false;
let scene07ScrollShown = false;

const SCENE07_RAISE_ACTION_MS = 4800;
const SCENE07_ROUTE_ACTION_MS = 5200;
const SCENE07_FREEZE_ACTION_MS = 4400;
const SCENE07_CURTAIN_ACTION_MS = 2200;



const scene07MusicClasses = [
  "music-pipa",
  "music-dongxiao",
  "music-sanxian",
  "music-paiban"
];

const scene07Messages = [
  "第一段完成：丝线一提，木偶抬袖亮相。",
  "第二段完成：木偶顺着南音绕场走位，台步展开。",
  "第三段完成：木偶收神定势，最后一段身段落住。"
];

const scene07StepHints = [
  "长按“提线亮相”，把木偶从静止中牵起来。",
  "按住“绕场走位”向右滑，让木偶沿舞台走一圈。",
  "连续双击“定势收神”，让木偶完成最后的定格。"
];

function clearScene07MusicClass() {
  if (!scene07) return;

  scene07.classList.remove(
    "music-pipa",
    "music-dongxiao",
    "music-sanxian",
    "music-paiban"
  );
}

function startScene07MusicLoop() {
  if (!scene07) return;

  stopScene07MusicLoop();

  scene07MusicIndex = 0;
  clearScene07MusicClass();
  scene07.classList.add(scene07MusicClasses[scene07MusicIndex]);

  scene07MusicTimer = window.setInterval(() => {
    clearScene07MusicClass();
    scene07MusicIndex = (scene07MusicIndex + 1) % scene07MusicClasses.length;
    scene07.classList.add(scene07MusicClasses[scene07MusicIndex]);
  }, 900);
}

function stopScene07MusicLoop() {
  if (scene07MusicTimer) {
    window.clearInterval(scene07MusicTimer);
    scene07MusicTimer = null;
  }
}

function resetScene07Runtime() {
  scene07Step = 0;
  scene07Stamping = false;
  scene07Finished = false;
scene07ActionPlaying = false;
scene07ScrollShown = false;
scene07HoldDone = false;
scene07SwipeActive = false;
scene07DoubleTapCount = 0;
activeBeats.clear();

  if (scene07HoldTimer) {
    window.clearTimeout(scene07HoldTimer);
    scene07HoldTimer = null;
  }

  if (scene07DoubleTapTimer) {
    window.clearTimeout(scene07DoubleTapTimer);
    scene07DoubleTapTimer = null;
  }

  if (!scene07) return;

  scene07.classList.remove(
  "scene07-done",
  "scene07-ready-final",
  "scene07-stamping",
  "scene07-stamp-done",
  "scene07-act-raise",
  "scene07-act-route",
  "scene07-act-freeze",
  "scene07-act-curtain",
  "scene07-scroll-show"
);

if (scene07BlessingScroll) {
  scene07BlessingScroll.setAttribute("aria-hidden", "true");
}


  clearScene07MusicClass();
  startScene07MusicLoop();

  const scene07Role = state.selectedPuppet || "xiaosheng";
const scene07Info = puppetMap[scene07Role] || puppetMap.xiaosheng;

if (scene07Puppet) {
  scene07Puppet.src = scene07PuppetMap[scene07Role] || scene07PuppetMap.xiaosheng;
  scene07Puppet.alt = scene07Info.name;
}

updateScene07LayeredPuppet(scene07Role);
updateScene07BlessingScroll();

  if (scene07BeatText) {
    scene07BeatText.textContent =
      "跟着南音完成三段身段：长按提线亮相，横滑绕场走位，双击定势收神。";
  }

  scene07BeatBtns.forEach((btn, index) => {
    btn.disabled = index !== 0;
    btn.classList.remove(
      "active",
      "is-done",
      "is-current",
      "is-wrong",
      "is-pressing",
      "is-swiping"
    );

    if (index === 0) {
      btn.classList.add("is-current");
    }
  });

  if (scene07FinalBtn) {
    scene07FinalBtn.disabled = true;
  }
}

function clearScene07ActionClass() {
  if (!scene07) return;

  scene07.classList.remove(
    "scene07-act-raise",
    "scene07-act-route",
    "scene07-act-freeze",
    "scene07-act-curtain"
  );
}

function playScene07Action(className, duration = 1500) {
  if (!scene07) return;

  clearScene07ActionClass();

  if (scene07PuppetRig) {
    scene07PuppetRig.classList.remove(
      "scene07-rig-act-raise",
      "scene07-rig-act-route",
      "scene07-rig-act-freeze",
      "scene07-rig-act-curtain"
    );
  }

  void scene07.offsetWidth;

  scene07.classList.add(className);

  if (scene07PuppetRig) {
    void scene07PuppetRig.offsetWidth;

    if (className === "scene07-act-raise") {
      scene07PuppetRig.classList.add("scene07-rig-act-raise");
    }

    if (className === "scene07-act-route") {
      scene07PuppetRig.classList.add("scene07-rig-act-route");
    }

    if (className === "scene07-act-freeze") {
      scene07PuppetRig.classList.add("scene07-rig-act-freeze");
    }

    if (className === "scene07-act-curtain") {
      scene07PuppetRig.classList.add("scene07-rig-act-curtain");
    }
  }

  window.setTimeout(() => {
    if (scene07) {
      scene07.classList.remove(className);
    }

    if (scene07PuppetRig) {
      scene07PuppetRig.classList.remove(
        "scene07-rig-act-raise",
        "scene07-rig-act-route",
        "scene07-rig-act-freeze",
        "scene07-rig-act-curtain"
      );
    }
  }, duration);
}



function setScene07WrongFeedback(btn, text) {
  if (btn) {
    btn.classList.remove("is-wrong");
    void btn.offsetWidth;
    btn.classList.add("is-wrong");
  }

  if (scene07BeatText) {
    scene07BeatText.textContent =
      text || "请按顺序完成：长按提线亮相 → 横滑绕场走位 → 双击定势收神。";
  }
}

/* 三段交互完成后：自动盖章，然后显示“谢幕收声”按钮 */
async function finishScene07Interactions() {
  if (!scene07 || scene07Stamping || scene07Finished) return;

  scene07Stamping = true;

  scene07BeatBtns.forEach((btn) => {
  btn.disabled = true;
  btn.classList.remove("is-current", "is-pressing", "is-swiping");
});

if (scene07FinalBtn) {
  scene07FinalBtn.disabled = true;
}

if (scene07BeatText) {
  scene07BeatText.textContent = "三段身段已经合上，木偶正从手边放下祝福竖卷。";
}

showScene07BlessingScroll();

await scene07Wait(1500);

if (scene07BeatText) {
  scene07BeatText.textContent = "祝福竖卷已展开，合演章即将落到入戏票上。";
}

scene07.classList.add("scene07-stamping");

await scene07Wait(350);

  try {
    if (!state.progress.show) {
      await markProgress("show");
    } else {
      syncSideTicketStamps();
    }
  } catch (error) {
    console.error("第七幕自动盖章出错，但继续显示谢幕收声：", error);

    state.progress.show = true;
    syncSideTicketStamps();

    if (stampOverlay) {
      stampOverlay.classList.remove("show", "drop", "hide");
    }

    if (stampDropImg) {
      stampDropImg.classList.remove("is-hidden-after-drop");
    }
  }

  scene07.classList.remove("scene07-stamping");
  scene07.classList.add("scene07-stamp-done", "scene07-ready-final");

  if (scene07BeatText) {
    scene07BeatText.textContent = "合演章已落下。现在点击“谢幕收声”，让这一幕正式落幕。";
  }

  if (scene07FinalBtn) {
    scene07FinalBtn.disabled = false;
  }

  scene07Stamping = false;
  scene07Finished = true;
}

async function completeScene07Step(btn, index) {
  if (state.currentScene !== 7) return;
  if (scene07Stamping || scene07Finished) return;
  if (scene07ActionPlaying) return;

  if (index !== scene07Step) {
    setScene07WrongFeedback(btn);
    return;
  }

  scene07ActionPlaying = true;

  btn.classList.remove("is-current", "is-wrong", "is-pressing", "is-swiping");
  btn.classList.add("active", "is-done");

  scene07BeatBtns.forEach((item) => {
    item.disabled = true;
    item.classList.remove("is-current", "is-pressing", "is-swiping");
  });

  activeBeats.add(String(index));

  if (scene07BeatText) {
    scene07BeatText.textContent = scene07Messages[index] || "这一段身段已经合上。";
  }

  let actionClass = "";
  let actionDuration = 0;

  if (index === 0) {
    actionClass = "scene07-act-raise";
    actionDuration = SCENE07_RAISE_ACTION_MS;
  }

  if (index === 1) {
    actionClass = "scene07-act-route";
    actionDuration = SCENE07_ROUTE_ACTION_MS;
  }

  if (index === 2) {
    actionClass = "scene07-act-freeze";
    actionDuration = SCENE07_FREEZE_ACTION_MS;
  }

  if (actionClass) {
    playScene07Action(actionClass, actionDuration);
    await scene07Wait(actionDuration + 120);
  }

  scene07Step += 1;
  scene07ActionPlaying = false;

  if (scene07Step >= 3) {
  await scene07Wait(220);

  if (scene07BeatText) {
    scene07BeatText.textContent = "木偶收住身段，祝福竖卷从舞台侧边垂落。";
  }

  showScene07BlessingScroll();

  await scene07Wait(1700);

  await finishScene07Interactions();
  return;
}

  scene07BeatBtns.forEach((item, btnIndex) => {
    item.disabled = btnIndex !== scene07Step;
  });

  if (scene07BeatBtns[scene07Step]) {
    scene07BeatBtns[scene07Step].classList.add("is-current");
  }

  if (scene07BeatText && scene07Step < 3) {
    scene07BeatText.textContent = scene07StepHints[scene07Step];
  }
}

function bindScene07Gestures() {
  const raiseBtn = scene07BeatBtns[0];
  const routeBtn = scene07BeatBtns[1];
  const freezeBtn = scene07BeatBtns[2];

  if (raiseBtn) {
    const clearRaiseHold = () => {
      if (scene07HoldTimer) {
        window.clearTimeout(scene07HoldTimer);
        scene07HoldTimer = null;
      }

      raiseBtn.classList.remove("is-pressing");
    };

    raiseBtn.addEventListener("pointerdown", (event) => {
      event.preventDefault();

      if (state.currentScene !== 7) return;

      if (scene07Step !== 0) {
        setScene07WrongFeedback(raiseBtn);
        return;
      }

      scene07HoldDone = false;
      raiseBtn.classList.add("is-pressing");

      try {
        raiseBtn.setPointerCapture(event.pointerId);
      } catch (error) {}

      if (scene07BeatText) {
        scene07BeatText.textContent = "稳住不放，像真正牵起提线一样，把木偶慢慢提亮。";
      }

      scene07HoldTimer = window.setTimeout(() => {
        scene07HoldDone = true;
        completeScene07Step(raiseBtn, 0);
      }, 650);
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach((eventName) => {
      raiseBtn.addEventListener(eventName, (event) => {
        if (!scene07HoldDone && scene07Step === 0 && scene07BeatText) {
          scene07BeatText.textContent = "这一步要长按，太快松手木偶还没有完成亮相。";
        }scene07Step >= 3

        try {
          raiseBtn.releasePointerCapture(event.pointerId);
        } catch (error) {}

        clearRaiseHold();
      });
    });
  }

  if (routeBtn) {
    const clearRouteSwipe = () => {
      scene07SwipeActive = false;
      routeBtn.classList.remove("is-swiping");
    };

    routeBtn.addEventListener("pointerdown", (event) => {
      event.preventDefault();

      if (state.currentScene !== 7) return;

      if (scene07Step !== 1) {
        setScene07WrongFeedback(routeBtn);
        return;
      }

      scene07SwipeActive = true;
      scene07SwipeStartX = event.clientX;
      routeBtn.classList.add("is-swiping");

      try {
        routeBtn.setPointerCapture(event.pointerId);
      } catch (error) {}

      if (scene07BeatText) {
        scene07BeatText.textContent = "按住后向右横滑，带着木偶沿舞台走一段台步。";
      }
    });

    routeBtn.addEventListener("pointermove", (event) => {
      if (!scene07SwipeActive) return;
      if (state.currentScene !== 7 || scene07Step !== 1) return;

      const deltaX = event.clientX - scene07SwipeStartX;

      if (deltaX > 62) {
        clearRouteSwipe();
        completeScene07Step(routeBtn, 1);
      }
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach((eventName) => {
      routeBtn.addEventListener(eventName, (event) => {
        if (scene07SwipeActive && scene07Step === 1 && scene07BeatText) {
          scene07BeatText.textContent = "再向右滑远一点，木偶才会完成绕场走位。";
        }

        try {
          routeBtn.releasePointerCapture(event.pointerId);
        } catch (error) {}

        clearRouteSwipe();
      });
    });
  }

  if (freezeBtn) {
    freezeBtn.addEventListener("click", () => {
      if (state.currentScene !== 7) return;

      if (scene07Step !== 2) {
        setScene07WrongFeedback(freezeBtn);
        return;
      }

      scene07DoubleTapCount += 1;

      if (scene07DoubleTapCount === 1) {
        if (scene07BeatText) {
          scene07BeatText.textContent = "再点一下，把木偶最后的神态定住。";
        }

        if (scene07DoubleTapTimer) {
          window.clearTimeout(scene07DoubleTapTimer);
        }

        scene07DoubleTapTimer = window.setTimeout(() => {
          scene07DoubleTapCount = 0;

          if (scene07BeatText && state.currentScene === 7 && scene07Step === 2) {
            scene07BeatText.textContent = scene07StepHints[2];
          }
        }, 420);

        return;
      }

      if (scene07DoubleTapTimer) {
        window.clearTimeout(scene07DoubleTapTimer);
        scene07DoubleTapTimer = null;
      }

      scene07DoubleTapCount = 0;
      completeScene07Step(freezeBtn, 2);
    });
  }
}

bindScene07Gestures();

/* 点击“谢幕收声”后：播放谢幕动作，然后进入第八幕 */
if (scene07FinalBtn) {
  scene07FinalBtn.addEventListener("click", async () => {
    if (state.currentScene !== 7) return;
    if (scene07Stamping) return;
    if (!scene07 || !scene07.classList.contains("scene07-ready-final")) return;

    scene07FinalBtn.disabled = true;

    if (!state.progress.show) {
      try {
        await markProgress("show");
      } catch (error) {
        console.error("第七幕补盖章出错，但继续进入第八幕：", error);
        state.progress.show = true;
        syncSideTicketStamps();
      }
    }

    scene07.classList.remove("scene07-ready-final");
    scene07.classList.add("scene07-done");

    activeBeats.add("final");

    playSound("softWhoosh");

await playScene07Action("scene07-act-curtain", SCENE07_CURTAIN_ACTION_MS);

if (scene07BeatText) {
  scene07BeatText.textContent = "南音渐收，木偶轻轻收身，声偶合演完成。";
}

stopScene07MusicLoop();

await scene07Wait(300);

showScene(8);
  });
}

/* ===============================
   第八幕：路线图总结
================================ */

const scene08 = document.querySelector("#scene08");
const scene08RouteCard = document.querySelector("#scene08RouteCard");
const scene08RouteTitle = document.querySelector("#scene08RouteTitle");
const scene08RouteStatus = document.querySelector("#scene08RouteStatus");
const scene08FinishCopy = document.querySelector("#scene08FinishCopy");
const scene08RouteNodes = Array.from(
  document.querySelectorAll("#scene08 [data-route-node]")
);

let scene08Playing = false;

function getScene08BlessingLabel(key) {
  if (key === "success") return "顺遂签";
  if (key === "inspiration") return "灵感签";
  if (key === "luck") return "好运签";
  return "祝福签";
}

function getScene08BlessingShort(key) {
  if (key === "success") return "顺遂";
  if (key === "inspiration") return "灵感";
  if (key === "luck") return "好运";
  return "祝福";
}

function getScene08BlessingIcon(key) {
  if (key === "success") return "./assets/scene08/route_blessing_success.png";
  if (key === "inspiration") return "./assets/scene08/route_blessing_inspiration.png";
  if (key === "luck") return "./assets/scene08/route_blessing_luck.png";
  return "";
}

/*
  这里我按 6 个圆圈对应：
  1 第一幕：木偶人物（用户选择）
  2 第二幕：西街探路
  3 第三幕：南音入耳
  4 第四幕：工乂谱
  5 第五幕：偶身初醒
  6 第六幕：祝福签（用户选择）

  这样正好填满 6 个圆圈。
  如果你后面想把“第七幕合演”也加进去，可以再把其中一个替换掉。
*/
function buildScene08RouteData() {
  const role = state.selectedPuppet || "xiaosheng";
  const blessing = state.blessing || "success";

  return [
    {
      title: puppetMap[role]?.name || "木偶人物",
      short: (puppetMap[role]?.name || "木偶").replace("木偶", "") || "木偶",
      src: scene07PuppetMap[role] || puppetMap[role]?.src || ""
    },
    {
      title: "西街探路",
      short: "西街",
      src: "./assets/scene08/route_street.png"
    },
    {
      title: "南音入耳",
      short: "南音",
      src: "./assets/scene08/route_nanyin.png"
    },
    {
      title: "工乂谱",
      short: "工谱",
      src: "./assets/scene08/route_score.png"
    },
    {
      title: "偶身初醒",
      short: "初醒",
      src: "./assets/scene08/route_awake.png"
    },
    {
      title: getScene08BlessingLabel(blessing),
      short: getScene08BlessingShort(blessing),
      src: getScene08BlessingIcon(blessing)
    }
  ];
}

function clearScene08Node(node) {
  if (!node) return;
  node.innerHTML = "";
  node.classList.remove("is-filled", "is-text-only");
}

function renderScene08Node(node, item) {
  if (!node || !item) return;

  clearScene08Node(node);

  const inner = document.createElement("div");
  inner.className = "scene08-node-inner";

  const text = document.createElement("span");
  text.className = "scene08-route-node-text";
  text.textContent = item.short || item.title || "";

  if (item.src) {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.title || "路线节点";

    img.addEventListener("error", () => {
      node.classList.add("is-text-only");
    });

    inner.appendChild(img);
    inner.appendChild(text);
  } else {
    node.classList.add("is-text-only");
    inner.appendChild(text);
  }

  node.appendChild(inner);

  requestAnimationFrame(() => {
    node.classList.add("is-filled");
  });
}

function resetScene08Runtime() {
  scene08Playing = false;

  if (!scene08) return;

  scene08.classList.remove(
    "scene08-show-route",
    "scene08-route-in-ticket"
  );

  scene08RouteNodes.forEach((node) => {
    clearScene08Node(node);
  });

  if (scene08RouteTitle) {
    scene08RouteTitle.textContent = "我的入戏路线";
  }

  if (scene08RouteStatus) {
    scene08RouteStatus.textContent = "一路回看，我把这段旅程慢慢收进戏票。";
  }

  if (scene08FinishCopy) {
    scene08FinishCopy.textContent =
      "一张完整的入戏票已经收好，带着今日的木偶、南音与祝福，回到泉州的戏梦里。";
  }
}

async function playScene08RouteSummary() {
  if (!scene08 || scene08Playing) return;

  scene08Playing = true;

  const routeData = buildScene08RouteData();

  scene08.classList.add("scene08-show-route");

  await sleep(320);

  if (scene08RouteStatus) {
    scene08RouteStatus.textContent = "路线图已经展开，正在把这一程的记忆一一收录。";
  }

  for (let i = 0; i < scene08RouteNodes.length && i < routeData.length; i += 1) {
    const item = routeData[i];
    const node = scene08RouteNodes[i];

    renderScene08Node(node, item);

    if (scene08RouteStatus) {
      scene08RouteStatus.textContent = `已收录：${item.title}`;
    }

    await sleep(650);
  }

  await sleep(700);

  if (scene08RouteStatus) {
    scene08RouteStatus.textContent = "路线图已经完成，正贴入戏票中。";
  }

  scene08.classList.add("scene08-route-in-ticket");

  await sleep(1200);

  if (scene08RouteStatus) {
    scene08RouteStatus.textContent = "入戏路线已归档，一张完整的戏票留在了我的手里。";
  }

  scene08Playing = false;
}

/* ===============================
   各幕切换
================================ */

let isSceneChanging = false;

function handleNextClick(btn) {
  return async () => {
    if (isSceneChanging) return;

    const next = Number(btn.dataset.next);

    if (state.currentScene === 2) {
      if (!state.progress.street) {
        if (scene02DiscoveryText) {
          scene02DiscoveryText.textContent = "先完成街巷探索，再进入戏台。";
        }

        return;
      }

      showScene(3);
      return;
    }

    if (state.currentScene === 3) {
      if (activeInstruments.size < 4) return;

      isSceneChanging = true;

      await markProgress("listen");

      isSceneChanging = false;

      showScene(4);
      return;
    }

    if (state.currentScene === 4) {
      if (!scoreBox || !scoreBox.classList.contains("done")) return;

      isSceneChanging = true;

      if (scene04NextBtn) {
        scene04NextBtn.disabled = true;
      }

      stopScene04RhythmLoop();
      clearScene04ScrollTimers();

      if (scene04) {
        scene04.classList.remove("scene04-scroll-mode");
        scene04.classList.add("scene04-ready", "scene04-complete");
      }

      await markProgress("score");

      isSceneChanging = false;

      showScene(5);
      return;
    }

    if (state.currentScene === 5) {
      if (typeof scene05ActiveParts === "undefined" || scene05ActiveParts.size < 4) {
        return;
      }

      isSceneChanging = true;

      if (scene05NextBtn) {
        scene05NextBtn.disabled = true;
      }

      await markProgress("awake");

      isSceneChanging = false;

      showScene(6);
      return;
    }

    if (state.currentScene === 6) {
      if (!state.blessing) return;

      isSceneChanging = true;

      if (scene06NextBtn) {
        scene06NextBtn.disabled = true;
      }

      try {
        if (!state.progress.blessing) {
          await markProgress("blessing");
        }
      } catch (error) {
        console.error("第六幕盖章出错，但继续进入第七幕：", error);

        state.progress.blessing = true;
        syncSideTicketStamps();

        if (stampOverlay) {
          stampOverlay.classList.remove("show", "drop", "hide");
        }

        if (stampDropImg) {
          stampDropImg.classList.remove("is-hidden-after-drop");
        }
      } finally {
        isSceneChanging = false;
        showScene(7);
      }

      return;
    }

    /*
      第七幕不走通用 next-btn。
      第七幕只通过 scene07FinalBtn “谢幕收声”进入第八幕。
    */
    if (state.currentScene === 7) {
      return;
    }

    showScene(next);
  };
}

nextBtns.forEach((btn) => {
  btn.addEventListener("click", handleNextClick(btn));
});

if (scene02NextBtn) {
  scene02NextBtn.addEventListener("click", (event) => {
    if (state.currentScene !== 2) return;

    event.preventDefault();
    event.stopPropagation();

    if (!state.progress.street && scene02 && !scene02.classList.contains("scene02-open")) {
      if (scene02DiscoveryText) {
        scene02DiscoveryText.textContent = "先完成街巷探索，再进入戏台。";
      }

      return;
    }

    state.progress.street = true;
    showScene(3);
  });
}

if (scene02NextBtn && !scene02NextBtn.classList.contains("next-btn")) {
  scene02NextBtn.addEventListener("click", handleNextClick(scene02NextBtn));
}

if (scene03NextBtn && !scene03NextBtn.classList.contains("next-btn")) {
  scene03NextBtn.addEventListener("click", handleNextClick(scene03NextBtn));
}

if (scene06NextBtn && !scene06NextBtn.classList.contains("next-btn")) {
  scene06NextBtn.addEventListener("click", handleNextClick(scene06NextBtn));
}


/* ===============================
   第八幕
================================ */

function resetScene08Runtime() {
  const scene08El = document.querySelector("#scene08");

  if (!scene08El) return;

  scene08El.classList.remove(
    "scene08-route-flying",
    "scene08-route-sticked",
    "scene08-puppet-show",
    "scene08-puppet-speak",
    "scene08-speech-gone",
    "scene08-show-route",
    "scene08-route-in-ticket",
    "scene08-playing",
    "scene08-complete"
  );

  updateSelectedPuppet();
  syncSideTicketStamps();

  window.clearTimeout(scene08El._scene08Timer1);
  window.clearTimeout(scene08El._scene08Timer2);
  window.clearTimeout(scene08El._scene08Timer3);
  window.clearTimeout(scene08El._scene08Timer4);

  scene08El._scene08Timer1 = window.setTimeout(() => {
  scene08El.classList.add("scene08-route-flying");
}, 450);

/*
  路线图飞入动画约 1.15 秒。
  450ms 开始飞入，约 1600ms 飞完。
  这里延迟到 4600ms 再贴入，相当于飞入后停留约 3 秒。
*/
scene08El._scene08Timer2 = window.setTimeout(() => {
  scene08El.classList.add("scene08-route-sticked");
}, 4600);

scene08El._scene08Timer3 = window.setTimeout(() => {
  scene08El.classList.add("scene08-puppet-show", "scene08-puppet-speak");
}, 5800);

scene08El._scene08Timer4 = window.setTimeout(() => {
  scene08El.classList.add("scene08-speech-gone");
}, 9500);
}

/* ===============================
   第八幕：重新入戏
================================ */

const scene08RestartBtn = document.querySelector("#restartBtn");

if (scene08RestartBtn) {
  scene08RestartBtn.addEventListener("click", () => {
    location.reload();
  });
}

/* ===============================
   通用按钮音效
================================ */

document.addEventListener("click", (event) => {
  const btn = event.target.closest("button");

  if (!btn || btn.disabled) return;
  if (btn.id === "musicToggleBtn") return;
  if (
    btn.classList.contains("puppet-card") ||
    btn.classList.contains("blessing-card") ||
    btn.classList.contains("scene05-token")
  ) {
    return;
  }

  playSound("uiTap");
});

/* ===============================
   移动端防误触：禁止长按菜单、图片拖拽、文字选中
================================ */

function setupMobileInteractionGuard() {
  const app = document.querySelector(".app");

  if (!app) return;

  // 禁止长按弹出浏览器菜单
  app.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  // 禁止拖拽图片 / SVG / 按钮
  app.addEventListener("dragstart", (event) => {
    event.preventDefault();
  });

  // 禁止选中文字
  app.addEventListener("selectstart", (event) => {
    event.preventDefault();
  });

  // iOS Safari：禁止双指缩放手势干扰
  document.addEventListener(
    "gesturestart",
    (event) => {
      event.preventDefault();
    },
    { passive: false }
  );

  // 所有图片禁止浏览器原生拖拽
  document.querySelectorAll("img").forEach((img) => {
    img.draggable = false;
  });

  // 对长按、滑动、拖动交互区，阻止浏览器默认滚动/选中
  const gestureSelectors = [
    ".hold-btn",
    ".scrub-pad",
    ".drag-pad",
    ".scene04-hit-pad",
    ".scene07-beat-btn",
    "#scene02EaveHoldBtn",
    "#scene02BrickPad",
    "#scene02WindowPad",
    "#scene04RhythmPlayfield"
  ].join(",");

  app.addEventListener(
    "touchmove",
    (event) => {
      if (event.target.closest(gestureSelectors)) {
        event.preventDefault();
      }
    },
    { passive: false }
  );
}

/* ===============================
   初始化
================================ */

setAllAudioMuted(!userMusicEnabled);
updateMusicToggleUI();

setupMobileInteractionGuard();
syncSideTicketStamps();
showScene(1);