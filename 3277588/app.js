'use strict';

(() => {
  /* =========================================================
     1. GAME DATA & CONFIGS (1:1 WITH GDD SPEC)
     ========================================================= */
  const STORAGE_KEY = 'strata_vertical_slice_v1';

  const BLOCKS = {
    soil: {
      id: 'soil',
      name: 'Грунт',
      baseHp: 14,
      ore: 4,
      shards: 0,
      wear: 1.2,
      hardness: 0.25,
      turbo: 6,
      fill: '#664b36',
      top: '#846248',
      dark: '#473323',
      shardColors: ['#7d5c43', '#5c422f', '#9c775a'],
      volatile: false
    },
    limestone: {
      id: 'limestone',
      name: 'Известняк',
      baseHp: 34,
      ore: 10,
      shards: 0,
      wear: 3.4,
      hardness: 0.56,
      turbo: 9,
      fill: '#6c717a',
      top: '#8e949f',
      dark: '#4a4e55',
      shardColors: ['#8c929d', '#636871', '#aeb4bf'],
      volatile: false
    },
    copper: {
      id: 'copper',
      name: 'Медная жила',
      baseHp: 46,
      ore: 28,
      shards: 0,
      wear: 4.0,
      hardness: 0.65,
      turbo: 13,
      fill: '#5c5f67',
      top: '#7d818b',
      dark: '#3e4148',
      vein: '#d98245',
      veinBright: '#f5b078',
      shardColors: ['#d98245', '#f5b078', '#6b6f78'],
      volatile: false
    },
    crystal: {
      id: 'crystal',
      name: 'Кварц-кристалл',
      baseHp: 58,
      ore: 42,
      shards: 1,
      wear: -4.5,
      hardness: 0.72,
      turbo: 26,
      fill: '#284c5e',
      top: '#3e738c',
      dark: '#193340',
      vein: '#59c7dc',
      veinBright: '#b5f3ff',
      shardColors: ['#59c7dc', '#b5f3ff', '#3b7b94'],
      volatile: true
    },
    magma: {
      id: 'magma',
      name: 'Магма-базальт',
      baseHp: 96,
      ore: 68,
      shards: 2,
      wear: 10.5,
      hardness: 0.96,
      turbo: 18,
      fill: '#332528',
      top: '#4e373a',
      dark: '#1f1618',
      vein: '#e0532c',
      veinBright: '#ffa447',
      shardColors: ['#e0532c', '#ffa447', '#423134'],
      volatile: true
    }
  };

  const BIOMES = [
    {
      id: 'quarry',
      name: 'Карьер Известняка',
      subtitle: 'Мягкий грунт, медные прожилки',
      badge: 'x1.0 руда',
      oreMult: 1.0,
      bounceMult: 1.0,
      wearMult: 0.9,
      depthOffset: 0,
      swatch: 'linear-gradient(135deg, #6d513b, #868b94)',
      bgTop: '#13161b',
      bgBot: '#090a0d',
      wallFill: '#1d2027',
      wallEdge: '#2e333d',
      ambientDust: 'rgba(218, 210, 195, 0.14)',
      weights(depth) {
        const d = Math.min(depth / 120, 1);
        return {
          empty: 0.08,
          soil: 0.44 - d * 0.22,
          limestone: 0.28 + d * 0.08,
          copper: 0.13 + d * 0.05,
          crystal: 0.05 + d * 0.03,
          magma: 0.02 + d * 0.06
        };
      }
    },
    {
      id: 'rift',
      name: 'Кристальный Разлом',
      subtitle: 'Кластеры кварца, упругий отскок',
      badge: 'x1.45 руда',
      oreMult: 1.45,
      bounceMult: 1.15,
      wearMult: 1.0,
      depthOffset: 35,
      swatch: 'linear-gradient(135deg, #275368, #59c7dc)',
      bgTop: '#0d1822',
      bgBot: '#070b10',
      wallFill: '#162531',
      wallEdge: '#274357',
      ambientDust: 'rgba(98, 206, 228, 0.16)',
      weights(depth) {
        const d = Math.min(depth / 140, 1);
        return {
          empty: 0.13,
          soil: 0.18 - d * 0.08,
          limestone: 0.34 + d * 0.04,
          copper: 0.13,
          crystal: 0.16 + d * 0.02,
          magma: 0.06 + d * 0.05
        };
      }
    },
    {
      id: 'caldera',
      name: 'Базальтовая Кальдера',
      subtitle: 'Магматические пробки и осколки',
      badge: 'x2.1 руда',
      oreMult: 2.1,
      bounceMult: 1.08,
      wearMult: 1.2,
      depthOffset: 80,
      swatch: 'linear-gradient(135deg, #432425, #e0532c)',
      bgTop: '#1c1010',
      bgBot: '#0b0708',
      wallFill: '#291818',
      wallEdge: '#472724',
      ambientDust: 'rgba(235, 118, 65, 0.18)',
      weights(depth) {
        const d = Math.min(depth / 160, 1);
        return {
          empty: 0.09,
          soil: 0.11 - d * 0.05,
          limestone: 0.31,
          copper: 0.19,
          crystal: 0.11 + d * 0.02,
          magma: 0.19 + d * 0.06
        };
      }
    }
  ];

  const CHARACTERS = [
    {
      id: 'korney',
      name: 'Корней «Кувалда»',
      role: 'Пробитие +28% · тяжелее кирка',
      badge: 'Вес',
      accent: '#e08b3e',
      cleaveBonus: 0.28,
      weightBonus: 0.28,
      bounceMod: -0.1,
      critBonus: 0,
      turboRate: 1.0,
      durabilityBonus: 0,
      ricochetRamp: 0
    },
    {
      id: 'lira',
      name: 'Лира «Искра»',
      role: 'Крит +18% · заряд Турбо +35%',
      badge: 'Крит',
      accent: '#59c7dc',
      cleaveBonus: 0.04,
      weightBonus: 0,
      bounceMod: 0.04,
      critBonus: 0.18,
      turboRate: 1.35,
      durabilityBonus: 0,
      ricochetRamp: 0
    },
    {
      id: 'timur',
      name: 'Тимур «Рикошет»',
      role: '+24% урон от отскока · +25 прочность',
      badge: 'Стойкость',
      accent: '#5db882',
      cleaveBonus: 0.06,
      weightBonus: 0,
      bounceMod: 0.14,
      critBonus: 0.05,
      turboRate: 1.05,
      durabilityBonus: 25,
      ricochetRamp: 0.24
    }
  ];

  const UPGRADES = [
    {
      id: 'weight',
      name: 'Вес обуха',
      desc: 'Ускоряет падение и пробивает мягкую породу насквозь без потери скорости.',
      baseCost: 45,
      ratio: 1.52,
      maxLevel: 10,
      icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v14"/><path d="m7 12 5 5 5-5"/><path d="M5 21h14"/></svg>'
    },
    {
      id: 'sharpness',
      name: 'Заточка кромки',
      desc: 'Базовый урон по известняку и броне магматического базальта.',
      baseCost: 40,
      ratio: 1.52,
      maxLevel: 10,
      icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 18.5 9.5"/><path d="M4 20 15 9"/><path d="M11 4c3.6 0 7 2 9 5"/></svg>'
    },
    {
      id: 'bounce',
      name: 'Упругость рукояти',
      desc: 'Точность манёвра в воздухе, импульс рикошета и окно удержания комбо.',
      baseCost: 50,
      ratio: 1.5,
      maxLevel: 10,
      icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17c2-7 6-10 8-10s6 3 8 10"/><path d="M12 7V3"/></svg>'
    },
    {
      id: 'crit',
      name: 'Резонансный крит',
      desc: 'Шанс и сила крита; с 3-го уровня бьёт ударной волной по соседним блокам.',
      baseCost: 60,
      ratio: 1.55,
      maxLevel: 10,
      icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
    }
  ];

  /* =========================================================
     2. PERSISTENT PROFILE STATE
     ========================================================= */
  const defaultSave = () => ({
    ore: 120,
    shards: 0,
    runs: 0,
    bestDepth: 0,
    biomeId: 'quarry',
    charId: 'korney',
    upgrades: {
      weight: 1,
      sharpness: 1,
      bounce: 1,
      crit: 1
    }
  });

  function loadSave() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultSave();
      const parsed = JSON.parse(raw);
      return {
        ...defaultSave(),
        ...parsed,
        upgrades: {
          ...defaultSave().upgrades,
          ...(parsed.upgrades || {})
        }
      };
    } catch {
      return defaultSave();
    }
  }

  let profile = loadSave();

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      /* ignore storage quota errors */
    }
  }

  function getBiome() {
    return BIOMES.find((b) => b.id === profile.biomeId) || BIOMES[0];
  }

  function getCharacter() {
    return CHARACTERS.find((c) => c.id === profile.charId) || CHARACTERS[0];
  }

  function upgradeCost(up, level) {
    return Math.round(up.baseCost * Math.pow(up.ratio, level - 1));
  }

  function computePickaxeStats() {
    const ch = getCharacter();
    const biome = getBiome();
    const u = profile.upgrades;

    const baseDamage = (18 + 9 * (u.sharpness - 1)) * (1 + 0.08 * (u.weight - 1));
    const gravity = (860 + 58 * (u.weight - 1)) * (1 + ch.weightBonus * 0.45);
    const maxFallSpeed = (530 + 36 * (u.weight - 1)) * (1 + ch.weightBonus * 0.25);
    const cleaveRatio = Math.min(1.25, 0.36 + 0.075 * (u.weight - 1) + ch.cleaveBonus);
    const steerAccel = 980 + 115 * (u.bounce - 1);
    const restitution = Math.max(0.32, Math.min(0.84, (0.52 + 0.028 * (u.bounce - 1) + ch.bounceMod) * biome.bounceMult));
    const comboWindow = 1.45 + 0.12 * (u.bounce - 1);
    const critChance = Math.min(0.72, 0.10 + 0.045 * (u.crit - 1) + ch.critBonus);
    const critMult = 2.2 + 0.15 * (u.crit - 1);
    const splashLevel = u.crit >= 3 ? 0.45 + 0.05 * (u.crit - 3) : 0;
    const maxDurability = 100 + ch.durabilityBonus + (u.weight - 1) * 4;

    return {
      baseDamage,
      gravity,
      maxFallSpeed,
      cleaveRatio,
      steerAccel,
      restitution,
      comboWindow,
      critChance,
      critMult,
      splashLevel,
      maxDurability,
      turboRate: ch.turboRate,
      ricochetRamp: ch.ricochetRamp,
      accent: ch.accent
    };
  }

  /* =========================================================
     3. PROCEDURAL WEB AUDIO ENGINE
     ========================================================= */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    unlock() {
      if (!this.enabled) return;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    playImpact(blockId, isBreak, isCrit, combo) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;

      // 1. Stone / impact thud oscillator
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const pitchBoost = Math.min(combo * 16, 220);

      let startFreq = 155;
      let endFreq = 46;
      let type = 'triangle';

      if (blockId === 'soil') {
        startFreq = 120;
        endFreq = 42;
      } else if (blockId === 'copper') {
        startFreq = 420 + pitchBoost * 0.6;
        endFreq = 210;
        type = 'sine';
      } else if (blockId === 'crystal') {
        startFreq = 720 + pitchBoost;
        endFreq = 1120 + pitchBoost * 0.5;
        type = 'sine';
      } else if (blockId === 'magma') {
        startFreq = 98;
        endFreq = 32;
        type = 'sawtooth';
      }

      if (isCrit) {
        startFreq *= 1.28;
      }

      osc.type = type;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), now + (isBreak ? 0.13 : 0.08));

      const vol = isCrit ? 0.22 : isBreak ? 0.15 : 0.09;
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (isBreak ? 0.16 : 0.09));

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);

      // 2. Crisp rock/ore crackle burst
      if (isBreak || isCrit) {
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.075);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.32));
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = blockId === 'crystal' ? 2400 : blockId === 'copper' ? 1600 : 900;
        filter.Q.value = 1.4;

        const nGain = this.ctx.createGain();
        nGain.gain.setValueAtTime(isCrit ? 0.18 : 0.11, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(this.ctx.destination);
        noise.start(now);
      }
    }

    playSlam(isOverdrive) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = isOverdrive ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(isOverdrive ? 260 : 190, now);
      osc.frequency.exponentialRampToValueAtTime(isOverdrive ? 620 : 65, now + 0.18);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
    }

    playUpgrade() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      [440, 660].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.065);
        gain.gain.setValueAtTime(0.11, now + idx * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.065);
        osc.stop(now + idx * 0.065 + 0.13);
      });
    }
  }

  const sfx = new SoundEngine();

  /* =========================================================
     4. CANVAS VERTICAL-SLICE ENGINE + GAME FEEL SYSTEM
     ========================================================= */
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const W = 360;
  const H = 608;
  const WALL_W = 18;
  const COLS = 6;
  const CELL = (W - WALL_W * 2) / COLS; // 54px
  const START_STRATA_Y = 230;

  let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let userReduceShake = reducedMotion;

  const game = {
    state: 'ready', // 'ready' | 'playing' | 'summary'
    timeScale: 1,
    hitStopId: 0,
    hitStopRemaining: 0,
    trauma: 0,
    shakeClock: 0,
    camY: 0,
    camZoom: 1,
    flashTimestamps: [],
    flashAlpha: 0,
    flashColor: '#ffd9b0',

    // Run metrics
    depth: 0,
    runOre: 0,
    runShards: 0,
    blocksBroken: 0,
    combo: 0,
    comboTimer: 0,
    bestComboMult: 1.0,
    turbo: 0, // 0..100
    overdriveTimer: 0,
    slamCooldown: 0,
    slamActiveTimer: 0,
    ricochetStacks: 0,
    durability: 100,
    maxDurability: 100,
    stuckTimer: 0,

    // Pickaxe body
    pick: {
      x: W / 2,
      y: 120,
      vx: 0,
      vy: 0,
      r: 17,
      angle: 0,
      angVel: 0,
      scaleX: 1,
      scaleY: 1,
      trail: []
    },

    // World
    rows: new Map(),
    generatedUpToRow: -1,
    particles: [],
    rings: [],
    popups: [],
    dust: [],

    // Input state
    input: {
      left: false,
      right: false,
      pointerActive: false,
      pointerX: W / 2
    },

    telemetry: []
  };

  function setupHiDpiCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbientDust() {
    game.dust = [];
    for (let i = 0; i < 24; i++) {
      game.dust.push({
        x: WALL_W + Math.random() * (W - WALL_W * 2),
        y: Math.random() * H,
        r: 1 + Math.random() * 1.8,
        vy: -8 - Math.random() * 14,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function pickWeightedBlock(depth) {
    const weights = getBiome().weights(depth);
    const entries = Object.entries(weights);
    let total = 0;
    for (const [, w] of entries) total += Math.max(0, w);
    let r = Math.random() * total;
    for (const [key, w] of entries) {
      r -= Math.max(0, w);
      if (r <= 0) return key;
    }
    return 'limestone';
  }

  function blockHpAtDepth(def, depth) {
    const effectiveDepth = depth + getBiome().depthOffset * 0.55;
    return Math.round(def.baseHp * Math.pow(1 + 0.016 * effectiveDepth, 1.12));
  }

  function generateRow(rowIndex) {
    if (game.rows.has(rowIndex)) return;
    const depth = Math.max(0, Math.round((rowIndex * CELL) / (CELL * 0.65)));
    const row = new Array(COLS).fill(null);

    // Guarantee top row is easy entry soil/copper so first drop feels punchy
    if (rowIndex === 0) {
      for (let c = 0; c < COLS; c++) {
        const type = c === 2 || c === 3 ? 'soil' : c === 1 || c === 4 ? 'copper' : 'soil';
        const def = BLOCKS[type];
        const hp = blockHpAtDepth(def, 0);
        row[c] = {
          type,
          hp,
          maxHp: hp,
          flash: 0,
          seed: Math.random() * 100
        };
      }
      game.rows.set(rowIndex, row);
      return;
    }

    let magmaCount = 0;
    for (let c = 0; c < COLS; c++) {
      let type = pickWeightedBlock(depth);
      if (type === 'empty') {
        row[c] = null;
        continue;
      }
      // Avoid impossible full wall of magma across all 6 columns
      if (type === 'magma') {
        magmaCount++;
        if (magmaCount > 3) type = 'limestone';
      }
      const def = BLOCKS[type];
      const hp = blockHpAtDepth(def, depth);
      row[c] = {
        type,
        hp,
        maxHp: hp,
        flash: 0,
        seed: Math.random() * 100
      };
    }

    // Ensure at least 4 blocks per row so shaft stays substantial
    const filled = row.filter(Boolean).length;
    if (filled < 4) {
      for (let c = 0; c < COLS; c++) {
        if (!row[c]) {
          const def = BLOCKS.limestone;
          const hp = blockHpAtDepth(def, depth);
          row[c] = { type: 'limestone', hp, maxHp: hp, flash: 0, seed: Math.random() * 100 };
          break;
        }
      }
    }

    game.rows.set(rowIndex, row);
  }

  function ensureRowsAhead() {
    const bottomWorldY = game.camY + H + CELL * 4;
    const neededRow = Math.max(12, Math.ceil((bottomWorldY - START_STRATA_Y) / CELL));
    while (game.generatedUpToRow < neededRow) {
      game.generatedUpToRow++;
      generateRow(game.generatedUpToRow);
    }

    // Prune far-above rows to keep memory flat (like Unity chunk pooling)
    const minRow = Math.floor((game.camY - CELL * 4 - START_STRATA_Y) / CELL);
    for (const key of game.rows.keys()) {
      if (key < minRow) game.rows.delete(key);
    }
  }

  function pushTelemetry(label, detail, tone = 'normal') {
    game.telemetry.unshift({ label, detail, tone });
    if (game.telemetry.length > 3) game.telemetry.pop();
    renderTelemetry();
  }

  /* ---- Game Feel Dispatcher (game-feel/SKILL.md) ---- */
  function triggerFeedback(tier, wx, wy, meta = {}) {
    const strength = userReduceShake ? 0.18 : 1.0;

    let traumaAdd = 0.14;
    let stopDur = 0;
    let shardCount = 4;

    if (tier === 'medium') {
      traumaAdd = 0.34;
      stopDur = userReduceShake ? 0 : 0.042;
      shardCount = 10;
    } else if (tier === 'large') {
      traumaAdd = 0.74;
      stopDur = userReduceShake ? 0 : 0.095;
      shardCount = 24;
    }

    // Additive trauma clamped 0..1
    game.trauma = Math.min(1, game.trauma + traumaAdd * strength);

    // Hit-stop with newest-call-wins token (skip if already frozen so multi-hit never locks)
    if (stopDur > 0 && game.hitStopRemaining <= 0) {
      game.hitStopId += 1;
      game.timeScale = 0.06;
      game.hitStopRemaining = stopDur;
    }

    // Squash & stretch on pickaxe (preserves approximate area)
    if (tier === 'large') {
      game.pick.scaleX = 1.32;
      game.pick.scaleY = 0.72;
      game.camZoom = userReduceShake ? 1.0 : 1.045;
    } else if (tier === 'medium') {
      game.pick.scaleX = 1.22;
      game.pick.scaleY = 0.8;
    } else {
      game.pick.scaleX = 1.12;
      game.pick.scaleY = 0.89;
    }

    // WCAG 2.3.1 flash cap: max 3 bright flashes per rolling 1000ms
    if (tier === 'large' && !userReduceShake) {
      const nowMs = performance.now();
      game.flashTimestamps = game.flashTimestamps.filter((t) => nowMs - t < 1000);
      if (game.flashTimestamps.length < 3) {
        game.flashTimestamps.push(nowMs);
        game.flashAlpha = 0.22;
        game.flashColor = meta.flashColor || '#ffe3be';
      }
    }

    // Shards
    const colors = meta.colors || ['#9c9fa8', '#6c7078'];
    for (let i = 0; i < shardCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = (tier === 'large' ? 110 : 75) + Math.random() * (tier === 'large' ? 230 : 140);
      game.particles.push({
        x: wx + (Math.random() - 0.5) * 16,
        y: wy + (Math.random() - 0.5) * 12,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 65,
        size: (tier === 'large' ? 3.5 : 2.5) + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 14,
        life: 0.34 + Math.random() * 0.34,
        maxLife: 0.68,
        color: colors[i % colors.length]
      });
    }

    if (tier === 'large') {
      game.rings.push({
        x: wx,
        y: wy,
        r: 10,
        maxR: meta.ringRadius || 64,
        life: 0.28,
        maxLife: 0.28,
        color: meta.ringColor || '#e08b3e'
      });
    }
  }

  function spawnPopup(wx, wy, text, color, big = false) {
    game.popups.push({
      x: wx + (Math.random() - 0.5) * 14,
      y: wy - 8,
      vy: big ? -78 : -54,
      text,
      color,
      big,
      life: big ? 0.78 : 0.6,
      maxLife: big ? 0.78 : 0.6
    });
  }

  function comboMultiplier() {
    if (game.combo <= 1) return 1.0;
    return Number((1 + Math.min((game.combo - 1) * 0.12, 2.0)).toFixed(2));
  }

  function resetRunWorld() {
    const stats = computePickaxeStats();
    game.rows.clear();
    game.generatedUpToRow = -1;
    game.particles = [];
    game.rings = [];
    game.popups = [];
    game.trauma = 0;
    game.camY = 0;
    game.camZoom = 1;
    game.timeScale = 1;
    game.hitStopRemaining = 0;
    game.flashAlpha = 0;

    game.depth = 0;
    game.runOre = 0;
    game.runShards = 0;
    game.blocksBroken = 0;
    game.combo = 0;
    game.comboTimer = 0;
    game.bestComboMult = 1.0;
    game.turbo = 0;
    game.overdriveTimer = 0;
    game.slamCooldown = 0;
    game.slamActiveTimer = 0;
    game.ricochetStacks = 0;
    game.maxDurability = stats.maxDurability;
    game.durability = stats.maxDurability;
    game.stuckTimer = 0;

    game.pick = {
      x: W / 2,
      y: 120,
      vx: 0,
      vy: 40,
      r: 17,
      angle: 0,
      angVel: 2.2,
      scaleX: 1,
      scaleY: 1,
      trail: []
    };

    ensureRowsAhead();
    updateHud();
  }

  function startRun() {
    sfx.unlock();
    resetRunWorld();
    game.state = 'playing';
    dom.overlayStart.classList.add('is-hidden');
    dom.overlaySummary.classList.add('is-hidden');
    pushTelemetry('run_start', `${getBiome().name} · ${getCharacter().name}`, 'ok');
  }

  function finishRun(reasonText) {
    if (game.state !== 'playing') return;
    game.state = 'summary';
    game.timeScale = 1;
    game.hitStopRemaining = 0;

    profile.ore += game.runOre;
    profile.shards += game.runShards;
    profile.runs += 1;
    if (game.depth > profile.bestDepth) {
      profile.bestDepth = game.depth;
    }
    persistSave();

    dom.summaryReason.textContent = reasonText;
    dom.sumDepth.textContent = `${game.depth} м`;
    dom.sumOre.textContent = `+${game.runOre}${game.runShards > 0 ? ` · +${game.runShards} оск.` : ''}`;
    dom.sumBlocks.textContent = String(game.blocksBroken);
    dom.sumCombo.textContent = `x${game.bestComboMult.toFixed(1)}`;
    dom.overlaySummary.classList.remove('is-hidden');

    pushTelemetry('run_end', `${game.depth}м · +${game.runOre} руды`, 'crit');
    renderWalletAndUpgrades();
    updateHud();
  }

  function triggerSlamOrOverdrive() {
    if (game.state !== 'playing') return;
    sfx.unlock();

    if (game.turbo >= 100 && game.overdriveTimer <= 0) {
      game.turbo = 0;
      game.overdriveTimer = 4.6;
      game.pick.vy = Math.max(game.pick.vy + 260, 520);
      sfx.playSlam(true);
      triggerFeedback('large', game.pick.x, game.pick.y, {
        colors: ['#e08b3e', '#ffd7a8', '#fff4e4'],
        ringColor: '#ffaa55',
        ringRadius: 76
      });
      spawnPopup(game.pick.x, game.pick.y - 16, 'OVERDRIVE', '#ffba6b', true);
      pushTelemetry('overdrive_on', 'Турбо-резонанс +80% урон (4.6с)', 'crit');
      return;
    }

    if (game.slamCooldown > 0) return;
    game.slamCooldown = 0.85;
    game.slamActiveTimer = 0.34;
    game.pick.vy = Math.max(game.pick.vy + 390, 610);
    game.pick.angVel = (game.pick.vx >= 0 ? 1 : -1) * 14;
    sfx.playSlam(false);
    triggerFeedback('small', game.pick.x, game.pick.y, {
      colors: ['#e08b3e', '#d6d2c8']
    });
  }

  function damageCell(rowIdx, colIdx, damage, isCrit, isSplash = false) {
    const row = game.rows.get(rowIdx);
    if (!row || !row[colIdx]) return false;

    const cell = row[colIdx];
    const def = BLOCKS[cell.type];
    const bx = WALL_W + colIdx * CELL + CELL / 2;
    const by = START_STRATA_Y + rowIdx * CELL + CELL / 2;

    cell.hp -= damage;
    cell.flash = 1.0;

    if (cell.hp <= 0) {
      row[colIdx] = null;
      game.blocksBroken += 1;

      const stats = computePickaxeStats();
      const biome = getBiome();

      if (!isSplash) {
        game.combo += 1;
        game.comboTimer = stats.comboWindow;
      }

      const mult = comboMultiplier();
      if (mult > game.bestComboMult) game.bestComboMult = mult;

      const oreGain = Math.max(1, Math.round(def.ore * biome.oreMult * (1 + (mult - 1) * 0.45)));
      game.runOre += oreGain;

      if (def.shards > 0) {
        game.runShards += def.shards;
      }

      if (game.overdriveTimer <= 0) {
        game.turbo = Math.min(100, game.turbo + def.turbo * stats.turboRate);
      }

      // Crystal restores durability!
      if (def.wear < 0) {
        game.durability = Math.min(game.maxDurability, game.durability + Math.abs(def.wear));
        spawnPopup(bx, by - 10, `+${Math.round(Math.abs(def.wear))}% HP`, '#7de3a6', false);
      }

      const tier = isCrit || def.volatile || game.overdriveTimer > 0 ? 'large' : 'medium';
      if (!isSplash) {
        sfx.playImpact(cell.type, true, isCrit, game.combo);
        triggerFeedback(tier, bx, by, {
          colors: def.shardColors,
          ringColor: def.veinBright || '#e08b3e',
          flashColor: cell.type === 'crystal' ? '#aef0fa' : '#ffdab0'
        });
      }

      const label = isCrit ? `CRIT ${Math.round(damage)}` : `+${oreGain}`;
      const popCol = isCrit ? '#ffbe6b' : cell.type === 'crystal' ? '#8ef0ff' : cell.type === 'copper' ? '#f5b078' : '#edeae2';
      spawnPopup(bx, by, label, popCol, isCrit || def.volatile);

      if (isCrit && !isSplash) {
        pushTelemetry('crit_break', `${def.name} · ${Math.round(damage)} урона`, 'crit');
      } else if (def.shards > 0 && !isSplash) {
        pushTelemetry('rare_drop', `${def.name} · +${def.shards} оск.`, 'ok');
      }

      // Crit level 3+ triggers shockwave splash to orthogonal neighbors
      if (isCrit && !isSplash && stats.splashLevel > 0) {
        const splashDmg = damage * stats.splashLevel;
        damageCell(rowIdx, colIdx - 1, splashDmg, false, true);
        damageCell(rowIdx, colIdx + 1, splashDmg, false, true);
        damageCell(rowIdx + 1, colIdx, splashDmg, false, true);
      }

      return true;
    }

    // Block survived hit
    if (!isSplash) {
      sfx.playImpact(cell.type, false, isCrit, game.combo);
      triggerFeedback(isCrit ? 'medium' : 'small', bx, by, {
        colors: def.shardColors
      });
      spawnPopup(bx, by, `${Math.round(damage)}`, isCrit ? '#ffbe6b' : '#c6c9d1', isCrit);
    }
    return false;
  }

  function resolveCollisions(stats) {
    const p = game.pick;
    const biome = getBiome();

    // Shaft walls bounce
    if (p.x - p.r < WALL_W) {
      p.x = WALL_W + p.r;
      p.vx = Math.abs(p.vx) * 0.65 + 45;
      p.angVel = Math.abs(p.angVel) * 0.9 + 2;
    } else if (p.x + p.r > W - WALL_W) {
      p.x = W - WALL_W - p.r;
      p.vx = -Math.abs(p.vx) * 0.65 - 45;
      p.angVel = -Math.abs(p.angVel) * 0.9 - 2;
    }

    const minRow = Math.max(0, Math.floor((p.y - p.r - START_STRATA_Y) / CELL));
    const maxRow = Math.floor((p.y + p.r - START_STRATA_Y) / CELL);
    const minCol = Math.max(0, Math.floor((p.x - p.r - WALL_W) / CELL));
    const maxCol = Math.min(COLS - 1, Math.floor((p.x + p.r - WALL_W) / CELL));

    for (let r = minRow; r <= maxRow; r++) {
      const row = game.rows.get(r);
      if (!row) continue;

      for (let c = minCol; c <= maxCol; c++) {
        const cell = row[c];
        if (!cell) continue;

        const rx = WALL_W + c * CELL;
        const ry = START_STRATA_Y + r * CELL;

        const closestX = Math.max(rx, Math.min(p.x, rx + CELL));
        const closestY = Math.max(ry, Math.min(p.y, ry + CELL));
        const dx = p.x - closestX;
        const dy = p.y - closestY;
        const distSq = dx * dx + dy * dy;

        if (distSq >= p.r * p.r) continue;

        const dist = Math.sqrt(distSq) || 0.001;
        const nx = dx / dist;
        const ny = dy / dist;
        const overlap = p.r - dist;

        const def = BLOCKS[cell.type];
        const impactSpeed = Math.hypot(p.vx, p.vy);

        // Calculate impact damage
        const velFactor = Math.max(0.75, Math.min(1.7, Math.abs(p.vy) / 310 + 0.35));
        const comboFactor = 1 + Math.min(game.combo * 0.07, 1.3);
        const overdriveFactor = game.overdriveTimer > 0 ? 1.8 : 1.0;
        const slamFactor = game.slamActiveTimer > 0 ? 1.45 : 1.0;
        const ricochetFactor = 1 + game.ricochetStacks * stats.ricochetRamp;
        const isCrit = Math.random() < stats.critChance;

        const damage =
          stats.baseDamage *
          velFactor *
          comboFactor *
          overdriveFactor *
          slamFactor *
          ricochetFactor *
          (isCrit ? stats.critMult : 1.0);

        const broken = damageCell(r, c, damage, isCrit, false);

        if (broken) {
          game.ricochetStacks = 0;
          const canCleave =
            stats.cleaveRatio >= def.hardness ||
            game.overdriveTimer > 0 ||
            game.slamActiveTimer > 0 ||
            isCrit;

          if (canCleave && p.vy > 0) {
            // Retain strong downward momentum (feels weighty & juicy)
            p.vy = Math.max(195, p.vy * 0.78);
          } else {
            p.x += nx * overlap;
            p.y += ny * overlap;
            p.vy = -Math.max(175, Math.abs(p.vy) * stats.restitution * 0.72);
            p.vx += (Math.random() - 0.5) * 90;
          }
          return; // Resolve one break per sub-step for crisp cadence
        }

        // Survived hit -> push out & bounce
        p.x += nx * overlap;
        p.y += ny * overlap;

        if (ny < -0.4) {
          // Top face impact -> bounce upward
          const bounceSpeed = Math.max(210, Math.min(430, impactSpeed * stats.restitution));
          p.vy = -bounceSpeed;
          const offsetFromCenter = (p.x - (rx + CELL / 2)) / (CELL / 2);
          p.vx += offsetFromCenter * 135 + (Math.random() - 0.5) * 32;
          p.angVel = (p.vx >= 0 ? 1 : -1) * (6 + Math.random() * 6);
        } else {
          // Side impact -> horizontal ricochet
          p.vx = nx * Math.max(150, Math.abs(p.vx) * 0.75);
          p.vy = Math.max(p.vy * 0.7, -140);
        }

        // Timur's ricochet stack charges on non-lethal bounces
        if (stats.ricochetRamp > 0) {
          game.ricochetStacks = Math.min(4, game.ricochetStacks + 1);
        }

        // Durability wear on bounced impacts (reduced in Overdrive)
        if (def.wear > 0) {
          const wearMult = game.overdriveTimer > 0 ? 0.35 : 1.0;
          const wearLoss = def.wear * biome.wearMult * wearMult;
          game.durability = Math.max(0, game.durability - wearLoss);
          if (game.durability <= 0) {
            finishRun(cell.type === 'magma' ? 'Перегрев кромки о магму' : 'Кирка изношена · Извлечение');
          }
        }

        return;
      }
    }
  }

  function stepSimulation(rawDt) {
    // Clamp raw dt so background tab switches never explode physics
    const unscaledDt = Math.min(rawDt, 0.05);

    // 1. Real-time decay for hit-stop, camera trauma, zoom & flash (never frozen!)
    if (game.hitStopRemaining > 0) {
      game.hitStopRemaining -= unscaledDt;
      if (game.hitStopRemaining <= 0) {
        game.hitStopRemaining = 0;
        game.timeScale = 1;
      }
    }

    if (game.trauma > 0) {
      game.trauma = Math.max(0, game.trauma - 1.55 * unscaledDt);
      game.shakeClock += unscaledDt * 34;
    }

    game.camZoom += (1 - game.camZoom) * Math.min(1, unscaledDt * 12);
    if (game.flashAlpha > 0) {
      game.flashAlpha = Math.max(0, game.flashAlpha - unscaledDt * 1.8);
    }

    // Spring-return squash & stretch in real time
    game.pick.scaleX += (1 - game.pick.scaleX) * Math.min(1, unscaledDt * 14);
    game.pick.scaleY += (1 - game.pick.scaleY) * Math.min(1, unscaledDt * 14);

    // Ambient dust drift
    for (const d of game.dust) {
      d.y += d.vy * unscaledDt;
      d.x += Math.sin(performance.now() * 0.001 + d.phase) * 4 * unscaledDt;
      if (d.y < -10) {
        d.y = H + 10;
        d.x = WALL_W + Math.random() * (W - WALL_W * 2);
      }
    }

    // Update particles/rings/popups slightly slowed during hit-stop
    const dt = unscaledDt * game.timeScale;

    for (let i = game.particles.length - 1; i >= 0; i--) {
      const pt = game.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        game.particles.splice(i, 1);
        continue;
      }
      pt.vy += 520 * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.rot += pt.vrot * dt;
    }

    for (let i = game.rings.length - 1; i >= 0; i--) {
      const rg = game.rings[i];
      rg.life -= unscaledDt;
      if (rg.life <= 0) {
        game.rings.splice(i, 1);
      }
    }

    for (let i = game.popups.length - 1; i >= 0; i--) {
      const pp = game.popups[i];
      pp.life -= unscaledDt;
      if (pp.life <= 0) {
        game.popups.splice(i, 1);
        continue;
      }
      pp.y += pp.vy * unscaledDt;
      pp.vy *= 0.94;
    }

    // Decay block flash timers
    for (const row of game.rows.values()) {
      for (let c = 0; c < COLS; c++) {
        if (row[c] && row[c].flash > 0) {
          row[c].flash = Math.max(0, row[c].flash - unscaledDt * 7.5);
        }
      }
    }

    if (game.state !== 'playing') {
      // Gentle idle hover in ready state
      if (game.state === 'ready') {
        game.pick.angle = Math.sin(performance.now() * 0.0022) * 0.22;
      }
      return;
    }

    const stats = computePickaxeStats();
    const p = game.pick;

    // Timers
    if (game.comboTimer > 0) {
      game.comboTimer -= dt;
      if (game.comboTimer <= 0) {
        game.combo = 0;
      }
    }
    if (game.slamCooldown > 0) {
      game.slamCooldown = Math.max(0, game.slamCooldown - unscaledDt);
    }
    if (game.slamActiveTimer > 0) {
      game.slamActiveTimer = Math.max(0, game.slamActiveTimer - dt);
    }
    if (game.overdriveTimer > 0) {
      game.overdriveTimer = Math.max(0, game.overdriveTimer - dt);
    }

    // Horizontal player steering
    let steerDir = 0;
    if (game.input.left) steerDir -= 1;
    if (game.input.right) steerDir += 1;
    if (game.input.pointerActive && steerDir === 0) {
      const diff = game.input.pointerX - p.x;
      if (Math.abs(diff) > 8) {
        steerDir = Math.max(-1, Math.min(1, diff / 42));
      }
    }

    p.vx += steerDir * stats.steerAccel * dt;
    p.vx *= Math.pow(0.14, dt); // Crisp air damping
    p.vx = Math.max(-340, Math.min(340, p.vx));

    // Gravity & terminal speed
    const gravMult = game.overdriveTimer > 0 ? 1.24 : 1.0;
    p.vy = Math.min(stats.maxFallSpeed * gravMult, p.vy + stats.gravity * gravMult * dt);

    // Sub-step integration so high speeds never tunnel
    const steps = 3;
    const subDt = dt / steps;
    for (let s = 0; s < steps; s++) {
      if (game.state !== 'playing') break;
      p.x += p.vx * subDt;
      p.y += p.vy * subDt;
      resolveCollisions(stats);
    }

    // Anti-stuck safeguard
    if (Math.abs(p.vy) < 18) {
      game.stuckTimer += dt;
      if (game.stuckTimer > 0.55) {
        p.vy = 220;
        p.vx += (Math.random() - 0.5) * 140;
        game.stuckTimer = 0;
      }
    } else {
      game.stuckTimer = 0;
    }

    // Spin & motion ribbon
    p.angle += p.angVel * dt;
    p.angVel += (p.vx * 0.028 - p.angVel) * Math.min(1, dt * 4);
    p.trail.unshift({ x: p.x, y: p.y });
    if (p.trail.length > 9) p.trail.pop();

    // Update depth
    const curDepth = Math.max(0, Math.floor((p.y - START_STRATA_Y) / (CELL * 0.65)));
    if (curDepth > game.depth) {
      game.depth = curDepth;
    }

    // Smooth camera follow with downward look-ahead
    const targetCamY = Math.max(0, p.y - H * 0.34);
    game.camY += (targetCamY - game.camY) * Math.min(1, unscaledDt * 8.5);

    ensureRowsAhead();
    updateHud();
  }

  /* =========================================================
     5. HIGH-CRAFT 2D CANVAS RENDERER
     ========================================================= */
  function drawBlock(rx, ry, cell) {
    const def = BLOCKS[cell.type];
    const pad = 1.5;
    const x = rx + pad;
    const y = ry + pad;
    const s = CELL - pad * 2;

    // Base stone slab
    ctx.fillStyle = def.fill;
    ctx.fillRect(x, y, s, s);

    // Top bevel highlight & bottom shadow for tactile 2D depth
    ctx.fillStyle = def.top;
    ctx.fillRect(x, y, s, 4);
    ctx.fillStyle = def.dark;
    ctx.fillRect(x, y + s - 4, s, 4);

    // Subtle rock strata grain
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    const bandY = y + 12 + (cell.seed % 18);
    ctx.fillRect(x + 4, bandY, s - 8, 2);

    // Ore-specific detail
    if (cell.type === 'copper') {
      ctx.fillStyle = def.vein;
      ctx.beginPath();
      ctx.moveTo(x + 9, y + 14);
      ctx.lineTo(x + 25, y + 10);
      ctx.lineTo(x + 29, y + 23);
      ctx.lineTo(x + 14, y + 26);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = def.veinBright;
      ctx.fillRect(x + 31, y + 30, 11, 8);
      ctx.fillRect(x + 12, y + 34, 8, 5);
    } else if (cell.type === 'crystal') {
      ctx.fillStyle = def.vein;
      ctx.beginPath();
      ctx.moveTo(x + s * 0.5, y + 8);
      ctx.lineTo(x + s - 10, y + s * 0.5);
      ctx.lineTo(x + s * 0.5, y + s - 9);
      ctx.lineTo(x + 11, y + s * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = def.veinBright;
      ctx.beginPath();
      ctx.moveTo(x + s * 0.5, y + 12);
      ctx.lineTo(x + s * 0.68, y + s * 0.45);
      ctx.lineTo(x + s * 0.5, y + s * 0.54);
      ctx.closePath();
      ctx.fill();
    } else if (cell.type === 'magma') {
      ctx.strokeStyle = def.vein;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x + 6, y + 12);
      ctx.lineTo(x + 22, y + 22);
      ctx.lineTo(x + 42, y + 15);
      ctx.moveTo(x + 22, y + 22);
      ctx.lineTo(x + 31, y + 41);
      ctx.stroke();

      ctx.strokeStyle = def.veinBright;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 16);
      ctx.lineTo(x + 22, y + 22);
      ctx.lineTo(x + 28, y + 34);
      ctx.stroke();
    }

    // Progressive fracture cracks when damaged
    const hpRatio = cell.hp / cell.maxHp;
    if (hpRatio < 0.85) {
      ctx.strokeStyle = 'rgba(10, 11, 14, 0.82)';
      ctx.lineWidth = hpRatio < 0.4 ? 2 : 1.3;
      ctx.beginPath();
      ctx.moveTo(x + s * 0.5, y + 4);
      ctx.lineTo(x + s * 0.44, y + s * 0.45);
      ctx.lineTo(x + s * 0.62, y + s * 0.65);
      if (hpRatio < 0.5) {
        ctx.moveTo(x + s * 0.44, y + s * 0.45);
        ctx.lineTo(x + 8, y + s * 0.72);
        ctx.moveTo(x + s * 0.62, y + s * 0.65);
        ctx.lineTo(x + s - 7, y + s * 0.86);
      }
      ctx.stroke();
    }

    // Brief warm impact flash
    if (cell.flash > 0.02) {
      ctx.fillStyle = `rgba(255, 240, 220, ${(cell.flash * (userReduceShake ? 0.2 : 0.42)).toFixed(3)})`;
      ctx.fillRect(x, y, s, s);
    }

    // Crisp hairline border
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
  }

  function drawPickaxe(stats) {
    const p = game.pick;
    const isHot = game.overdriveTimer > 0 || game.slamActiveTimer > 0;

    // Velocity trail ribbon
    if (p.trail.length > 2 && game.state === 'playing') {
      for (let i = 1; i < p.trail.length; i++) {
        const alpha = (1 - i / p.trail.length) * (isHot ? 0.38 : 0.16);
        const rad = p.r * (1 - i / p.trail.length) * 0.85;
        ctx.fillStyle = isHot
          ? `rgba(224, 139, 62, ${alpha.toFixed(3)})`
          : `rgba(237, 234, 226, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.trail[i].x, p.trail[i].y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.scale(p.scaleX, p.scaleY);

    // Handle (hardwood ash)
    ctx.fillStyle = '#8b6343';
    ctx.strokeStyle = '#1b140f';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-3.2, -14, 6.4, 30, 3);
    ctx.fill();
    ctx.stroke();

    // Grip wrap
    ctx.fillStyle = '#2d2f36';
    ctx.fillRect(-3.2, 5, 6.4, 9);

    // Forged Pickaxe Head
    ctx.fillStyle = isHot ? '#f59c42' : '#d5d8df';
    ctx.strokeStyle = '#0e1014';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-21, -5);
    ctx.quadraticCurveTo(0, -17, 21, -5);
    ctx.lineTo(17, 1);
    ctx.quadraticCurveTo(0, -8, -17, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sharpened character-accented edge
    ctx.strokeStyle = isHot ? '#fff0d6' : stats.accent;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-19, -5);
    ctx.quadraticCurveTo(0, -15, 19, -5);
    ctx.stroke();

    // Central collar bolt
    ctx.fillStyle = '#3a3e47';
    ctx.beginPath();
    ctx.roundRect(-5, -12, 10, 8, 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function render() {
    const biome = getBiome();
    const stats = computePickaxeStats();

    // 1. Background gradient
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, biome.bgTop);
    bg.addColorStop(1, biome.bgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Ambient floating dust in shaft
    ctx.fillStyle = biome.ambientDust;
    for (const d of game.dust) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Camera transform (trauma^2 summed sines + punch zoom)
    const shake = game.trauma * game.trauma;
    const offX = shake * 11 * Math.sin(game.shakeClock * 1.7);
    const offY = shake * 8 * Math.sin(game.shakeClock * 2.3);
    const roll = shake * 0.032 * Math.sin(game.shakeClock * 1.1);

    ctx.save();
    ctx.translate(W / 2 + offX, H / 2 + offY);
    ctx.scale(game.camZoom, game.camZoom);
    ctx.rotate(roll);
    ctx.translate(-W / 2, -H / 2 - game.camY);

    // Subtle background vertical guide rails inside shaft
    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx.lineWidth = 1;
    for (let c = 1; c < COLS; c++) {
      const gx = WALL_W + c * CELL;
      ctx.beginPath();
      ctx.moveTo(gx, game.camY - 20);
      ctx.lineTo(gx, game.camY + H + 20);
      ctx.stroke();
    }

    // Shaft entry beams near top
    if (game.camY < 260) {
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(WALL_W, START_STRATA_Y - 12, W - WALL_W * 2, 10);
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(237,234,226,0.35)';
      ctx.textAlign = 'center';
      ctx.fillText('ГОРИЗОНТ 00 М · НАЧАЛО ПОРОДЫ', W / 2, START_STRATA_Y - 20);
    }

    // 3. Visible destructible blocks
    const firstRow = Math.max(0, Math.floor((game.camY - START_STRATA_Y) / CELL) - 1);
    const lastRow = Math.ceil((game.camY + H - START_STRATA_Y) / CELL) + 1;

    for (let r = firstRow; r <= lastRow; r++) {
      const row = game.rows.get(r);
      if (!row) continue;
      const ry = START_STRATA_Y + r * CELL;
      for (let c = 0; c < COLS; c++) {
        if (row[c]) {
          drawBlock(WALL_W + c * CELL, ry, row[c]);
        }
      }
    }

    // 4. Shaft walls + depth ruler markers every 10m
    ctx.fillStyle = biome.wallFill;
    ctx.fillRect(0, game.camY - 40, WALL_W, H + 80);
    ctx.fillRect(W - WALL_W, game.camY - 40, WALL_W, H + 80);

    ctx.fillStyle = biome.wallEdge;
    ctx.fillRect(WALL_W - 2, game.camY - 40, 2, H + 80);
    ctx.fillRect(W - WALL_W, game.camY - 40, 2, H + 80);

    const meterPx = CELL * 0.65;
    const firstMark = Math.max(10, Math.floor((game.camY - START_STRATA_Y) / (meterPx * 10)) * 10);
    const lastMark = Math.ceil((game.camY + H - START_STRATA_Y) / (meterPx * 10)) * 10;
    ctx.font = '500 9px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(237, 234, 226, 0.34)';
    ctx.textAlign = 'left';
    for (let m = firstMark; m <= lastMark; m += 10) {
      const my = START_STRATA_Y + m * meterPx;
      ctx.fillStyle = 'rgba(224, 139, 62, 0.45)';
      ctx.fillRect(WALL_W, my, 6, 1.5);
      ctx.fillStyle = 'rgba(237, 234, 226, 0.38)';
      ctx.fillText(`${m}m`, WALL_W + 9, my + 3);
    }

    // 5. Shockwave rings
    for (const rg of game.rings) {
      const t = 1 - rg.life / rg.maxLife;
      const r = rg.r + (rg.maxR - rg.r) * (1 - Math.pow(1 - t, 3));
      ctx.strokeStyle = rg.color;
      ctx.globalAlpha = Math.max(0, 1 - t) * 0.72;
      ctx.lineWidth = 2.4 * (1 - t) + 0.6;
      ctx.beginPath();
      ctx.arc(rg.x, rg.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // 6. Pickaxe
    drawPickaxe(stats);

    // 7. Rock/ore shard particles
    for (const pt of game.particles) {
      const a = Math.min(1, pt.life / 0.25);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.fillStyle = pt.color;
      ctx.fillRect(-pt.size * 0.5, -pt.size * 0.4, pt.size, pt.size * 0.8);
      ctx.restore();
    }

    // 8. Floating damage & ore number pops
    ctx.textAlign = 'center';
    for (const pp of game.popups) {
      const progress = 1 - pp.life / pp.maxLife;
      const popScale = progress < 0.18 ? 0.7 + (progress / 0.18) * 0.45 : 1.0;
      const alpha = progress > 0.65 ? 1 - (progress - 0.65) / 0.35 : 1;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.translate(pp.x, pp.y);
      ctx.scale(popScale, popScale);
      ctx.font = pp.big
        ? '700 14px "JetBrains Mono", monospace'
        : '600 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillText(pp.text, 1, 1.5);
      ctx.fillStyle = pp.color;
      ctx.fillText(pp.text, 0, 0);
      ctx.restore();
    }

    ctx.restore();

    // 9. Controlled screen tint flash
    if (game.flashAlpha > 0.005) {
      ctx.fillStyle = game.flashColor;
      ctx.globalAlpha = game.flashAlpha;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }

    // Live telemetry metric readout
    if (dom.telemetryMetrics) {
      dom.telemetryMetrics.textContent = `Trauma ${game.trauma.toFixed(2)} · TS ${game.timeScale.toFixed(2)}`;
    }
  }

  /* =========================================================
     6. DOM BINDINGS & STUDIO UI RENDERING
     ========================================================= */
  const dom = {
    biomeList: document.getElementById('biomeList'),
    biomeMetaLabel: document.getElementById('biomeMetaLabel'),
    characterList: document.getElementById('characterList'),
    charMetaLabel: document.getElementById('charMetaLabel'),
    upgradeList: document.getElementById('upgradeList'),
    walletOre: document.getElementById('walletOre'),
    walletShards: document.getElementById('walletShards'),
    walletRuns: document.getElementById('walletRuns'),
    telemetryFeed: document.getElementById('telemetryFeed'),
    telemetryMetrics: document.getElementById('telemetryMetrics'),

    hudDepth: document.getElementById('hudDepth'),
    hudRunOre: document.getElementById('hudRunOre'),
    hudBestDepth: document.getElementById('hudBestDepth'),
    hudDurabilityVal: document.getElementById('hudDurabilityVal'),
    hudDurabilityBar: document.getElementById('hudDurabilityBar'),
    hudTurboVal: document.getElementById('hudTurboVal'),
    hudTurboBar: document.getElementById('hudTurboBar'),
    hudCombo: document.getElementById('hudCombo'),

    btnLeft: document.getElementById('btnLeft'),
    btnRight: document.getElementById('btnRight'),
    btnSlam: document.getElementById('btnSlam'),
    btnSlamLabel: document.getElementById('btnSlamLabel'),

    overlayStart: document.getElementById('overlayStart'),
    startBiomeTitle: document.getElementById('startBiomeTitle'),
    startStatDmg: document.getElementById('startStatDmg'),
    startStatCrit: document.getElementById('startStatCrit'),
    btnStartRun: document.getElementById('btnStartRun'),

    overlaySummary: document.getElementById('overlaySummary'),
    summaryReason: document.getElementById('summaryReason'),
    sumDepth: document.getElementById('sumDepth'),
    sumOre: document.getElementById('sumOre'),
    sumBlocks: document.getElementById('sumBlocks'),
    sumCombo: document.getElementById('sumCombo'),
    btnRetryRun: document.getElementById('btnRetryRun'),
    btnOpenGddFromSummary: document.getElementById('btnOpenGddFromSummary'),

    btnExtractEarly: document.getElementById('btnExtractEarly'),
    btnResetSave: document.getElementById('btnResetSave'),
    btnSound: document.getElementById('btnSound'),
    btnReduceMotion: document.getElementById('btnReduceMotion'),
    screenWrap: document.getElementById('screenWrap'),

    // GDD Calculator
    calcDepth: document.getElementById('calcDepth'),
    calcSharp: document.getElementById('calcSharp'),
    calcCrit: document.getElementById('calcCrit'),
    calcDepthOut: document.getElementById('calcDepthOut'),
    calcSharpOut: document.getElementById('calcSharpOut'),
    calcCritOut: document.getElementById('calcCritOut'),
    outAvgDmg: document.getElementById('outAvgDmg'),
    outHitsLime: document.getElementById('outHitsLime'),
    outHitsMagma: document.getElementById('outHitsMagma'),
    outNextCost: document.getElementById('outNextCost')
  };

  function updateHud() {
    dom.hudDepth.textContent = `${game.depth} м`;
    dom.hudRunOre.textContent = `+${game.runOre}`;
    dom.hudBestDepth.textContent = `${Math.max(profile.bestDepth, game.depth)} м`;

    const durPct = Math.max(0, Math.min(100, Math.round((game.durability / game.maxDurability) * 100)));
    dom.hudDurabilityVal.textContent = `${durPct}%`;
    dom.hudDurabilityBar.style.width = `${durPct}%`;
    dom.hudDurabilityBar.classList.toggle('is-low', durPct <= 28);

    const turboPct = game.overdriveTimer > 0
      ? Math.round((game.overdriveTimer / 4.6) * 100)
      : Math.round(game.turbo);
    dom.hudTurboVal.textContent = game.overdriveTimer > 0 ? 'MAX' : `${turboPct}%`;
    dom.hudTurboBar.style.width = `${turboPct}%`;

    const mult = comboMultiplier();
    const showCombo = game.combo >= 2 || game.overdriveTimer > 0;
    dom.hudCombo.classList.toggle('is-visible', showCombo);
    dom.hudCombo.classList.toggle('is-overdrive', game.overdriveTimer > 0);
    dom.hudCombo.textContent = game.overdriveTimer > 0
      ? `OVERDRIVE · x${mult.toFixed(1)}`
      : `COMBO x${mult.toFixed(1)} (${game.combo})`;

    if (game.overdriveTimer > 0) {
      dom.btnSlamLabel.textContent = 'OVERDRIVE АКТИВЕН';
      dom.btnSlam.disabled = true;
    } else if (game.turbo >= 100) {
      dom.btnSlamLabel.textContent = 'ЗАПУСТИТЬ OVERDRIVE';
      dom.btnSlam.disabled = false;
    } else if (game.slamCooldown > 0) {
      dom.btnSlamLabel.textContent = `ПЕРЕЗАРЯДКА ${game.slamCooldown.toFixed(1)}с`;
      dom.btnSlam.disabled = true;
    } else {
      dom.btnSlamLabel.textContent = 'ТУРБО-УДАР';
      dom.btnSlam.disabled = false;
    }
  }

  function updateStartCard() {
    const biome = getBiome();
    const stats = computePickaxeStats();
    dom.startBiomeTitle.textContent = biome.name;
    dom.startStatDmg.textContent = String(Math.round(stats.baseDamage));
    dom.startStatCrit.textContent = `${Math.round(stats.critChance * 100)}%`;
  }

  function renderBiomes() {
    const active = getBiome();
    dom.biomeMetaLabel.textContent = active.badge;
    dom.biomeList.innerHTML = '';

    for (const b of BIOMES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `option-btn${b.id === profile.biomeId ? ' is-selected' : ''}`;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(b.id === profile.biomeId));
      btn.innerHTML = `
        <span class="option-swatch" style="background:${b.swatch}"></span>
        <span>
          <span class="option-title">${b.name}</span>
          <span class="option-desc">${b.subtitle}</span>
        </span>
        <span class="option-badge">${b.badge}</span>
      `;
      btn.addEventListener('click', () => {
        profile.biomeId = b.id;
        persistSave();
        renderBiomes();
        updateStartCard();
        if (game.state !== 'playing') {
          resetRunWorld();
        } else {
          pushTelemetry('biome_queued', `${b.name} (в след. спуске)`);
        }
      });
      dom.biomeList.appendChild(btn);
    }
  }

  function renderCharacters() {
    const active = getCharacter();
    dom.charMetaLabel.textContent = active.badge;
    dom.characterList.innerHTML = '';

    for (const ch of CHARACTERS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `option-btn${ch.id === profile.charId ? ' is-selected' : ''}`;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(ch.id === profile.charId));
      btn.innerHTML = `
        <span class="option-swatch" style="background:rgba(255,255,255,0.03);color:${ch.accent}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3 4 9l8 12 8-12-8-6Z"/>
          </svg>
        </span>
        <span>
          <span class="option-title">${ch.name}</span>
          <span class="option-desc">${ch.role}</span>
        </span>
        <span class="option-badge">${ch.badge}</span>
      `;
      btn.addEventListener('click', () => {
        profile.charId = ch.id;
        persistSave();
        renderCharacters();
        updateStartCard();
        if (game.state === 'playing') {
          const stats = computePickaxeStats();
          game.maxDurability = stats.maxDurability;
          game.durability = Math.min(game.durability, game.maxDurability);
          pushTelemetry('char_switch', `${ch.name} активен`, 'ok');
        } else {
          resetRunWorld();
        }
      });
      dom.characterList.appendChild(btn);
    }
  }

  function renderWalletAndUpgrades() {
    dom.walletOre.textContent = String(profile.ore);
    dom.walletShards.textContent = String(profile.shards);
    dom.walletRuns.textContent = String(profile.runs);
    dom.upgradeList.innerHTML = '';

    for (const up of UPGRADES) {
      const lvl = profile.upgrades[up.id] || 1;
      const isMax = lvl >= up.maxLevel;
      const cost = upgradeCost(up, lvl);
      const canBuy = !isMax && profile.ore >= cost;

      let pips = '';
      for (let i = 1; i <= up.maxLevel; i++) {
        pips += `<span class="pip${i <= lvl ? ' is-filled' : ''}"></span>`;
      }

      const card = document.createElement('div');
      card.className = 'upgrade-card';
      card.innerHTML = `
        <div class="upgrade-top">
          <div class="upgrade-name-wrap">
            <span class="upgrade-icon" aria-hidden="true">${up.icon}</span>
            <span class="upgrade-name">${up.name}</span>
          </div>
          <span class="upgrade-lvl tabular">Ур. ${lvl}/${up.maxLevel}</span>
        </div>
        <p class="upgrade-desc">${up.desc}</p>
        <div class="upgrade-bottom">
          <div class="pip-bar" aria-hidden="true">${pips}</div>
          <button type="button" class="buy-btn tabular" ${canBuy ? '' : 'disabled'}>
            ${isMax ? 'МАКС.' : `${cost} руды`}
          </button>
        </div>
      `;

      const buyBtn = card.querySelector('.buy-btn');
      buyBtn.addEventListener('click', () => {
        if (profile.ore < cost || lvl >= up.maxLevel) return;
        sfx.unlock();
        profile.ore -= cost;
        profile.upgrades[up.id] = lvl + 1;
        persistSave();
        sfx.playUpgrade();
        renderWalletAndUpgrades();
        updateStartCard();
        pushTelemetry('upgrade_buy', `${up.name} → Ур. ${lvl + 1}`, 'ok');
      });

      dom.upgradeList.appendChild(card);
    }
  }

  function renderTelemetry() {
    dom.telemetryFeed.innerHTML = '';
    if (game.telemetry.length === 0) {
      dom.telemetryFeed.innerHTML = '<div class="telemetry-line"><span>Ожидание спуска</span><span>Готово</span></div>';
      return;
    }
    for (const item of game.telemetry) {
      const row = document.createElement('div');
      row.className = `telemetry-line${item.tone === 'crit' ? ' is-crit' : item.tone === 'ok' ? ' is-ok' : ''}`;
      row.innerHTML = `<span>${item.label}</span><span>${item.detail}</span>`;
      dom.telemetryFeed.appendChild(row);
    }
  }

  /* =========================================================
     7. VIEW SWITCHING & GDD INTERACTIVE CALCULATOR
     ========================================================= */
  function switchView(viewId, gddTabId = null) {
    document.querySelectorAll('.view-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `view-${viewId}`);
    });
    document.querySelectorAll('[data-view-btn]').forEach((btn) => {
      const targetView = btn.getAttribute('data-view-btn');
      const jump = btn.getAttribute('data-gdd-jump');
      const isActive = gddTabId
        ? targetView === viewId && jump === gddTabId
        : targetView === viewId && !jump;
      btn.classList.toggle('is-active', isActive);
    });
    if (viewId === 'gdd' && gddTabId) {
      switchGddTab(gddTabId);
    }
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function switchGddTab(tabId) {
    document.querySelectorAll('[data-gdd-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-gdd-tab') === tabId);
    });
    document.querySelectorAll('[data-gdd-panel]').forEach((sec) => {
      sec.classList.toggle('is-active', sec.getAttribute('data-gdd-panel') === tabId);
    });
  }

  function updateBalanceCalculator() {
    const d = Number(dom.calcDepth.value);
    const lSharp = Number(dom.calcSharp.value);
    const lCrit = Number(dom.calcCrit.value);

    dom.calcDepthOut.textContent = `${d} м`;
    dom.calcSharpOut.textContent = `Ур. ${lSharp}`;
    dom.calcCritOut.textContent = `Ур. ${lCrit}`;

    const baseDmg = 18 + 9 * (lSharp - 1);
    const critChance = Math.min(0.72, 0.10 + 0.045 * (lCrit - 1));
    const critMult = 2.2 + 0.15 * (lCrit - 1);
    const expectedDmg = baseDmg * (1 - critChance + critChance * critMult);

    const limeHp = Math.round(BLOCKS.limestone.baseHp * Math.pow(1 + 0.016 * d, 1.12));
    const magmaHp = Math.round(BLOCKS.magma.baseHp * Math.pow(1 + 0.016 * d, 1.12));
    const hitsLime = Math.max(1, Math.ceil(limeHp / expectedDmg));
    const hitsMagma = Math.max(1, Math.ceil(magmaHp / expectedDmg));
    const nextSharpCost = Math.round(40 * Math.pow(1.52, lSharp - 1));

    dom.outAvgDmg.textContent = String(Math.round(expectedDmg));
    dom.outHitsLime.textContent = `${hitsLime} уд.`;
    dom.outHitsMagma.textContent = `${hitsMagma} уд.`;
    dom.outNextCost.textContent = `${nextSharpCost} руды`;
  }

  /* =========================================================
     8. INPUT BINDINGS (KEYBOARD, POINTER, TOUCH)
     ========================================================= */
  function bindControls() {
    // Top view buttons
    document.querySelectorAll('[data-view-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchView(btn.getAttribute('data-view-btn'), btn.getAttribute('data-gdd-jump'));
      });
    });

    document.querySelectorAll('[data-view-link]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(link.getAttribute('data-view-link'));
      });
    });

    document.querySelectorAll('[data-gdd-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        switchGddTab(tab.getAttribute('data-gdd-tab'));
      });
    });

    // Accessibility & sound toggles
    dom.btnSound.addEventListener('click', () => {
      sfx.enabled = !sfx.enabled;
      dom.btnSound.classList.toggle('is-on', sfx.enabled);
      dom.btnSound.setAttribute('aria-pressed', String(sfx.enabled));
      if (sfx.enabled) sfx.unlock();
    });

    dom.btnReduceMotion.classList.toggle('is-on', userReduceShake);
    dom.btnReduceMotion.setAttribute('aria-pressed', String(userReduceShake));
    dom.btnReduceMotion.addEventListener('click', () => {
      userReduceShake = !userReduceShake;
      dom.btnReduceMotion.classList.toggle('is-on', userReduceShake);
      dom.btnReduceMotion.setAttribute('aria-pressed', String(userReduceShake));
      pushTelemetry('accessibility', userReduceShake ? 'Снижение тряски ВКЛ' : 'Полный Game Feel');
    });

    // Start / Retry / Extract / Reset
    dom.btnStartRun.addEventListener('click', startRun);
    dom.btnRetryRun.addEventListener('click', startRun);
    dom.btnOpenGddFromSummary.addEventListener('click', () => {
      switchView('gdd', 'economy');
    });

    dom.btnExtractEarly.addEventListener('click', () => {
      if (game.state === 'playing') {
        finishRun('Досрочное извлечение руды');
      }
    });

    dom.btnResetSave.addEventListener('click', () => {
      profile = defaultSave();
      persistSave();
      renderBiomes();
      renderCharacters();
      renderWalletAndUpgrades();
      updateStartCard();
      game.state = 'ready';
      resetRunWorld();
      dom.overlaySummary.classList.add('is-hidden');
      dom.overlayStart.classList.remove('is-hidden');
      pushTelemetry('save_reset', 'Профиль сброшен к старту');
    });

    // On-screen Left / Right / Slam buttons
    const bindHold = (el, key) => {
      const down = (e) => {
        e.preventDefault();
        sfx.unlock();
        game.input[key] = true;
        el.classList.add('is-pressed');
      };
      const up = () => {
        game.input[key] = false;
        el.classList.remove('is-pressed');
      };
      el.addEventListener('pointerdown', down);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    };

    bindHold(dom.btnLeft, 'left');
    bindHold(dom.btnRight, 'right');

    dom.btnSlam.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      triggerSlamOrOverdrive();
    });

    // Direct canvas drag/tap steering
    const updatePointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * W;
      game.input.pointerX = Math.max(WALL_W + 16, Math.min(W - WALL_W - 16, nx));
    };

    canvas.addEventListener('pointerdown', (e) => {
      if (game.state !== 'playing') return;
      sfx.unlock();
      game.input.pointerActive = true;
      updatePointer(e);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!game.input.pointerActive) return;
      updatePointer(e);
    });

    window.addEventListener('pointerup', () => {
      game.input.pointerActive = false;
    });

    // Keyboard controls
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        game.input.left = true;
        dom.btnLeft.classList.add('is-pressed');
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        game.input.right = true;
        dom.btnRight.classList.add('is-pressed');
      } else if (e.code === 'Space' || e.code === 'ArrowDown' || e.code === 'KeyS') {
        if (game.state === 'playing') {
          e.preventDefault();
          triggerSlamOrOverdrive();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        game.input.left = false;
        dom.btnLeft.classList.remove('is-pressed');
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        game.input.right = false;
        dom.btnRight.classList.remove('is-pressed');
      }
    });

    // GDD Calculator sliders
    [dom.calcDepth, dom.calcSharp, dom.calcCrit].forEach((input) => {
      input.addEventListener('input', updateBalanceCalculator);
    });
  }

  /* =========================================================
     9. BOOT & MAIN LOOP
     ========================================================= */
  let lastTs = performance.now();

  function frame(ts) {
    const dt = (ts - lastTs) / 1000;
    lastTs = ts;
    stepSimulation(dt);
    render();
    requestAnimationFrame(frame);
  }

  setupHiDpiCanvas();
  initAmbientDust();
  renderBiomes();
  renderCharacters();
  renderWalletAndUpgrades();
  updateStartCard();
  resetRunWorld();
  renderTelemetry();
  updateBalanceCalculator();
  bindControls();

  window.addEventListener('resize', setupHiDpiCanvas);
  requestAnimationFrame(frame);
})();
