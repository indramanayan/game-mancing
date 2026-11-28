/**
 * Database of Fish & Procedural Fish Sprite Drawing
 * Featuring 25 unique Indonesian & deep-water species across 5 habitats!
 */

const FISH_DATABASE = [
  // --- 1. DANAU ASRI (AIR TAWAR) ---
  {
    id: 'wader',
    name: 'Ikan Wader Pari',
    habitat: 'danau',
    rarity: 'Biasa',
    stars: 1,
    minWeight: 0.05,
    maxWeight: 0.35,
    minLength: 8,
    maxLength: 16,
    basePrice: 15,
    difficulty: 1.0,
    color: '#84cc16',
    accentColor: '#4d7c0f',
    finColor: '#a3e635',
    pattern: 'stripe',
    desc: 'Ikan kecil lincah penghuni danau berair jernih, sering berenang bergerombol di pinggiran danau.'
  },
  {
    id: 'nila',
    name: 'Ikan Nila Hitam',
    habitat: 'danau',
    rarity: 'Biasa',
    stars: 1,
    minWeight: 0.4,
    maxWeight: 1.8,
    minLength: 18,
    maxLength: 35,
    basePrice: 28,
    difficulty: 1.2,
    color: '#475569',
    accentColor: '#1e293b',
    finColor: '#ef4444',
    pattern: 'stripes_vertical',
    desc: 'Ikan favorit pemancing kolam dan danau dengan garis vertikal khas dan sirip kemerahan.'
  },
  {
    id: 'mujair',
    name: 'Ikan Mujair Kali',
    habitat: 'danau',
    rarity: 'Biasa',
    stars: 1,
    minWeight: 0.3,
    maxWeight: 1.5,
    minLength: 16,
    maxLength: 32,
    basePrice: 24,
    difficulty: 1.1,
    color: '#64748b',
    accentColor: '#334155',
    finColor: '#cbd5e1',
    pattern: 'spotted',
    desc: 'Ikan air tawar yang tangguh, tarikannya cukup kuat saat memakan umpan lumut atau cacing.'
  },
  {
    id: 'lele',
    name: 'Ikan Lele Dumbo',
    habitat: 'danau',
    rarity: 'Tidak Biasa',
    stars: 2,
    minWeight: 1.2,
    maxWeight: 4.8,
    minLength: 30,
    maxLength: 65,
    basePrice: 55,
    difficulty: 1.6,
    color: '#334155',
    accentColor: '#0f172a',
    finColor: '#1e293b',
    pattern: 'catfish',
    desc: 'Ikan berkumis predator dasar air dengan daya tahan tinggi dan tarikan bertenaga.'
  },
  {
    id: 'gurame',
    name: 'Ikan Gurame Emas',
    habitat: 'danau',
    rarity: 'Tidak Biasa',
    stars: 2,
    minWeight: 1.5,
    maxWeight: 5.5,
    minLength: 28,
    maxLength: 52,
    basePrice: 85,
    difficulty: 1.8,
    color: '#f59e0b',
    accentColor: '#d97706',
    finColor: '#fbbf24',
    pattern: 'gold_sheen',
    desc: 'Ikan berpostur pipih lebar dengan sisik keemasan yang berkilau di bawah sinar matahari.'
  },
  {
    id: 'arwana',
    name: 'Ikan Arwana Super Red',
    habitat: 'danau',
    rarity: 'Legendaris',
    stars: 5,
    minWeight: 3.5,
    maxWeight: 9.8,
    minLength: 55,
    maxLength: 95,
    basePrice: 750,
    difficulty: 3.5,
    color: '#dc2626',
    accentColor: '#991b1b',
    finColor: '#f87171',
    pattern: 'dragon_scales',
    desc: 'Raja air tawar dengan sisik merah membara bak naga legenda, lambang keberuntungan dan sangat bernilai!'
  },

  // --- 2. MUARA RIMBA (SUNGAI & PAYAU) ---
  {
    id: 'patin',
    name: 'Ikan Patin Liar',
    habitat: 'sungai',
    rarity: 'Tidak Biasa',
    stars: 2,
    minWeight: 2.0,
    maxWeight: 8.5,
    minLength: 35,
    maxLength: 80,
    basePrice: 110,
    difficulty: 2.1,
    color: '#0284c7',
    accentColor: '#0369a1',
    finColor: '#38bdf8',
    pattern: 'smooth_silver',
    desc: 'Perenang cepat berbadan licin tanpa sisik, memiliki tenaga sentakan luar biasa di arus deras.'
  },
  {
    id: 'gabus',
    name: 'Ikan Gabus Channa',
    habitat: 'sungai',
    rarity: 'Langka',
    stars: 3,
    minWeight: 1.5,
    maxWeight: 6.0,
    minLength: 35,
    maxLength: 75,
    basePrice: 160,
    difficulty: 2.4,
    color: '#065f46',
    accentColor: '#064e3b',
    finColor: '#10b981',
    pattern: 'snakehead',
    desc: 'Predator sungai ganas berwajah mirip ular dengan motif loreng eksotis yang mematikan.'
  },
  {
    id: 'udang_galah',
    name: 'Udang Galah Raksasa',
    habitat: 'sungai',
    rarity: 'Langka',
    stars: 3,
    minWeight: 0.4,
    maxWeight: 1.2,
    minLength: 22,
    maxLength: 40,
    basePrice: 130,
    difficulty: 1.9,
    color: '#0284c7',
    accentColor: '#075985',
    finColor: '#38bdf8',
    pattern: 'crustacean',
    desc: 'Udang air tawar berkaki panjang biru dengan capit gagah, sangat lezat dan bernilai mahal.'
  },
  {
    id: 'lele_monster',
    name: 'Monster Lele Lembah',
    habitat: 'sungai',
    rarity: 'Epik',
    stars: 4,
    minWeight: 8.0,
    maxWeight: 26.0,
    minLength: 80,
    maxLength: 160,
    basePrice: 420,
    difficulty: 3.2,
    color: '#1e1b4b',
    accentColor: '#0f172a',
    finColor: '#4338ca',
    pattern: 'catfish_giant',
    desc: 'Penunggu palung sungai yang hidup puluhan tahun hingga berukuran raksasa menggetarkan joran!'
  },

  // --- 3. RAWA PURBA KALIMANTAN (NEW LOCATION 1) ---
  {
    id: 'belida',
    name: 'Ikan Belida Raksasa',
    habitat: 'rawa',
    rarity: 'Langka',
    stars: 3,
    minWeight: 2.5,
    maxWeight: 7.5,
    minLength: 45,
    maxLength: 90,
    basePrice: 220,
    difficulty: 2.6,
    color: '#94a3b8',
    accentColor: '#334155',
    finColor: '#cbd5e1',
    pattern: 'featherback',
    desc: 'Ikan pisau langka khas sungai Sumatra & Kalimantan dengan deretan totol hitam indah di ekornya.'
  },
  {
    id: 'channa_barca',
    name: 'Channa Barca Sultan',
    habitat: 'rawa',
    rarity: 'Epik',
    stars: 4,
    minWeight: 2.0,
    maxWeight: 6.8,
    minLength: 40,
    maxLength: 85,
    basePrice: 620,
    difficulty: 3.4,
    color: '#0d9488',
    accentColor: '#0f766e',
    finColor: '#2dd4bf',
    pattern: 'channa_barca',
    desc: 'Ikan hias termahal dan termegah dengan sirip layar biru toska bertabur bintik permata hitam eksotis.'
  },
  {
    id: 'tapah',
    name: 'Ikan Tapah Monster Rawa',
    habitat: 'rawa',
    rarity: 'Epik',
    stars: 4,
    minWeight: 15.0,
    maxWeight: 55.0,
    minLength: 90,
    maxLength: 190,
    basePrice: 720,
    difficulty: 3.8,
    color: '#581c87',
    accentColor: '#3b0764',
    finColor: '#7e22ce',
    pattern: 'tapah_giant',
    desc: 'Predator purba rawa gambut dengan mulut lebar mengerikan dan tenaga sentakan penarik perahu!'
  },
  {
    id: 'arapaima',
    name: 'Arapaima Rawa Emas',
    habitat: 'rawa',
    rarity: 'Legendaris',
    stars: 5,
    minWeight: 35.0,
    maxWeight: 120.0,
    minLength: 140,
    maxLength: 260,
    basePrice: 1250,
    difficulty: 4.4,
    color: '#155e75',
    accentColor: '#e11d48',
    finColor: '#f43f5e',
    pattern: 'arapaima',
    desc: 'Raksasa purba dengan sisik baja bertatahkan gradasi merah api membara di bagian ekornya.'
  },

  // --- 4. LAUT RAJA BAHARI (AIR LAUT) ---
  {
    id: 'kembung',
    name: 'Ikan Kembung Layang',
    habitat: 'laut',
    rarity: 'Biasa',
    stars: 1,
    minWeight: 0.25,
    maxWeight: 0.9,
    minLength: 16,
    maxLength: 30,
    basePrice: 32,
    difficulty: 1.3,
    color: '#0ea5e9',
    accentColor: '#eab308',
    finColor: '#38bdf8',
    pattern: 'mackerel',
    desc: 'Ikan laut perenang cepat dengan garis kuning cerah di sepanjang sisi tubuhnya.'
  },
  {
    id: 'kakap_merah',
    name: 'Kakap Merah Karang',
    habitat: 'laut',
    rarity: 'Tidak Biasa',
    stars: 2,
    minWeight: 2.0,
    maxWeight: 9.5,
    minLength: 32,
    maxLength: 75,
    basePrice: 180,
    difficulty: 2.3,
    color: '#e11d48',
    accentColor: '#9f1239',
    finColor: '#fb7185',
    pattern: 'snapper',
    desc: 'Penghuni terumbu karang berwarna merah menyala dengan gigi taring tajam dan tarikan kokoh.'
  },
  {
    id: 'kerapu',
    name: 'Ikan Kerapu Macan',
    habitat: 'laut',
    rarity: 'Langka',
    stars: 3,
    minWeight: 3.5,
    maxWeight: 14.0,
    minLength: 40,
    maxLength: 90,
    basePrice: 280,
    difficulty: 2.7,
    color: '#78350f',
    accentColor: '#451a03',
    finColor: '#b45309',
    pattern: 'tiger_spots',
    desc: 'Penguasa gua karang dengan corak loreng macan tutul dan tenaga luar biasa saat ditarik.'
  },
  {
    id: 'pari_emas',
    name: 'Ikan Pari Sayap Emas',
    habitat: 'laut',
    rarity: 'Langka',
    stars: 3,
    minWeight: 5.0,
    maxWeight: 22.0,
    minLength: 50,
    maxLength: 110,
    basePrice: 340,
    difficulty: 2.9,
    color: '#ca8a04',
    accentColor: '#854d0e',
    finColor: '#facc15',
    pattern: 'ray_wings',
    desc: 'Berenang anggun seperti burung mengepakkan sayap di dasar samudra berpasir.'
  },
  {
    id: 'tuna',
    name: 'Tuna Sirip Kuning',
    habitat: 'laut',
    rarity: 'Epik',
    stars: 4,
    minWeight: 12.0,
    maxWeight: 45.0,
    minLength: 80,
    maxLength: 150,
    basePrice: 580,
    difficulty: 3.6,
    color: '#1e3a8a',
    accentColor: '#facc15',
    finColor: '#eab308',
    pattern: 'torpedo_tuna',
    desc: 'Torpedo samudra penjelajah laut lepas, melesat puluhan km/jam menguras tenaga pemancing!'
  },
  {
    id: 'marlin',
    name: 'Marlin Biru Samudera',
    habitat: 'laut',
    rarity: 'Epik',
    stars: 4,
    minWeight: 20.0,
    maxWeight: 80.0,
    minLength: 120,
    maxLength: 230,
    basePrice: 850,
    difficulty: 4.1,
    color: '#1d4ed8',
    accentColor: '#0369a1',
    finColor: '#60a5fa',
    pattern: 'sailfish',
    desc: 'Raja kecepatan dengan pedang tajam dan sirip layar megah, sering melompat akrobatik di atas air.'
  },
  {
    id: 'hiu_purba',
    name: 'Hiu Naga Samudra Purba',
    habitat: 'laut',
    rarity: 'Legendaris',
    stars: 5,
    minWeight: 50.0,
    maxWeight: 180.0,
    minLength: 180,
    maxLength: 350,
    basePrice: 1650,
    difficulty: 4.9,
    color: '#0f172a',
    accentColor: '#06b6d4',
    finColor: '#22d3ee',
    pattern: 'mythic_glow',
    desc: 'Monster laut mistis dengan pola bioluminesensi biru neon. Hanya pemancing terbaik yang dapat menaklukkannya!'
  },

  // --- 5. PALUNG ABISAL BANDA (NEW LOCATION 2) ---
  {
    id: 'coelacanth',
    name: 'Coelacanth Fosil Hidup',
    habitat: 'palung',
    rarity: 'Langka',
    stars: 3,
    minWeight: 10.0,
    maxWeight: 35.0,
    minLength: 70,
    maxLength: 140,
    basePrice: 420,
    difficulty: 3.1,
    color: '#1e293b',
    accentColor: '#38bdf8',
    finColor: '#0284c7',
    pattern: 'coelacanth',
    desc: 'Fosil hidup laut dalam Indonesia timur yang telah hidup sejak zaman dinosaurus 400 juta tahun lalu!'
  },
  {
    id: 'anglerfish',
    name: 'Ikan Lentera Abisal',
    habitat: 'palung',
    rarity: 'Langka',
    stars: 3,
    minWeight: 1.5,
    maxWeight: 5.5,
    minLength: 25,
    maxLength: 50,
    basePrice: 380,
    difficulty: 3.0,
    color: '#312e81',
    accentColor: '#a855f7',
    finColor: '#c084fc',
    pattern: 'angler_light',
    desc: 'Ikan aneh berwajah seram dengan lentera bercahaya di dahinya untuk memikat mangsa di kegelapan abisal.'
  },
  {
    id: 'oarfish',
    name: 'Oarfish Raja Naga Laut',
    habitat: 'palung',
    rarity: 'Epik',
    stars: 4,
    minWeight: 18.0,
    maxWeight: 65.0,
    minLength: 150,
    maxLength: 380,
    basePrice: 980,
    difficulty: 4.2,
    color: '#e2e8f0',
    accentColor: '#ef4444',
    finColor: '#f87171',
    pattern: 'serpent_oar',
    desc: 'Ikan pita raksasa keperakan dengan jambul mahkota merah menyala, diyakini sebagai jelmaan naga laut pembawa pesan misteri.'
  },
  {
    id: 'kraken',
    name: 'Cumi Raksasa Kraken Abisal',
    habitat: 'palung',
    rarity: 'Legendaris',
    stars: 5,
    minWeight: 60.0,
    maxWeight: 220.0,
    minLength: 200,
    maxLength: 450,
    basePrice: 2200,
    difficulty: 5.0,
    color: '#4c0519',
    accentColor: '#fb7185',
    finColor: '#fda4af',
    pattern: 'tentacle_kraken',
    desc: 'Penguasa sejati palung laut terdalam dengan mata sebesar piring dan tentakel perkasa yang mampu meremukkan kapal!'
  }
];

