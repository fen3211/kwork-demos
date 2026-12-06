"use strict";

(function () {
  /* ===========================
     TRACK DATA & PRESETS
  =========================== */
  const GENRE_PROFILES = {
    "Поп": {
      bpm: 118,
      key: "Am",
      cover: "./img/cover1.jpg",
      accent: "#F5C518",
      scale: [220, 246.94, 261.63, 293.66, 329.63, 349.23, 392.0],
      bass: [110, 87.31, 98.0, 82.41],
      pattern: "pop"
    },
    "Рэп": {
      bpm: 94,
      key: "Cm",
      cover: "./img/cover2.jpg",
      accent: "#9D7BFF",
      scale: [261.63, 293.66, 311.13, 349.23, 392.0, 415.3, 466.16],
      bass: [65.41, 65.41, 77.78, 58.27],
      pattern: "rap"
    },
    "Рок": {
      bpm: 132,
      key: "Em",
      cover: "./img/cover3.jpg",
      accent: "#29C7D9",
      scale: [329.63, 369.99, 392.0, 440.0, 493.88, 523.25, 587.33],
      bass: [82.41, 98.0, 110.0, 73.42],
      pattern: "rock"
    },
    "Шансон": {
      bpm: 96,
      key: "Dm",
      cover: "./img/cover1.jpg",
      accent: "#F59E0B",
      scale: [293.66, 329.63, 349.23, 392.0, 440.0, 466.16, 523.25],
      bass: [73.42, 87.31, 98.0, 110.0],
      pattern: "chanson"
    },
    "Синтвейв": {
      bpm: 108,
      key: "Fm",
      cover: "./img/cover2.jpg",
      accent: "#C084FC",
      scale: [349.23, 392.0, 415.3, 466.16, 523.25, 554.37, 622.25],
      bass: [87.31, 69.3, 77.78, 65.41],
      pattern: "synthwave"
    }
  };

  function generateWaveform(seed, count) {
    const bars = [];
    let s = seed * 9301 + 49297;
    for (let i = 0; i < count; i++) {
      s = (s * 9301 + 49297) % 233280;
      const rnd = s / 233280;
      const pos = i / count;
      // Realistic song energy envelope: intro -> verse -> chorus -> bridge -> chorus -> outro
      const env =
        pos < 0.1
          ? 0.35 + pos * 4
          : pos < 0.28
          ? 0.58 + Math.sin(pos * 24) * 0.14
          : pos < 0.54
          ? 0.85 + Math.sin(pos * 36) * 0.12
          : pos < 0.68
          ? 0.52 + Math.cos(pos * 20) * 0.12
          : pos < 0.9
          ? 0.92 + Math.sin(pos * 40) * 0.08
          : Math.max(0.22, (1 - pos) * 7.5);
      const val = Math.min(1, Math.max(0.14, env * (0.52 + rnd * 0.56)));
      bars.push(Number(val.toFixed(3)));
    }
    return bars;
  }

  const initialTracks = [
    {
      id: "trk-1",
      title: "Огни на Садовом",
      genre: "Поп",
      mood: "Ночной",
      voice: "Женский",
      bpm: 118,
      key: "Am",
      duration: 148,
      cover: "./img/cover1.jpg",
      hasVideo: true,
      format: "16:9",
      fav: true,
      seed: 11,
      scenes: [
        { label: "Интро · Вокал в студии", weight: 22 },
        { label: "Куплет · Ночной проспект", weight: 28 },
        { label: "Припев · Огни кольца", weight: 32 },
        { label: "Финал · Крупный план", weight: 18 }
      ],
      lyrics: [
        { time: 0, text: "Огни на Садовом горят до утра" },
        { time: 18, text: "И ритм мегаполиса шепчет нам да" },
        { time: 36, text: "В наушниках пульс, отраженье витрин" },
        { time: 56, text: "Мы крутим пластинку, и город един" },
        { time: 76, text: "Лети выше крыш, лови этот свет" },
        { time: 98, text: "На каждой волне оставляем свой след" },
        { time: 120, text: "Огни на Садовом не гаснут для нас" }
      ]
    },
    {
      id: "trk-2",
      title: "Неоновый пульс",
      genre: "Синтвейв",
      mood: "Ночной",
      voice: "Дуэт",
      bpm: 108,
      key: "Fm",
      duration: 164,
      cover: "./img/cover2.jpg",
      hasVideo: true,
      format: "16:9",
      fav: true,
      seed: 27,
      scenes: [
        { label: "Интро · Аналоговый пульт", weight: 20 },
        { label: "Куплет · Лазерный тоннель", weight: 30 },
        { label: "Дроп · Неон и кассеты", weight: 32 },
        { label: "Аутро · Закат 1986", weight: 18 }
      ],
      lyrics: [
        { time: 0, text: "Холодный неон на ладонях дрожит" },
        { time: 22, text: "Сквозь дымку винила синтезатор звучит" },
        { time: 46, text: "Мы мчим по прямой в горизонт из огней" },
        { time: 72, text: "И время застыло в кассете теней" },
        { time: 98, text: "Включай этот пульс на предельную мощь" },
        { time: 126, text: "Неоновый город встречает всю ночь" }
      ]
    },
    {
      id: "trk-3",
      title: "Стадион огней",
      genre: "Рок",
      mood: "Драйв",
      voice: "Мужской",
      bpm: 132,
      key: "Em",
      duration: 176,
      cover: "./img/cover3.jpg",
      hasVideo: true,
      format: "16:9",
      fav: false,
      seed: 43,
      scenes: [
        { label: "Выход на сцену · Прожекторы", weight: 20 },
        { label: "Рифф · Тысячи голосов", weight: 28 },
        { label: "Припев · Конфетти и свет", weight: 34 },
        { label: "Бис · Финальный аккорд", weight: 18 }
      ],
      lyrics: [
        { time: 0, text: "Взлетают прожекторы прямо в зенит" },
        { time: 24, text: "И тысячи рук держат бешеный бит" },
        { time: 52, text: "Гитара ревёт, поднимая волну" },
        { time: 80, text: "Мы эту вершину сегодня возьмём" },
        { time: 112, text: "Стадион огней поёт в унисон" },
        { time: 144, text: "И гремит наш припев как живой горизонт" }
      ]
    },
    {
      id: "trk-4",
      title: "Ночной бит 808",
      genre: "Рэп",
      mood: "Драйв",
      voice: "Мужской",
      bpm: 94,
      key: "Cm",
      duration: 138,
      cover: "./img/cover2.jpg",
      hasVideo: true,
      format: "9:16",
      fav: false,
      seed: 59,
      scenes: [
        { label: "Интро · Сэмплер и бас", weight: 24 },
        { label: "Куплет 1 · Ночной квартал", weight: 30 },
        { label: "Хук · Красный неон", weight: 28 },
        { label: "Аутро · Затихание", weight: 18 }
      ],
      lyrics: [
        { time: 0, text: "Студия дышит, на пульте горят фейдера" },
        { time: 20, text: "Восемьсот восьмой качает квартал до утра" },
        { time: 44, text: "Каждое слово точнее, чем выстрел в бит" },
        { time: 68, text: "Свой маршрут на карте, свой уверенный ритм" },
        { time: 94, text: "Без лишних пауз — выкручивай звук на ноль" },
        { time: 116, text: "Ночной мегаполис помнит наш пароль" }
      ]
    },
    {
      id: "trk-5",
      title: "Дорога до рассвета",
      genre: "Шансон",
      mood: "Лирика",
      voice: "Мужской",
      bpm: 96,
      key: "Dm",
      duration: 154,
      cover: "./img/cover1.jpg",
      hasVideo: false,
      format: "16:9",
      fav: false,
      seed: 73,
      scenes: [
        { label: "Интро · Тёплый микрофон", weight: 25 },
        { label: "Куплет · Трасса и фары", weight: 32 },
        { label: "Припев · Первые лучи", weight: 27 },
        { label: "Кода · Акустика", weight: 16 }
      ],
      lyrics: [
        { time: 0, text: "Километры ложатся под свет дальних фар" },
        { time: 24, text: "Над рекою стелится утренний пар" },
        { time: 52, text: "Пусть гитара споёт про друзей и пути" },
        { time: 80, text: "Где бы ни был, тепло помогает идти" },
        { time: 108, text: "До рассвета осталось всего полчаса" },
        { time: 132, text: "И встречают родные на кухне глаза" }
      ]
    },
    {
      id: "trk-6",
      title: "Высота мечты",
      genre: "Поп",
      mood: "Праздник",
      voice: "Женский",
      bpm: 124,
      key: "Gm",
      duration: 140,
      cover: "./img/cover3.jpg",
      hasVideo: true,
      format: "9:16",
      fav: true,
      seed: 89,
      scenes: [
        { label: "Открытие · Вспышки света", weight: 22 },
        { label: "Куплет · Танцпол", weight: 28 },
        { label: "Припев · Конфетти", weight: 32 },
        { label: "Финал · Салют", weight: 18 }
      ],
      lyrics: [
        { time: 0, text: "Сегодня вечер зажигает миллион огней" },
        { time: 22, text: "Поднимем руки выше, станет музыка сильней" },
        { time: 46, text: "Сбывается всё то, о чём мечтали мы вчера" },
        { time: 72, text: "И до рассвета продолжается наша игра" },
        { time: 98, text: "На высоте мечты, где слышен смех друзей" },
        { time: 120, text: "Лови мгновенье — этот праздник для тебя" }
      ]
    }
  ].map((t) => ({ ...t, waveform: generateWaveform(t.seed, 108) }));

  const PROMPT_PRESETS = {
    birthday: {
      prompt: "Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",
      genre: "Поп",
      mood: "Праздник",
      voice: "Женский",
      format: "16:9"
    },
    cyber: {
      prompt: "Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",
      genre: "Синтвейв",
      mood: "Ночной",
      voice: "Дуэт",
      format: "16:9"
    }
  };

  const AUTO_LYRICS_BANK = {
    "Поп": "Зажигаем огни на закате дня,\nЭтот ритм и свобода зовут тебя.\nПусть звучит наш припев над ночной рекой,\nМы танцуем до утра под золотой звездой.",
    "Рэп": "Прямой эфир, студийный свет, на бите уверенный шаг,\nКаждая строчка в цель, никаких сомнений и преград.\nБас пробивает квартал, микрофон в руках горит,\nГород знает наш звук — этот новый трек летит.",
    "Рок": "Ветер бьёт в лицо, и гитары рвут тишину,\nМы включаем свет, прогоняя ночную мглу.\nТысячи огней поднимаются ввысь сейчас,\nЭтот мощный аккорд навсегда объединит нас.",
    "Шансон": "Тихо падает свет на вечерний причал,\nЯ сегодня дорогу домой отыскал.\nЗа столом соберутся родные друзья,\nИ душевная песня согреет тебя.",
    "Синтвейв": "Неоновый горизонт растворяется в синей мгле,\nАналоговый пульс отзывается в тишине.\nМы летим сквозь огни цифровых магистралей,\nГде мечты и мелодии вечными стали."
  };

  /* ===========================
     APPLICATION STATE
  =========================== */
  const state = {
    tracks: initialTracks,
    activeTrackId: initialTracks[0].id,
    libFilter: "all",
    searchQuery: "",
    stageMode: "cover", // cover | video | lyrics
    isPlaying: false,
    currentTime: 24,
    loop: true,
    volume: 0.78,
    muted: false,
    laneVideoFx: true,
    laneAudioEnabled: true,
    laneLyricsVisible: true,
    credits: 120,
    isGenerating: false,
    form: {
      genre: "Поп",
      mood: "Драйв",
      voice: "Женский",
      format: "16:9"
    },
    waveHoverRatio: null,
    isScrubbing: false
  };

  /* ===========================
     DOM REFERENCES
  =========================== */
  const dom = {
    workspace: document.getElementById("workspace"),
    trackList: document.getElementById("trackList"),
    trackCountBadge: document.getElementById("trackCountBadge"),
    trackSearchInput: document.getElementById("trackSearchInput"),
    creditsCount: document.getElementById("creditsCount"),
    activeTrackTitle: document.getElementById("activeTrackTitle"),
    metaGenre: document.getElementById("metaGenre"),
    metaBpm: document.getElementById("metaBpm"),
    metaKey: document.getElementById("metaKey"),
    metaVoice: document.getElementById("metaVoice"),
    viewCover: document.getElementById("viewCover"),
    viewVideo: document.getElementById("viewVideo"),
    viewLyrics: document.getElementById("viewLyrics"),
    heroDisc: document.getElementById("heroDisc"),
    heroCoverImg: document.getElementById("heroCoverImg"),
    heroPlayOverlay: document.getElementById("heroPlayOverlay"),
    heroPlayIcon: document.getElementById("heroPlayIcon"),
    prevCoverBtn: document.getElementById("prevCoverBtn"),
    prevCoverImg: document.getElementById("prevCoverImg"),
    prevCoverLabel: document.getElementById("prevCoverLabel"),
    nextCoverBtn: document.getElementById("nextCoverBtn"),
    nextCoverImg: document.getElementById("nextCoverImg"),
    nextCoverLabel: document.getElementById("nextCoverLabel"),
    captionCurrent: document.getElementById("captionCurrent"),
    captionNext: document.getElementById("captionNext"),
    haloCanvas: document.getElementById("haloCanvas"),
    videoStageCanvas: document.getElementById("videoStageCanvas"),
    videoSceneBadge: document.getElementById("videoSceneBadge"),
    videoTimecodeBadge: document.getElementById("videoTimecodeBadge"),
    lyricsStageBox: document.getElementById("lyricsStageBox"),
    waveformWrap: document.getElementById("waveformWrap"),
    waveformCanvas: document.getElementById("waveformCanvas"),
    waveTooltip: document.getElementById("waveTooltip"),
    timeCurrent: document.getElementById("timeCurrent"),
    timeDuration: document.getElementById("timeDuration"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    playPauseIcon: document.getElementById("playPauseIcon"),
    prevTrackBtn: document.getElementById("prevTrackBtn"),
    nextTrackBtn: document.getElementById("nextTrackBtn"),
    seekBackBtn: document.getElementById("seekBackBtn"),
    seekFwdBtn: document.getElementById("seekFwdBtn"),
    loopBtn: document.getElementById("loopBtn"),
    muteBtn: document.getElementById("muteBtn"),
    volumeSlider: document.getElementById("volumeSlider"),
    timelineTicks: document.getElementById("timelineTicks"),
    timelineGrid: document.getElementById("timelineGrid"),
    timelinePlayhead: document.getElementById("timelinePlayhead"),
    videoLane: document.getElementById("videoLane"),
    audioLane: document.getElementById("audioLane"),
    lyricsLane: document.getElementById("lyricsLane"),
    toggleVideoLane: document.getElementById("toggleVideoLane"),
    toggleAudioLane: document.getElementById("toggleAudioLane"),
    toggleLyricsLane: document.getElementById("toggleLyricsLane"),
    promptInput: document.getElementById("promptInput"),
    autoLyricsBtn: document.getElementById("autoLyricsBtn"),
    generateBtn: document.getElementById("generateBtn"),
    genProgress: document.getElementById("genProgress"),
    genStageLabel: document.getElementById("genStageLabel"),
    genPercent: document.getElementById("genPercent"),
    genBarFill: document.getElementById("genBarFill"),
    openApiModalBtn: document.getElementById("openApiModalBtn"),
    closeApiModalBtn: document.getElementById("closeApiModalBtn"),
    apiModalBackdrop: document.getElementById("apiModalBackdrop"),
    copyWebhookBtn: document.getElementById("copyWebhookBtn"),
    testWebhookBtn: document.getElementById("testWebhookBtn"),
    webhookUrlCode: document.getElementById("webhookUrlCode"),
    exportBtn: document.getElementById("exportBtn"),
    toast: document.getElementById("toast")
  };

  /* ===========================
     UTILITIES
  =========================== */
  function formatTime(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function formatTimecode(seconds) {
    const s = Math.max(0, seconds);
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    const frames = Math.floor((s % 1) * 24);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
  }

  function getActiveTrack() {
    return state.tracks.find((t) => t.id === state.activeTrackId) || state.tracks[0];
  }

  function getNeighborTracks() {
    const idx = state.tracks.findIndex((t) => t.id === state.activeTrackId);
    const len = state.tracks.length;
    const prev = state.tracks[(idx - 1 + len) % len];
    const next = state.tracks[(idx + 1) % len];
    return { prev, next };
  }

  let toastTimer = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove("is-visible");
    }, 3200);
  }

  /* ===========================
     COVER IMAGE CACHE FOR VIDEO CANVAS
  =========================== */
  const coverImageCache = new Map();
  function ensureCoverLoaded(src) {
    if (coverImageCache.has(src)) return coverImageCache.get(src);
    const img = new Image();
    img.src = src;
    coverImageCache.set(src, img);
    return img;
  }
  ["./img/cover1.jpg", "./img/cover2.jpg", "./img/cover3.jpg"].forEach(ensureCoverLoaded);

  /* ===========================
     WEB AUDIO SYNTHESIZER ENGINE
  =========================== */
  class StudioSynthEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.analyser = null;
      this.freqData = null;
      this.stepTimer = null;
      this.stepIndex = 0;
      this.noiseBuffer = null;
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.78;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;

      this.masterGain.connect(comp);
      comp.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Create short white-noise buffer for snare & hi-hat
      const bufferSize = this.ctx.sampleRate * 0.25;
      this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.applyVolume();
    }

    applyVolume() {
      if (!this.masterGain || !this.ctx) return;
      const effective = state.muted || !state.laneAudioEnabled ? 0 : state.volume * 0.42;
      this.masterGain.gain.setTargetAtTime(effective, this.ctx.currentTime, 0.03);
    }

    start(track) {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      this.stop();
      this.applyVolume();
      const stepMs = (60 / track.bpm / 4) * 1000;
      this.stepIndex = Math.floor(state.currentTime * (track.bpm / 60) * 4) % 32;
      this.triggerStep(track);
      this.stepTimer = setInterval(() => {
        if (!state.isPlaying) return;
        this.triggerStep(getActiveTrack());
      }, stepMs);
    }

    stop() {
      if (this.stepTimer) {
        clearInterval(this.stepTimer);
        this.stepTimer = null;
      }
    }

    triggerStep(track) {
      if (!this.ctx || !this.masterGain) return;
      const profile = GENRE_PROFILES[track.genre] || GENRE_PROFILES["Поп"];
      const now = this.ctx.currentTime;
      const step = this.stepIndex % 16;
      const bar = Math.floor(this.stepIndex / 16) % 4;
      const stepDur = 60 / track.bpm / 4;

      // 1. Drums per genre pattern
      const pat = profile.pattern;
      const kickHits =
        pat === "pop"
          ? [0, 4, 8, 12]
          : pat === "rap"
          ? [0, 7, 10]
          : pat === "rock"
          ? [0, 3, 6, 8, 11]
          : pat === "chanson"
          ? [0, 8]
          : [0, 4, 8, 12];
      const snareHits = pat === "rap" ? [8] : [4, 12];
      const hatHits =
        pat === "rap"
          ? [0, 2, 4, 6, 8, 9, 10, 12, 14, 15]
          : pat === "chanson"
          ? [2, 6, 10, 14]
          : [0, 2, 4, 6, 8, 10, 12, 14];

      if (kickHits.includes(step)) {
        this.playKick(now, pat === "rap" ? 135 : 155, pat === "rap" ? 0.34 : 0.22);
      }
      if (snareHits.includes(step)) {
        this.playSnare(now, pat === "rock" ? 0.22 : 0.14);
      }
      if (hatHits.includes(step)) {
        this.playHat(now, step % 4 === 2 ? 0.08 : 0.045);
      }

      // 2. Bassline
      const bassFreq = profile.bass[bar % profile.bass.length];
      if (
        (pat === "synthwave" && step % 2 === 0) ||
        (pat === "rock" && step % 2 === 0) ||
        (pat === "pop" && [0, 3, 6, 8, 11, 14].includes(step)) ||
        (pat === "rap" && [0, 7, 10].includes(step)) ||
        (pat === "chanson" && [0, 6, 8, 14].includes(step))
      ) {
        this.playBass(now, bassFreq, stepDur * (pat === "rap" ? 3.2 : 1.7), pat);
      }

      // 3. Chord Pad on bar start
      if (step === 0 || (pat === "chanson" && step === 4) || (pat === "chanson" && step === 12)) {
        const rootIdx = bar % 4;
        const n1 = profile.scale[rootIdx % profile.scale.length];
        const n2 = profile.scale[(rootIdx + 2) % profile.scale.length];
        const n3 = profile.scale[(rootIdx + 4) % profile.scale.length];
        this.playChord(now, [n1, n2, n3], stepDur * (pat === "chanson" ? 3.5 : 14), pat);
      }

      // 4. Vocal-style melodic lead modulated by voice gender & track seed
      const melodySteps = [0, 2, 4, 7, 8, 10, 12, 14];
      if (melodySteps.includes(step)) {
        const seedShift = (track.seed + bar * 3 + step) % profile.scale.length;
        let freq = profile.scale[seedShift];
        if (track.voice === "Женский") freq *= 1.5;
        else if (track.voice === "Мужской") freq *= 0.75;
        else if (track.voice === "Дуэт") freq *= step % 4 === 0 ? 1.5 : 1.0;

        if (((track.seed + step + bar) % 5) !== 0) {
          this.playLead(now, freq, stepDur * 1.9, track.voice);
        }
      }

      this.stepIndex = (this.stepIndex + 1) % 64;
    }

    playKick(time, startFreq, dur) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(startFreq, time);
      osc.frequency.exponentialRampToValueAtTime(38, time + dur);
      gain.gain.setValueAtTime(0.62, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + dur + 0.02);
    }

    playSnare(time, dur) {
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1850;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.24, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(time);
      src.stop(time + dur + 0.02);
    }

    playHat(time, dur) {
      if (!this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 6800;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.11, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(time);
      src.stop(time + dur + 0.01);
    }

    playBass(time, freq, dur, pat) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = pat === "synthwave" || pat === "rock" ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, time);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(pat === "rap" ? 260 : 540, time);
      gain.gain.setValueAtTime(0.32, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + dur + 0.02);
    }

    playChord(time, freqs, dur, pat) {
      freqs.forEach((f) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        osc.type = pat === "rock" ? "sawtooth" : "triangle";
        osc.frequency.setValueAtTime(f, time);
        filter.type = "lowpass";
        filter.frequency.value = pat === "synthwave" ? 1400 : 1050;
        gain.gain.setValueAtTime(0.001, time);
        gain.gain.linearRampToValueAtTime(0.075, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(time);
        osc.stop(time + dur + 0.04);
      });
    }

    playLead(time, freq, dur, voice) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = voice === "Мужской" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, time);
      filter.type = "bandpass";
      filter.frequency.value = voice === "Женский" ? 1600 : 950;
      filter.Q.value = 1.2;
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.14, time + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + dur + 0.03);
    }

    getEnergy() {
      if (!this.analyser || !this.freqData || !state.isPlaying) return 0;
      this.analyser.getByteFrequencyData(this.freqData);
      let sum = 0;
      for (let i = 0; i < 24; i++) sum += this.freqData[i];
      return sum / (24 * 255);
    }

    getSpectrum() {
      if (!this.analyser || !this.freqData || !state.isPlaying) return null;
      this.analyser.getByteFrequencyData(this.freqData);
      return this.freqData;
    }
  }

  const synth = new StudioSynthEngine();

  /* ===========================
     RENDER: LEFT TRACK LIBRARY
  =========================== */
  function getFilteredTracks() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.tracks.filter((track) => {
      if (state.libFilter === "video" && !track.hasVideo) return false;
      if (state.libFilter === "fav" && !track.fav) return false;
      if (!q) return true;
      const hay = `${track.title} ${track.genre} ${track.mood} ${track.voice} ${track.lyrics.map((l) => l.text).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderTrackList() {
    const filtered = getFilteredTracks();
    dom.trackCountBadge.textContent = String(filtered.length);

    if (filtered.length === 0) {
      dom.trackList.innerHTML = `<div class="library-empty">По выбранному фильтру треки не найдены</div>`;
      return;
    }

    dom.trackList.innerHTML = filtered
      .map((track) => {
        const isActive = track.id === state.activeTrackId;
        const overlayContent =
          isActive && state.isPlaying
            ? `<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>`
            : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>`;

        return `
          <div class="track-item ${isActive ? "is-active" : ""}" data-track-id="${track.id}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${track.cover}" alt="${track.title}" />
              <span class="track-play-overlay">${overlayContent}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${track.title}</span>
              <span class="track-sub">${track.genre} · ${track.bpm} BPM${track.hasVideo ? " · Клип" : ""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${formatTime(track.duration)}</span>
              <button type="button" class="fav-btn ${track.fav ? "is-fav" : ""}" data-fav-id="${track.id}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${track.fav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* ===========================
     RENDER: STAGE, LYRICS & TIMELINE
  =========================== */
  function getActiveLyricIndex(track, time) {
    let idx = 0;
    for (let i = 0; i < track.lyrics.length; i++) {
      if (time >= track.lyrics[i].time) idx = i;
    }
    return idx;
  }

  function renderActiveTrackDetails() {
    const track = getActiveTrack();
    const { prev, next } = getNeighborTracks();

    dom.activeTrackTitle.textContent = track.title;
    dom.metaGenre.textContent = track.genre;
    dom.metaBpm.textContent = `${track.bpm} BPM`;
    dom.metaKey.textContent = track.key;
    dom.metaVoice.textContent = track.voice;
    dom.timeDuration.textContent = formatTime(track.duration);

    dom.heroCoverImg.src = track.cover;
    dom.heroCoverImg.alt = `Обложка трека ${track.title}`;
    dom.prevCoverImg.src = prev.cover;
    dom.prevCoverLabel.textContent = prev.title;
    dom.nextCoverImg.src = next.cover;
    dom.nextCoverLabel.textContent = next.title;

    ensureCoverLoaded(track.cover);
    renderLyricsList();
    renderTimeline();
    updateTimeUI();
    drawWaveform();
  }

  function renderLyricsList() {
    const track = getActiveTrack();
    const activeIdx = getActiveLyricIndex(track, state.currentTime);
    dom.lyricsStageBox.innerHTML = track.lyrics
      .map(
        (line, idx) => `
          <button type="button" class="lyric-row ${idx === activeIdx ? "is-active" : ""}" data-lyric-time="${line.time}">
            <span class="lyric-time">${formatTime(line.time)}</span>
            <span class="lyric-text">${line.text}</span>
          </button>
        `
      )
      .join("");
  }

  function renderTimeline() {
    const track = getActiveTrack();
    // Ruler ticks
    const tickFractions = [0, 0.25, 0.5, 0.75, 1];
    dom.timelineTicks.innerHTML = tickFractions
      .map((f) => `<span>${formatTime(track.duration * f)}</span>`)
      .join("");

    // Video lane clips
    dom.videoLane.innerHTML = track.scenes
      .map(
        (scene) => `
          <div class="tl-clip tl-clip-video" style="flex: ${scene.weight} 1 0;">
            <img src="${track.cover}" alt="" />
            <span>${scene.label}</span>
          </div>
        `
      )
      .join("");
    dom.videoLane.classList.toggle("is-dimmed", !state.laneVideoFx);

    // Audio lane clips
    const audioSegments = [
      { label: `Suno v4 · Вокал (${track.voice})`, weight: 46 },
      { label: `Ударные и бас · ${track.bpm} BPM`, weight: 34 },
      { label: "Мастер -14 LUFS", weight: 20 }
    ];
    dom.audioLane.innerHTML = audioSegments
      .map(
        (seg) => `
          <div class="tl-clip tl-clip-audio" style="flex: ${seg.weight} 1 0;">
            <span>${seg.label}</span>
          </div>
        `
      )
      .join("");
    dom.audioLane.classList.toggle("is-dimmed", !state.laneAudioEnabled);

    // Lyrics lane clips
    const lyricClips = track.lyrics.slice(0, 4);
    dom.lyricsLane.innerHTML = lyricClips
      .map(
        (line) => `
          <div class="tl-clip tl-clip-lyrics" style="flex: 1 1 0;">
            <span>${line.text}</span>
          </div>
        `
      )
      .join("");
    dom.lyricsLane.classList.toggle("is-dimmed", !state.laneLyricsVisible);
  }

  function updatePlayIcons() {
    const playSvg = `<polygon points="7 5 19 12 7 19 7 5" />`;
    const pauseSvg = `<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />`;
    dom.playPauseIcon.innerHTML = state.isPlaying ? pauseSvg : playSvg;
    dom.heroPlayIcon.innerHTML = state.isPlaying ? pauseSvg : playSvg;
    dom.heroDisc.classList.toggle("is-playing", state.isPlaying);
  }

  function updateTimeUI() {
    const track = getActiveTrack();
    const progress = track.duration > 0 ? Math.min(1, Math.max(0, state.currentTime / track.duration)) : 0;

    dom.timeCurrent.textContent = formatTime(state.currentTime);
    dom.waveformWrap.setAttribute("aria-valuenow", String(Math.round(progress * 100)));

    // Sync caption bar
    const activeIdx = getActiveLyricIndex(track, state.currentTime);
    const curLine = track.lyrics[activeIdx];
    const nextLine = track.lyrics[activeIdx + 1];
    dom.captionCurrent.textContent = state.laneLyricsVisible
      ? (curLine ? curLine.text : track.title)
      : "Титры скрыты на дорожке ТИТРЫ";
    dom.captionNext.textContent = state.laneLyricsVisible && nextLine ? nextLine.text : `${track.genre} · ${track.bpm} BPM · ${track.voice}`;

    // Sync lyrics list highlight
    const lyricRows = dom.lyricsStageBox.querySelectorAll(".lyric-row");
    lyricRows.forEach((row, idx) => {
      row.classList.toggle("is-active", idx === activeIdx);
    });

    // Sync timeline playhead across track column
    const laneRect = dom.videoLane.getBoundingClientRect();
    const gridRect = dom.timelineGrid.getBoundingClientRect();
    if (laneRect.width > 0 && gridRect.width > 0) {
      const startOffset = laneRect.left - gridRect.left;
      const playheadX = startOffset + progress * laneRect.width;
      dom.timelinePlayhead.style.left = `${playheadX}px`;
    }

    // Video HUD scene + timecode
    const sceneIndex = Math.min(track.scenes.length - 1, Math.floor(progress * track.scenes.length));
    const scene = track.scenes[sceneIndex];
    dom.videoSceneBadge.textContent = `СЦЕНА 0${sceneIndex + 1} · ${scene ? scene.label.toUpperCase() : "КЛИП"}`;
    dom.videoTimecodeBadge.textContent = `${formatTimecode(state.currentTime)} · 24 FPS`;
  }

  /* ===========================
     CANVAS: INTERACTIVE YELLOW WAVEFORM SCRUBBER
  =========================== */
  function resizeWaveformCanvas() {
    const rect = dom.waveformWrap.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    dom.waveformCanvas.width = Math.round(rect.width * dpr);
    dom.waveformCanvas.height = Math.round(rect.height * dpr);
    drawWaveform();
  }

  function drawWaveform() {
    const canvas = dom.waveformCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    if (w <= 0 || h <= 0) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const track = getActiveTrack();
    const bars = track.waveform;
    const count = bars.length;
    const progress = track.duration > 0 ? state.currentTime / track.duration : 0;
    const energy = synth.getEnergy();

    const padX = 10;
    const usableW = w - padX * 2;
    const step = usableW / count;
    const barW = Math.max(2, step * 0.62);
    const centerY = h * 0.5;
    const maxAmp = h * 0.42;

    // Subtle horizontal studio baseline
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.fillRect(padX, centerY - 0.5, usableW, 1);

    for (let i = 0; i < count; i++) {
      const ratio = i / count;
      const x = padX + i * step;
      const liveBoost =
        state.isPlaying && Math.abs(ratio - progress) < 0.045
          ? 1 + energy * 0.35
          : 1;
      const amp = Math.min(maxAmp, bars[i] * maxAmp * liveBoost);
      const isPlayed = ratio <= progress;
      const isHovered = state.waveHoverRatio !== null && ratio <= state.waveHoverRatio;

      if (isPlayed) {
        ctx.fillStyle = "#F5C518";
      } else if (isHovered) {
        ctx.fillStyle = "rgba(245, 197, 24, 0.42)";
      } else {
        ctx.fillStyle = "#323747";
      }

      const topY = centerY - amp;
      const barH = Math.max(3, amp * 2);
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(x, topY, barW, barH, 2);
      } else {
        ctx.rect(x, topY, barW, barH);
      }
      ctx.fill();
    }

    // Playhead needle
    const headX = padX + progress * usableW;
    ctx.fillStyle = "#FFF7D6";
    ctx.fillRect(headX - 1, 4, 2, h - 8);
    ctx.beginPath();
    ctx.arc(headX, centerY, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#F5C518";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#0D0E12";
    ctx.stroke();

    ctx.restore();
  }

  /* ===========================
     CANVAS: HALO RING & LIVE MUSIC VIDEO STAGE
  =========================== */
  function drawHalo(nowMs) {
    const canvas = dom.haloCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    ctx.clearRect(0, 0, w, h);

    const bars = 48;
    const baseR = 104;
    const spectrum = synth.getSpectrum();
    const t = nowMs * 0.002;

    for (let i = 0; i < bars; i++) {
      const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;
      let mag = 0.08 + Math.sin(t + i * 0.45) * 0.04;
      if (spectrum && state.isPlaying) {
        const val = spectrum[i % 32] / 255;
        mag = 0.1 + val * 0.78;
      }
      const len = 6 + mag * 20;
      const x1 = cx + Math.cos(angle) * baseR;
      const y1 = cy + Math.sin(angle) * baseR;
      const x2 = cx + Math.cos(angle) * (baseR + len);
      const y2 = cy + Math.sin(angle) * (baseR + len);

      ctx.strokeStyle = state.isPlaying
        ? `rgba(245, 197, 24, ${0.28 + mag * 0.68})`
        : "rgba(245, 197, 24, 0.18)";
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }

  function drawVideoStage(nowMs) {
    const canvas = dom.videoStageCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const track = getActiveTrack();
    const img = ensureCoverLoaded(track.cover);
    const energy = synth.getEnergy();
    const spectrum = synth.getSpectrum();
    const t = nowMs * 0.001;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#08090C";
    ctx.fillRect(0, 0, w, h);

    // 1. Cover art with Ken Burns camera motion
    if (img && img.complete && img.naturalWidth > 0) {
      const zoom = state.laneVideoFx
        ? 1.08 + Math.sin(t * 0.45) * 0.05 + energy * 0.06
        : 1.02;
      const panX = state.laneVideoFx ? Math.cos(t * 0.35) * 24 : 0;
      const panY = state.laneVideoFx ? Math.sin(t * 0.28) * 16 : 0;

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = w / h;
      let drawW = w * zoom;
      let drawH = h * zoom;
      if (imgRatio > canvasRatio) {
        drawW = drawH * imgRatio;
      } else {
        drawH = drawW / imgRatio;
      }

      ctx.save();
      ctx.drawImage(img, (w - drawW) / 2 + panX, (h - drawH) / 2 + panY, drawW, drawH);
      ctx.restore();
    }

    // 2. Cinematic gradient vignette
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.15, w * 0.5, h * 0.5, w * 0.68);
    vig.addColorStop(0, "rgba(13, 14, 18, 0.14)");
    vig.addColorStop(1, "rgba(13, 14, 18, 0.82)");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // 3. Beat-reactive studio light leak + particles (when Video FX lane enabled)
    if (state.laneVideoFx) {
      const profile = GENRE_PROFILES[track.genre] || GENRE_PROFILES["Поп"];
      const flare = ctx.createRadialGradient(
        w * (0.3 + Math.sin(t * 0.6) * 0.22),
        h * 0.35,
        10,
        w * 0.5,
        h * 0.5,
        w * 0.52
      );
      flare.addColorStop(0, `rgba(245, 197, 24, ${0.14 + energy * 0.32})`);
      flare.addColorStop(1, "rgba(245, 197, 24, 0)");
      ctx.fillStyle = flare;
      ctx.fillRect(0, 0, w, h);

      // Subtle floating bokeh dust
      for (let i = 0; i < 16; i++) {
        const px = ((i * 89 + t * (16 + (i % 5) * 6)) % (w + 40)) - 20;
        const py = h - ((i * 53 + t * (22 + (i % 4) * 8)) % (h + 40));
        const r = 2 + (i % 4) * 1.4 + energy * 3;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? profile.accent : "rgba(245, 197, 24, 0.42)";
        ctx.globalAlpha = 0.28 + (i % 3) * 0.12;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // 4. Lower-third audio bars
    const barCount = 42;
    const stripW = w - 80;
    const barStep = stripW / barCount;
    for (let i = 0; i < barCount; i++) {
      let val = 0.14 + Math.abs(Math.sin(t * 2.5 + i * 0.35)) * 0.12;
      if (spectrum && state.isPlaying) {
        val = 0.12 + (spectrum[i % 32] / 255) * 0.85;
      }
      const bh = 6 + val * 44;
      ctx.fillStyle = "rgba(245, 197, 24, 0.72)";
      ctx.fillRect(40 + i * barStep, h - 22 - bh, Math.max(4, barStep * 0.58), bh);
    }

    // 5. Synced Russian karaoke subtitle overlay (when Lyrics lane enabled)
    if (state.laneLyricsVisible) {
      const idx = getActiveLyricIndex(track, state.currentTime);
      const line = track.lyrics[idx] ? track.lyrics[idx].text : track.title;

      ctx.save();
      ctx.font = '700 28px "Space Grotesk", "Inter", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const textW = Math.min(w - 80, ctx.measureText(line).width + 44);
      const boxX = (w - textW) / 2;
      const boxY = h - 134;

      ctx.fillStyle = "rgba(13, 14, 18, 0.76)";
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(boxX, boxY, textW, 54, 12);
      } else {
        ctx.rect(boxX, boxY, textW, 54);
      }
      ctx.fill();
      ctx.strokeStyle = "rgba(245, 197, 24, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#F4F5F7";
      ctx.fillText(line, w / 2, boxY + 28, w - 110);
      ctx.restore();
    }
  }

  /* ===========================
     MAIN ANIMATION & PLAYBACK LOOP
  =========================== */
  let lastFrameMs = performance.now();
  function tick(nowMs) {
    const dt = Math.min(0.1, (nowMs - lastFrameMs) / 1000);
    lastFrameMs = nowMs;

    if (state.isPlaying) {
      const track = getActiveTrack();
      state.currentTime += dt;
      if (state.currentTime >= track.duration) {
        if (state.loop) {
          state.currentTime = 0;
        } else {
          state.currentTime = track.duration;
          pausePlayback();
        }
      }
      updateTimeUI();
      drawWaveform();
    }

    if (state.stageMode === "cover") {
      drawHalo(nowMs);
    } else if (state.stageMode === "video") {
      drawVideoStage(nowMs);
    }

    requestAnimationFrame(tick);
  }

  /* ===========================
     PLAYBACK ACTIONS
  =========================== */
  function startPlayback() {
    const track = getActiveTrack();
    if (state.currentTime >= track.duration - 0.5) {
      state.currentTime = 0;
    }
    state.isPlaying = true;
    synth.start(track);
    updatePlayIcons();
    renderTrackList();
  }

  function pausePlayback() {
    state.isPlaying = false;
    synth.stop();
    updatePlayIcons();
    renderTrackList();
  }

  function togglePlayback() {
    if (state.isPlaying) pausePlayback();
    else startPlayback();
  }

  function selectTrack(trackId, autoPlay) {
    if (!state.tracks.some((t) => t.id === trackId)) return;
    state.activeTrackId = trackId;
    state.currentTime = 0;
    renderActiveTrackDetails();
    renderTrackList();
    if (autoPlay || state.isPlaying) {
      startPlayback();
    }
  }

  function seekToTime(seconds) {
    const track = getActiveTrack();
    state.currentTime = Math.min(track.duration, Math.max(0, seconds));
    if (state.isPlaying) {
      synth.stepIndex = Math.floor(state.currentTime * (track.bpm / 60) * 4) % 32;
    }
    updateTimeUI();
    drawWaveform();
  }

  /* ===========================
     AI SONG & VIDEO GENERATOR
  =========================== */
  function buildTrackFromPrompt(rawText) {
    const genre = state.form.genre;
    const mood = state.form.mood;
    const voice = state.form.voice;
    const format = state.form.format;
    const profile = GENRE_PROFILES[genre] || GENRE_PROFILES["Поп"];

    const cleanPrompt = rawText.trim();
    const fallbackTitles = {
      "Поп": ["Золотой припев", "В ритме ночи", "Сияние мечты"],
      "Рэп": ["Городской пульс", "Трасса 808", "Свой маршрут"],
      "Рок": ["Искра сцены", "Выше облаков", "Гром и свет"],
      "Шансон": ["Огни вокзала", "Тёплый вечер", "Путь домой"],
      "Синтвейв": ["Ретро-волна", "Кибер-рассвет", "Неон 1988"]
    };

    let title = "";
    if (cleanPrompt.length > 0) {
      const firstLine = cleanPrompt.split(/[\n.!?,]/)[0].trim();
      const words = firstLine.split(/\s+/).filter(Boolean).slice(0, 3);
      title = words.join(" ");
      if (title.length > 26) title = `${title.slice(0, 24)}…`;
      if (title.length < 3) title = "";
    }
    if (!title) {
      const pool = fallbackTitles[genre] || ["Новый трек"];
      title = pool[state.tracks.length % pool.length];
    }
    // Capitalize first letter
    title = title.charAt(0).toUpperCase() + title.slice(1);

    // Build synced Russian lyrics from prompt or auto-lyrics
    const sourceLines = cleanPrompt
      .split(/\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 4);

    const baseDraft = (AUTO_LYRICS_BANK[genre] || AUTO_LYRICS_BANK["Поп"]).split("\n");
    const finalLines = sourceLines.length >= 3 ? sourceLines.slice(0, 6) : [
      ...(sourceLines.length > 0 ? [sourceLines[0].slice(0, 58)] : []),
      ...baseDraft
    ].slice(0, 6);

    const duration = 136 + ((state.tracks.length * 13) % 36);
    const stepSec = Math.floor(duration / finalLines.length);
    const lyrics = finalLines.map((text, idx) => ({
      time: idx * stepSec,
      text
    }));

    const coverChoices = ["./img/cover1.jpg", "./img/cover2.jpg", "./img/cover3.jpg"];
    const cover = profile.cover || coverChoices[state.tracks.length % coverChoices.length];

    return {
      id: `trk-gen-${Date.now()}`,
      title,
      genre,
      mood,
      voice,
      bpm: profile.bpm + ((state.tracks.length % 3) * 2 - 2),
      key: profile.key,
      duration,
      cover,
      hasVideo: true,
      format,
      fav: true,
      seed: 100 + state.tracks.length * 17,
      waveform: generateWaveform(100 + state.tracks.length * 17, 108),
      scenes: [
        { label: `Интро · ${mood}`, weight: 22 },
        { label: `Куплет · ${genre}`, weight: 28 },
        { label: `Припев · ${format}`, weight: 32 },
        { label: "Финал · Мастер", weight: 18 }
      ],
      lyrics
    };
  }

  function runGeneration() {
    if (state.isGenerating) return;
    if (state.credits < 10) {
      showToast("Недостаточно кредитов. Откройте «API и тарифы» для пополнения.");
      return;
    }

    state.isGenerating = true;
    dom.generateBtn.disabled = true;
    dom.genProgress.classList.add("is-active");

    const stages = [
      { pct: 24, label: "Разбор текста и ритмики..." },
      { pct: 54, label: "Синтез вокала (Suno v4 API)..." },
      { pct: 82, label: `Рендер клипа ${state.form.format} (Kling 1.6)...` },
      { pct: 100, label: "Мастеринг и добавление в студию..." }
    ];

    let step = 0;
    const advance = () => {
      const current = stages[step];
      dom.genStageLabel.textContent = current.label;
      dom.genPercent.textContent = `${current.pct}%`;
      dom.genBarFill.style.width = `${current.pct}%`;
      step += 1;

      if (step < stages.length) {
        setTimeout(advance, 560);
      } else {
        setTimeout(() => {
          const newTrack = buildTrackFromPrompt(dom.promptInput.value);
          state.tracks.unshift(newTrack);
          state.credits = Math.max(0, state.credits - 10);
          dom.creditsCount.textContent = String(state.credits);

          state.isGenerating = false;
          dom.generateBtn.disabled = false;
          dom.genProgress.classList.remove("is-active");
          dom.genBarFill.style.width = "0%";

          // Switch to newly created track & open clip preview
          state.libFilter = "all";
          document.querySelectorAll("[data-lib-filter]").forEach((b) => {
            b.classList.toggle("is-active", b.dataset.libFilter === "all");
            b.setAttribute("aria-selected", String(b.dataset.libFilter === "all"));
          });

          selectTrack(newTrack.id, true);
          setStageMode("video");
          switchMobileTab("stage");
          showToast(`Готово! Трек «${newTrack.title}» и клип ${newTrack.format} добавлены в библиотеку.`);
        }, 420);
      }
    };

    advance();
  }

  /* ===========================
     STAGE MODE & MOBILE SWITCHING
  =========================== */
  function setStageMode(mode) {
    state.stageMode = mode;
    document.querySelectorAll("[data-stage-mode]").forEach((btn) => {
      const active = btn.dataset.stageMode === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    dom.viewCover.classList.toggle("is-visible", mode === "cover");
    dom.viewVideo.classList.toggle("is-visible", mode === "video");
    dom.viewLyrics.classList.toggle("is-visible", mode === "lyrics");

    if (mode === "video") {
      drawVideoStage(performance.now());
    }
  }

  function switchMobileTab(tab) {
    dom.workspace.setAttribute("data-mobile-tab", tab);
    document.querySelectorAll("[data-mobile-switch]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mobileSwitch === tab);
    });
    if (tab === "stage") {
      requestAnimationFrame(() => {
        resizeWaveformCanvas();
        updateTimeUI();
      });
    }
  }

  /* ===========================
     EVENT BINDINGS
  =========================== */
  function bindEvents() {
    // Track library clicks & favorites
    dom.trackList.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav-id]");
      if (favBtn) {
        e.stopPropagation();
        const id = favBtn.dataset.favId;
        const t = state.tracks.find((item) => item.id === id);
        if (t) {
          t.fav = !t.fav;
          renderTrackList();
          showToast(t.fav ? `«${t.title}» добавлен в избранное` : `«${t.title}» убран из избранного`);
        }
        return;
      }

      const item = e.target.closest("[data-track-id]");
      if (item) {
        const id = item.dataset.trackId;
        if (id === state.activeTrackId) {
          togglePlayback();
        } else {
          selectTrack(id, true);
        }
        switchMobileTab("stage");
      }
    });

    dom.trackList.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const item = e.target.closest("[data-track-id]");
        if (item) {
          e.preventDefault();
          selectTrack(item.dataset.trackId, true);
        }
      }
    });

    // Library filter tabs
    document.querySelectorAll("[data-lib-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.libFilter = btn.dataset.libFilter;
        document.querySelectorAll("[data-lib-filter]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderTrackList();
      });
    });

    // Search input
    dom.trackSearchInput.addEventListener("input", () => {
      state.searchQuery = dom.trackSearchInput.value;
      renderTrackList();
    });

    // Stage mode switcher
    document.querySelectorAll("[data-stage-mode]").forEach((btn) => {
      btn.addEventListener("click", () => setStageMode(btn.dataset.stageMode));
    });

    // Flanking carousel discs
    dom.prevCoverBtn.addEventListener("click", () => {
      const { prev } = getNeighborTracks();
      selectTrack(prev.id, state.isPlaying);
    });
    dom.nextCoverBtn.addEventListener("click", () => {
      const { next } = getNeighborTracks();
      selectTrack(next.id, state.isPlaying);
    });
    dom.heroPlayOverlay.addEventListener("click", togglePlayback);

    // Synced lyrics click-to-seek
    dom.lyricsStageBox.addEventListener("click", (e) => {
      const row = e.target.closest("[data-lyric-time]");
      if (!row) return;
      seekToTime(Number(row.dataset.lyricTime));
      if (!state.isPlaying) startPlayback();
    });

    // Transport buttons
    dom.playPauseBtn.addEventListener("click", togglePlayback);
    dom.prevTrackBtn.addEventListener("click", () => {
      const { prev } = getNeighborTracks();
      selectTrack(prev.id, state.isPlaying);
    });
    dom.nextTrackBtn.addEventListener("click", () => {
      const { next } = getNeighborTracks();
      selectTrack(next.id, state.isPlaying);
    });
    dom.seekBackBtn.addEventListener("click", () => seekToTime(state.currentTime - 10));
    dom.seekFwdBtn.addEventListener("click", () => seekToTime(state.currentTime + 10));

    dom.loopBtn.addEventListener("click", () => {
      state.loop = !state.loop;
      dom.loopBtn.classList.toggle("is-active", state.loop);
      showToast(state.loop ? "Повтор трека включён" : "Повтор трека выключен");
    });

    dom.muteBtn.addEventListener("click", () => {
      state.muted = !state.muted;
      dom.muteBtn.classList.toggle("is-active", state.muted);
      synth.applyVolume();
    });

    dom.volumeSlider.addEventListener("input", () => {
      state.volume = Number(dom.volumeSlider.value) / 100;
      if (state.volume > 0 && state.muted) {
        state.muted = false;
        dom.muteBtn.classList.remove("is-active");
      }
      synth.applyVolume();
    });

    // Waveform interactive pointer scrub
    const ratioFromPointer = (clientX) => {
      const rect = dom.waveformWrap.getBoundingClientRect();
      return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    };

    dom.waveformWrap.addEventListener("pointerdown", (e) => {
      state.isScrubbing = true;
      dom.waveformWrap.setPointerCapture(e.pointerId);
      const ratio = ratioFromPointer(e.clientX);
      seekToTime(ratio * getActiveTrack().duration);
    });

    dom.waveformWrap.addEventListener("pointermove", (e) => {
      const ratio = ratioFromPointer(e.clientX);
      state.waveHoverRatio = ratio;
      const rect = dom.waveformWrap.getBoundingClientRect();
      const px = Math.min(rect.width - 28, Math.max(28, ratio * rect.width));
      dom.waveTooltip.style.left = `${px}px`;
      dom.waveTooltip.textContent = formatTime(ratio * getActiveTrack().duration);
      dom.waveTooltip.classList.add("is-visible");

      if (state.isScrubbing) {
        seekToTime(ratio * getActiveTrack().duration);
      } else {
        drawWaveform();
      }
    });

    dom.waveformWrap.addEventListener("pointerup", () => {
      state.isScrubbing = false;
    });

    dom.waveformWrap.addEventListener("pointerleave", () => {
      state.isScrubbing = false;
      state.waveHoverRatio = null;
      dom.waveTooltip.classList.remove("is-visible");
      drawWaveform();
    });

    dom.waveformWrap.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        seekToTime(state.currentTime - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        seekToTime(state.currentTime + 5);
      } else if (e.key === " ") {
        e.preventDefault();
        togglePlayback();
      }
    });

    // Timeline click-to-scrub on all 3 lanes
    [dom.videoLane, dom.audioLane, dom.lyricsLane].forEach((lane) => {
      lane.addEventListener("click", (e) => {
        const rect = lane.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        seekToTime(ratio * getActiveTrack().duration);
      });
    });

    // Timeline lane mute / visibility toggles
    dom.toggleVideoLane.addEventListener("click", () => {
      state.laneVideoFx = !state.laneVideoFx;
      dom.toggleVideoLane.classList.toggle("is-muted", !state.laneVideoFx);
      dom.videoLane.classList.toggle("is-dimmed", !state.laneVideoFx);
      showToast(state.laneVideoFx ? "Визуальные эффекты клипа включены" : "Визуальные эффекты клипа скрыты");
    });

    dom.toggleAudioLane.addEventListener("click", () => {
      state.laneAudioEnabled = !state.laneAudioEnabled;
      dom.toggleAudioLane.classList.toggle("is-muted", !state.laneAudioEnabled);
      dom.audioLane.classList.toggle("is-dimmed", !state.laneAudioEnabled);
      synth.applyVolume();
      showToast(state.laneAudioEnabled ? "Аудиодорожка включена" : "Аудиодорожка отключена (Mute)");
    });

    dom.toggleLyricsLane.addEventListener("click", () => {
      state.laneLyricsVisible = !state.laneLyricsVisible;
      dom.toggleLyricsLane.classList.toggle("is-muted", !state.laneLyricsVisible);
      dom.lyricsLane.classList.toggle("is-dimmed", !state.laneLyricsVisible);
      updateTimeUI();
      showToast(state.laneLyricsVisible ? "Субтитры на клипе включены" : "Субтитры на клипе скрыты");
    });

    // Right AI Prompt Studio controls
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = PROMPT_PRESETS[btn.dataset.preset];
        if (!preset) return;
        dom.promptInput.value = preset.prompt;
        selectFormChip("genre", preset.genre);
        selectFormChip("mood", preset.mood);
        selectFormChip("voice", preset.voice);
        selectFormChip("format", preset.format);
        showToast(`Шаблон «${preset.genre} · ${preset.voice}» загружен в редактор`);
      });
    });

    dom.autoLyricsBtn.addEventListener("click", () => {
      dom.promptInput.value = AUTO_LYRICS_BANK[state.form.genre] || AUTO_LYRICS_BANK["Поп"];
      showToast(`Сгенерирован черновик текста в жанре «${state.form.genre}»`);
    });

    document.querySelectorAll("#genreChips [data-genre]").forEach((btn) => {
      btn.addEventListener("click", () => selectFormChip("genre", btn.dataset.genre));
    });
    document.querySelectorAll("#moodChips [data-mood]").forEach((btn) => {
      btn.addEventListener("click", () => selectFormChip("mood", btn.dataset.mood));
    });
    document.querySelectorAll("#voiceToggle [data-voice]").forEach((btn) => {
      btn.addEventListener("click", () => selectFormChip("voice", btn.dataset.voice));
    });
    document.querySelectorAll("#videoFormatToggle [data-format]").forEach((btn) => {
      btn.addEventListener("click", () => selectFormChip("format", btn.dataset.format));
    });

    dom.generateBtn.addEventListener("click", runGeneration);

    // Export button
    dom.exportBtn.addEventListener("click", () => {
      const track = getActiveTrack();
      showToast(`Подготовлен экспорт «${track.title}» (${track.format} MP4 + WAV 48 кГц)`);
    });

    // Mobile section tabs
    document.querySelectorAll("[data-mobile-switch]").forEach((btn) => {
      btn.addEventListener("click", () => switchMobileTab(btn.dataset.mobileSwitch));
    });

    // Modal: API и тарифы
    const openModal = () => {
      dom.apiModalBackdrop.classList.add("is-open");
      document.body.style.overflow = "hidden";
    };
    const closeModal = () => {
      dom.apiModalBackdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    dom.openApiModalBtn.addEventListener("click", openModal);
    dom.closeApiModalBtn.addEventListener("click", closeModal);
    dom.apiModalBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.apiModalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && dom.apiModalBackdrop.classList.contains("is-open")) {
        closeModal();
      }
    });

    dom.copyWebhookBtn.addEventListener("click", () => {
      const url = dom.webhookUrlCode.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      showToast("Webhook URL скопирован в буфер обмена");
    });

    dom.testWebhookBtn.addEventListener("click", () => {
      dom.testWebhookBtn.disabled = true;
      dom.testWebhookBtn.textContent = "Проверка...";
      setTimeout(() => {
        dom.testWebhookBtn.disabled = false;
        dom.testWebhookBtn.textContent = "Проверить Webhook";
        showToast("Webhook 200 OK: Suno v4, Udio Stem и Kling 1.6 отвечают за 142 мс");
      }, 650);
    });

    // Billing period toggle inside modal
    document.querySelectorAll("#billingToggle [data-billing]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const period = btn.dataset.billing;
        document.querySelectorAll("#billingToggle [data-billing]").forEach((b) => {
          b.classList.toggle("is-selected", b === btn);
        });
        document.querySelectorAll(".plan-price").forEach((el) => {
          const val = period === "year" ? el.dataset.year : el.dataset.month;
          el.innerHTML = `${val} <span>/ мес</span>`;
        });
      });
    });

    document.querySelectorAll(".plan-select-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(`Выбран тариф «${btn.dataset.plan}» — демо-режим оплаты подключён`);
      });
    });

    // Resize handling
    window.addEventListener("resize", () => {
      resizeWaveformCanvas();
      updateTimeUI();
    });
  }

  function selectFormChip(type, value) {
    state.form[type] = value;
    const selectorMap = {
      genre: "#genreChips [data-genre]",
      mood: "#moodChips [data-mood]",
      voice: "#voiceToggle [data-voice]",
      format: "#videoFormatToggle [data-format]"
    };
    const attrMap = {
      genre: "genre",
      mood: "mood",
      voice: "voice",
      format: "format"
    };
    document.querySelectorAll(selectorMap[type]).forEach((el) => {
      el.classList.toggle("is-selected", el.dataset[attrMap[type]] === value);
    });
  }

  /* ===========================
     BOOTSTRAP
  =========================== */
  function init() {
    renderTrackList();
    renderActiveTrackDetails();
    updatePlayIcons();
    bindEvents();
    resizeWaveformCanvas();
    requestAnimationFrame(tick);
  }

  init();
})();