/**
 * Procedural Vector Fish Renderer
 * Renders charming and distinct animated fish sprites directly onto canvas!
 */
function drawFishSprite(ctx, fish, x, y, size = 100, facingLeft = true, animTime = 0) {
  ctx.save();
  ctx.translate(x, y);

  if (!facingLeft) {
    ctx.scale(-1, 1);
  }

  const s = size / 100;
  ctx.scale(s, s);

  const tailWag = Math.sin(animTime * 6) * 0.18;
  const finWag = Math.cos(animTime * 5) * 0.15;

  // Render by pattern / shape
  if (fish.pattern === 'ray_wings') {
    drawRayFish(ctx, fish, animTime);
  } else if (fish.pattern === 'crustacean') {
    drawShrimp(ctx, fish, animTime);
  } else if (fish.pattern === 'sailfish') {
    drawMarlin(ctx, fish, tailWag, finWag);
  } else if (fish.pattern === 'catfish' || fish.pattern === 'catfish_giant' || fish.pattern === 'tapah_giant') {
    drawCatfish(ctx, fish, tailWag, finWag);
  } else if (fish.pattern === 'featherback') {
    drawFeatherback(ctx, fish, tailWag, finWag);
  } else if (fish.pattern === 'channa_barca' || fish.pattern === 'snakehead') {
    drawChanna(ctx, fish, tailWag, finWag);
  } else if (fish.pattern === 'arapaima') {
    drawArapaima(ctx, fish, tailWag, finWag);
  } else if (fish.pattern === 'coelacanth') {
    drawCoelacanth(ctx, fish, tailWag, finWag);
  } else if (fish.pattern === 'angler_light') {
    drawAnglerfish(ctx, fish, tailWag, animTime);
  } else if (fish.pattern === 'serpent_oar') {
    drawOarfish(ctx, fish, tailWag, animTime);
  } else if (fish.pattern === 'tentacle_kraken') {
    drawKraken(ctx, fish, animTime);
  } else {
    drawStandardFish(ctx, fish, tailWag, finWag);
  }

  ctx.restore();
}

/** Helper: Standard Fish (Nila, Wader, Arwana, Tuna, Gurame, etc) */
function drawStandardFish(ctx, fish, tailWag, finWag) {
  const isArwana = fish.pattern === 'dragon_scales';
  const isTuna = fish.pattern === 'torpedo_tuna';
  const isGurame = fish.pattern === 'gold_sheen';

  // 1. Tail Fin (Caudal)
  ctx.save();
  ctx.translate(35, 0);
  ctx.rotate(tailWag);
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  if (isTuna) {
    ctx.moveTo(0, 0);
    ctx.lineTo(25, -28);
    ctx.quadraticCurveTo(15, 0, 25, 28);
    ctx.closePath();
  } else {
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(15, -22, 28, -20);
    ctx.quadraticCurveTo(20, 0, 28, 20);
    ctx.quadraticCurveTo(15, 22, 0, 0);
  }
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // 2. Dorsal Fin (Top)
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  if (isArwana) {
    ctx.moveTo(10, -10);
    ctx.quadraticCurveTo(25, -20, 32, -6);
    ctx.lineTo(28, 0);
  } else {
    ctx.moveTo(-15, -16);
    ctx.quadraticCurveTo(10, -32, 25, -8);
    ctx.lineTo(15, 0);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.stroke();

  // 3. Ventral / Anal Fin (Bottom)
  ctx.beginPath();
  ctx.moveTo(5, 12);
  ctx.quadraticCurveTo(18, 24, 26, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 4. Main Body
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  let bodyH = isGurame ? 34 : (isArwana ? 16 : 22);
  let bodyL = isArwana ? 55 : 45;

  ctx.moveTo(-bodyL + 5, 0);
  ctx.bezierCurveTo(-bodyL + 15, -bodyH, 15, -bodyH, 36, 0);
  ctx.bezierCurveTo(15, bodyH, -bodyL + 15, bodyH, -bodyL + 5, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Belly highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.beginPath();
  ctx.moveTo(-bodyL + 15, 2);
  ctx.bezierCurveTo(-15, bodyH * 0.8, 15, bodyH * 0.8, 30, 2);
  ctx.quadraticCurveTo(0, 0, -bodyL + 15, 2);
  ctx.fill();

  // Patterns
  drawBodyPatterns(ctx, fish, bodyL, bodyH);

  // 5. Pectoral Fin (Front side fin)
  ctx.save();
  ctx.translate(-15, 4);
  ctx.rotate(finWag);
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(15, 10, 18, 20);
  ctx.quadraticCurveTo(5, 16, 0, 0);
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.stroke();
  ctx.restore();

  // 6. Gill Cover
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(-16, 0, 12, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.stroke();

  // 7. Eye
  drawFishEye(ctx, -bodyL + 14, -4, 5.5);

  // Arwana Whiskers (Barbel)
  if (isArwana) {
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-bodyL + 6, -2);
    ctx.quadraticCurveTo(-bodyL - 8, -6, -bodyL - 14, -2);
    ctx.stroke();
  }
}

/** Helper: Catfish / Lele / Tapah */
function drawCatfish(ctx, fish, tailWag, finWag) {
  const isTapah = fish.pattern === 'tapah_giant';

  // Tail
  ctx.save();
  ctx.translate(42, 0);
  ctx.rotate(tailWag);
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(18, -20, 28, 0);
  ctx.quadraticCurveTo(18, 20, 0, 0);
  ctx.fill();
  ctx.restore();

  // Long body
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.moveTo(-48, 0);
  ctx.bezierCurveTo(-38, -22, 22, -18, 44, 0);
  ctx.bezierCurveTo(22, 18, -38, 22, -48, 0);
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Belly
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.beginPath();
  ctx.moveTo(-38, 2);
  ctx.quadraticCurveTo(0, 16, 38, 2);
  ctx.quadraticCurveTo(0, 2, -38, 2);
  ctx.fill();

  // Long whiskers (Barbels)
  ctx.strokeStyle = isTapah ? '#e9d5ff' : '#cbd5e1';
  ctx.lineWidth = 2.0;
  // Top whisker
  ctx.beginPath();
  ctx.moveTo(-44, -5);
  ctx.quadraticCurveTo(-58, -24, -76, -12 + Math.sin(tailWag * 2) * 6);
  ctx.stroke();
  // Bottom whisker
  ctx.beginPath();
  ctx.moveTo(-42, 6);
  ctx.quadraticCurveTo(-58, 22, -72, 14 - Math.sin(tailWag * 2) * 6);
  ctx.stroke();

  // Small eye
  drawFishEye(ctx, -38, -6, 3.8);
}

/** Helper: Featherback / Belida */
function drawFeatherback(ctx, fish, tailWag, finWag) {
  // Knife body with arched humped back and tapering belly fin
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.moveTo(-48, 2);
  ctx.quadraticCurveTo(-25, -28, 10, -18);
  ctx.quadraticCurveTo(38, -4, 52, 0);
  // Undulating long belly fin
  ctx.quadraticCurveTo(30, 22 + Math.sin(tailWag * 3) * 3, 0, 26);
  ctx.quadraticCurveTo(-30, 22, -48, 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Distinct black spots with white rings along lower tail (Belida signature)
  for (let x = 0; x <= 40; x += 10) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, 6 + x * 0.1, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(x, 6 + x * 0.1, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Eye
  drawFishEye(ctx, -40, -4, 4.5);
}

/** Helper: Channa / Snakehead (Gabus & Channa Barca) */
function drawChanna(ctx, fish, tailWag, finWag) {
  const isBarca = fish.pattern === 'channa_barca';

  // Round fan tail
  ctx.save();
  ctx.translate(42, 0);
  ctx.rotate(tailWag);
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  ctx.arc(10, 0, 16, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.stroke();
  ctx.restore();

  // Long tall Dorsal Fin
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  ctx.moveTo(-20, -10);
  ctx.quadraticCurveTo(10, isBarca ? -32 : -22, 42, -5);
  ctx.lineTo(40, 0);
  ctx.lineTo(-20, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.stroke();

  // Torpedo cylindrical body
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.quadraticCurveTo(-35, -16, 42, -5);
  ctx.quadraticCurveTo(42, 10, -35, 16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Barca jewels / spots
  if (isBarca) {
    ctx.fillStyle = '#2dd4bf';
    for (let x = -20; x <= 30; x += 8) {
      ctx.beginPath();
      ctx.arc(x, -2, 2.5, 0, Math.PI * 2);
      ctx.arc(x + 4, 4, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Sharp snakehead eye
  drawFishEye(ctx, -38, -4, 4.5);
}

/** Helper: Arapaima */
function drawArapaima(ctx, fish, tailWag, finWag) {
  // Heavy armor torpedo body
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.moveTo(-55, 0);
  ctx.bezierCurveTo(-40, -18, 25, -18, 50, 0);
  ctx.bezierCurveTo(25, 18, -40, 18, -55, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0e7490';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Fiery red tail gradient & fins
  const redGrad = ctx.createLinearGradient(15, 0, 60, 0);
  redGrad.addColorStop(0, 'rgba(239, 68, 68, 0)');
  redGrad.addColorStop(0.5, '#dc2626');
  redGrad.addColorStop(1, '#f43f5e');
  ctx.fillStyle = redGrad;
  ctx.beginPath();
  ctx.moveTo(15, -16);
  ctx.lineTo(50, 0);
  ctx.lineTo(15, 16);
  ctx.closePath();
  ctx.fill();

  // Tail
  ctx.save();
  ctx.translate(48, 0);
  ctx.rotate(tailWag);
  ctx.fillStyle = '#e11d48';
  ctx.beginPath();
  ctx.arc(8, 0, 16, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Heavy bony head & eye
  drawFishEye(ctx, -44, -3, 5);
}

/** Helper: Coelacanth */
function drawCoelacanth(ctx, fish, tailWag, finWag) {
  // Deep body with unique three-lobed tail
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.quadraticCurveTo(-20, -22, 20, -18);
  ctx.quadraticCurveTo(42, -5, 48, 0);
  ctx.quadraticCurveTo(42, 10, 20, 18);
  ctx.quadraticCurveTo(-20, 22, -45, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Constellation white speckles
  ctx.fillStyle = '#e0f2fe';
  const spots = [[-15, -6], [-5, 4], [8, -8], [15, 6], [28, -2], [32, 4]];
  spots.forEach(([sx, sy]) => {
    ctx.beginPath();
    ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Lobed fins
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  ctx.ellipse(-5, 16, 12, 6, Math.PI / 4, 0, Math.PI * 2);
  ctx.ellipse(18, 14, 10, 5, Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  drawFishEye(ctx, -36, -5, 5);
}

/** Helper: Anglerfish (Ikan Lentera) */
function drawAnglerfish(ctx, fish, tailWag, animTime) {
  // Bulbous dark body
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.arc(-5, 2, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Tail
  ctx.save();
  ctx.translate(22, 2);
  ctx.rotate(tailWag);
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(16, -12);
  ctx.lineTo(16, 12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Huge mouth with needle fangs
  ctx.fillStyle = '#09090b';
  ctx.beginPath();
  ctx.moveTo(-30, 2);
  ctx.lineTo(-12, 14);
  ctx.lineTo(-8, 4);
  ctx.closePath();
  ctx.fill();

  // White needle teeth
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  for (let i = -28; i <= -14; i += 4) {
    ctx.beginPath();
    ctx.moveTo(i, 2);
    ctx.lineTo(i + 2, 8);
    ctx.stroke();
  }

  // Glowing Esca (Lure / Lantern Antenna)
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, -18);
  ctx.quadraticCurveTo(-35, -42, -45, -28);
  ctx.stroke();

  // Glowing Orb
  const glow = 0.7 + 0.3 * Math.sin(animTime * 6);
  ctx.save();
  ctx.fillStyle = '#38bdf8';
  ctx.shadowColor = '#00f0ff';
  ctx.shadowBlur = 16 * glow;
  ctx.beginPath();
  ctx.arc(-45, -28, 6 * glow, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Glowing eye
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(-22, -8, 3.5, 0, Math.PI * 2);
  ctx.fill();
}

/** Helper: Oarfish (Raja Naga Laut) */
function drawOarfish(ctx, fish, tailWag, animTime) {
  // Enormous undulating ribbon serpent
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(-55, 0);
  for (let x = -50; x <= 65; x += 10) {
    const wave = Math.sin(animTime * 4 + x * 0.05) * 6;
    ctx.lineTo(x, -6 + wave);
  }
  for (let x = 65; x >= -50; x -= 10) {
    const wave = Math.sin(animTime * 4 + x * 0.05) * 6;
    ctx.lineTo(x, 6 + wave);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Majestic crimson crown / dorsal rays
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-50, -6);
  ctx.lineTo(-58, -32);
  ctx.moveTo(-45, -6);
  ctx.lineTo(-48, -28);
  ctx.moveTo(-40, -6);
  ctx.lineTo(-38, -24);
  ctx.stroke();

  // Eye
  drawFishEye(ctx, -48, 0, 4);
}

/** Helper: Kraken / Cumi Raksasa */
function drawKraken(ctx, fish, animTime) {
  // Mantle (Body cone)
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.moveTo(-50, 0);
  ctx.quadraticCurveTo(-15, -22, 18, -14);
  ctx.lineTo(35, 0);
  ctx.lineTo(18, 14);
  ctx.quadraticCurveTo(-15, 22, -50, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Glowing Bioluminescent Spots
  ctx.fillStyle = '#fb7185';
  ctx.shadowColor = '#f43f5e';
  ctx.shadowBlur = 8;
  for (let x = -30; x <= 10; x += 12) {
    ctx.beginPath();
    ctx.arc(x, -4, 2.8, 0, Math.PI * 2);
    ctx.arc(x + 5, 5, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  // Giant menacing golden eye
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(-35, 0, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.ellipse(-35, 0, 2.2, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flowing tentacles
  ctx.strokeStyle = fish.finColor;
  ctx.lineWidth = 3.5;
  for (let i = -12; i <= 12; i += 6) {
    const tentWag = Math.sin(animTime * 3 + i) * 12;
    ctx.beginPath();
    ctx.moveTo(25, i);
    ctx.quadraticCurveTo(55, i + tentWag, 85, i + tentWag * 1.5);
    ctx.stroke();
  }
}

/** Helper: Marlin / Layaran */
function drawMarlin(ctx, fish, tailWag, finWag) {
  // Tail (Crescent)
  ctx.save();
  ctx.translate(45, 0);
  ctx.rotate(tailWag);
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(25, -34);
  ctx.quadraticCurveTo(10, 0, 25, 34);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Giant Sail Fin (Dorsal)
  ctx.fillStyle = fish.finColor;
  ctx.beginPath();
  ctx.moveTo(-15, -12);
  ctx.quadraticCurveTo(5, -45, 25, -10);
  ctx.lineTo(20, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.stroke();

  // Body
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.moveTo(-40, 0);
  ctx.bezierCurveTo(-25, -16, 20, -14, 46, 0);
  ctx.bezierCurveTo(20, 14, -25, 16, -40, 0);
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.stroke();

  // Long Sword Bill
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.moveTo(-38, -2);
  ctx.lineTo(-75, 0);
  ctx.lineTo(-38, 2);
  ctx.closePath();
  ctx.fill();

  // Eye
  drawFishEye(ctx, -28, -4, 4.5);
}

/** Helper: Ray / Pari */
function drawRayFish(ctx, fish, animTime) {
  const flap = Math.sin(animTime * 4) * 6;
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  // Diamond disk body
  ctx.moveTo(-35, 0);
  ctx.quadraticCurveTo(0, -32 + flap, 30, 0);
  ctx.quadraticCurveTo(0, 32 - flap, -35, 0);
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Spots
  ctx.fillStyle = '#fef08a';
  for (let i = -10; i <= 15; i += 12) {
    ctx.beginPath();
    ctx.arc(i, -6, 2.5, 0, Math.PI * 2);
    ctx.arc(i, 6, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Whip Tail
  ctx.strokeStyle = fish.accentColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(30, 0);
  ctx.quadraticCurveTo(55, Math.sin(animTime * 5) * 8, 80, 0);
  ctx.stroke();

  // Eyes on top
  drawFishEye(ctx, -20, -6, 3);
  drawFishEye(ctx, -20, 6, 3);
}

/** Helper: Shrimp / Udang Galah */
function drawShrimp(ctx, fish, animTime) {
  // Curved body segments
  ctx.fillStyle = fish.color;
  ctx.beginPath();
  ctx.moveTo(-25, 0);
  ctx.quadraticCurveTo(-10, -18, 15, -12);
  ctx.quadraticCurveTo(35, 0, 40, 18);
  ctx.quadraticCurveTo(25, 12, 10, -2);
  ctx.quadraticCurveTo(-10, -4, -25, 0);
  ctx.fill();
  ctx.strokeStyle = fish.accentColor;
  ctx.stroke();

  // Long front blue claws
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-22, 2);
  ctx.lineTo(-45, -8);
  ctx.lineTo(-65, -4);
  ctx.stroke();

  // Antennae
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#93c5fd';
  ctx.beginPath();
  ctx.moveTo(-24, -4);
  ctx.quadraticCurveTo(-45, -25, -60, -20);
  ctx.stroke();

  // Eye
  drawFishEye(ctx, -20, -6, 2.8);
}

/** Draw Eyes with Shine */
function drawFishEye(ctx, x, y, radius) {
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(x - 0.5, y, radius * 0.55, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(x - 1.2, y - 1.2, radius * 0.25, 0, Math.PI * 2);
  ctx.fill();
}

/** Body Patterns */
function drawBodyPatterns(ctx, fish, bodyL, bodyH) {
  if (fish.pattern === 'stripes_vertical') {
    ctx.strokeStyle = fish.accentColor;
    ctx.lineWidth = 2;
    for (let x = -20; x <= 20; x += 9) {
      ctx.beginPath();
      ctx.moveTo(x, -bodyH * 0.55);
      ctx.lineTo(x, bodyH * 0.55);
      ctx.stroke();
    }
  } else if (fish.pattern === 'tiger_spots') {
    ctx.fillStyle = fish.accentColor;
    const spots = [[-10, -4], [0, 6], [12, -5], [-5, 8], [8, 4], [20, -2]];
    spots.forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (fish.pattern === 'mythic_glow') {
    // Glowing cyan runes
    ctx.strokeStyle = '#22d3ee';
    ctx.shadowColor = '#06b6d4';
    ctx.shadowBlur = 8;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-25, 0);
    ctx.lineTo(0, -6);
    ctx.lineTo(15, 6);
    ctx.lineTo(30, 0);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
}
