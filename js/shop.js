/**
 * Shop, Inventory, Quests, Leveling & Economy System
 * Fully persistent via LocalStorage
 */

const RODS_CATALOG = [
  {
    id: 'bamboo',
    name: 'Joran Bambu Desa',
    desc: 'Joran tradisional dari bambu kuning pilihan. Cocok untuk pemula.',
    price: 0,
    power: 1.0,
    tensionCap: 100,
    icon: '🎋'
  },
  {
    id: 'fiber',
    name: 'Joran Serat Fiber',
    desc: 'Joran lentur berbahan fiberglass, tarikan lebih responsif.',
    price: 150,
    power: 1.45,
    tensionCap: 130,
    icon: '🎣'
  },
  {
    id: 'carbon',
    name: 'Joran Karbon Pro',
    desc: 'Bahan serat karbon ringan namun kokoh meredam sentakan ikan bertenaga.',
    price: 450,
    power: 2.1,
    tensionCap: 175,
    icon: '⚡'
  },
  {
    id: 'titanium',
    name: 'Joran Titanium Laut',
    desc: 'Dirancang tahan air asin dan mampu menahan monster laut raksasa.',
    price: 1200,
    power: 3.0,
    tensionCap: 230,
    icon: '🔱'
  },
  {
    id: 'dragon',
    name: 'Joran Naga Pusaka',
    desc: 'Joran keramat bertatahkan emas dan sisik naga. Daya tarik tak tertandingi!',
    price: 2800,
    power: 4.2,
    tensionCap: 300,
    icon: '🐉'
  },
  {
    id: 'kris',
    name: 'Joran Kris Samudra Keramat',
    desc: 'Ditempa dari meteorit purba dan ditenagai aura mistis laut Nusantara!',
    price: 5200,
    power: 5.6,
    tensionCap: 400,
    icon: '🗡️'
  }
];

const BAITS_CATALOG = [
  {
    id: 'cacing',
    name: 'Cacing Tanah Segar',
    desc: 'Umpan alami favorit ikan danau dan sungai biasa.',
    price: 20,
    amount: 10,
    icon: '🪱',
    bonusTier: 1
  },
  {
    id: 'ulat',
    name: 'Ulat Daun Pisang',
    desc: 'Aroma khas memikat ikan-ikan berukuran sedang dan agak langka.',
    price: 55,
    amount: 10,
    icon: '🐛',
    bonusTier: 2
  },
  {
    id: 'udang',
    name: 'Udang Rebon Hidup',
    desc: 'Umpan lincah berprotein tinggi, sangat disukai ikan pemangsa dan langka.',
    price: 130,
    amount: 8,
    icon: '🦐',
    bonusTier: 3
  },
  {
    id: 'teri',
    name: 'Ikan Teri Umpan',
    desc: 'Umpan hidup pemikat ikan predator besar, monster lele, dan tuna.',
    price: 260,
    amount: 6,
    icon: '🐟',
    bonusTier: 4
  },
  {
    id: 'kodok',
    name: 'Kodok Rawa Hijau',
    desc: 'Umpan hidup pemikat monster rawa seperti Channa Barca, Belida & Tapah!',
    price: 360,
    amount: 6,
    icon: '🐸',
    bonusTier: 4
  },
  {
    id: 'master',
    name: 'Pelet Emas Mistis',
    desc: 'Racikan rahasia beraroma mistis pemikat Arwana Super Red dan Hiu Purba!',
    price: 650,
    amount: 4,
    icon: '✨',
    bonusTier: 5
  },
  {
    id: 'phosphor',
    name: 'Cumi Fosfor Abisal',
    desc: 'Bercahaya di kedalaman pekat palung laut, memikat Oarfish dan Kraken!',
    price: 950,
    amount: 4,
    icon: '🦑',
    bonusTier: 5
  }
];

const LOCATIONS_CATALOG = [
  {
    id: 'danau',
    name: 'Danau Asri',
    desc: 'Danau tenang nan damai dengan air tawar yang jernih. Rumah berbagai jenis ikan lokal.',
    price: 0,
    reqCatches: 0,
    icon: '🏞️'
  },
  {
    id: 'sungai',
    name: 'Muara Rimba',
    desc: 'Arus sungai deras di tengah hutan tropis, habitat predator air tawar yang ganas.',
    price: 200,
    reqCatches: 5,
    icon: '🌲'
  },
  {
    id: 'rawa',
    name: 'Rawa Purba Kalimantan',
    desc: 'Rawa gambut purba berair hitam kemerahan, sarang Belida, Channa Barca, dan Tapah.',
    price: 550,
    reqCatches: 12,
    icon: '🌿'
  },
  {
    id: 'laut',
    name: 'Laut Raja Bahari',
    desc: 'Samudra biru luas berombak dengan terumbu karang indah dan ikan predator raksasa.',
    price: 950,
    reqCatches: 22,
    icon: '🌊'
  },
  {
    id: 'palung',
    name: 'Palung Abisal Banda',
    desc: 'Jurang laut terdalam penuh misteri bioluminesensi, habitat Coelacanth dan Kraken.',
    price: 1800,
    reqCatches: 35,
    icon: '🌌'
  }
];

const ACHIEVEMENTS_DATA = [
  { id: 'first_catch', name: 'Pemancing Pemula', desc: 'Tangkap ikan pertamamu', reward: 50, icon: '🐟', req: (m) => m.totalCatches >= 1 },
  { id: 'ten_catches', name: 'Gemar Memancing', desc: 'Tangkap total 10 ekor ikan', reward: 150, icon: '🎣', req: (m) => m.totalCatches >= 10 },
  { id: 'fifty_catches', name: 'Master Nelayan', desc: 'Tangkap total 50 ekor ikan', reward: 500, icon: '⭐', req: (m) => m.totalCatches >= 50 },
  { id: 'first_rare', name: 'Mata Elang', desc: 'Tangkap ikan berkategori Langka atau lebih tinggi', reward: 200, icon: '💎', req: (m) => m.hasCaughtRarity(['Langka', 'Epik', 'Legendaris']) },
  { id: 'first_legend', name: 'Penakluk Legenda', desc: 'Taklukkan satu ikan Legendaris!', reward: 1000, icon: '👑', req: (m) => m.hasCaughtRarity(['Legendaris']) },
  { id: 'perfect_caster', name: 'Tangan Sakti', desc: 'Lakukan total 10x Lemparan Sempurna', reward: 300, icon: '🎯', req: (m) => m.perfectCasts >= 10 },
  { id: 'heavyweight', name: 'Monster Hunter', desc: 'Tangkap ikan dengan berat di atas 20 kg', reward: 400, icon: '⚖️', req: (m) => m.maxWeightEver >= 20 },
  { id: 'all_locations', name: 'Penjelajah Nusantara', desc: 'Buka semua 5 lokasi memancing', reward: 1200, icon: '🗺️', req: (m) => m.unlockedLocations.length >= 5 },
  { id: 'level_ten', name: 'Jawara Muara', desc: 'Capai Level Pemancing 10', reward: 600, icon: '🎖️', req: (m) => m.level >= 10 },
  { id: 'fishdex_half', name: 'Kolektor Ulung', desc: 'Temukan minimal 15 jenis ikan di Ensiklopedia', reward: 800, icon: '📖', req: (m) => Object.keys(m.dexRecords).length >= 15 }
];

class ShopManager {
  constructor() {
    this.coins = 150;
    this.equippedRod = 'bamboo';
    this.ownedRods = ['bamboo'];
    this.baitInventory = {
      'cacing': 20,
      'ulat': 0,
      'udang': 0,
      'teri': 0,
      'kodok': 0,
      'master': 0,
      'phosphor': 0
    };
    this.equippedBait = 'cacing';
    this.unlockedLocations = ['danau'];
    this.currentLocation = 'danau';
    this.dexRecords = {}; // { [fishId]: { count, maxWeight, maxLength } }
    this.totalCatches = 0;

    // Level & XP System
    this.level = 1;
    this.xp = 0;

    // Quests & Achievements
    this.quests = [];
    this.claimedAchievements = [];
    this.perfectCasts = 0;
    this.maxWeightEver = 0;

    // Aquarium System
    this.aquariumCoins = 0;
    this.lastAquariumFed = Date.now();

    // Emergency bait cooldown
    this.lastDigTime = 0;

    this.loadState();
    if (this.quests.length === 0) {
      this.generateDailyQuests();
    }
  }

  getXpRequired(lvl = this.level) {
    return Math.round(100 * Math.pow(1.25, lvl - 1));
  }

  getLevelTitle(lvl = this.level) {
    if (lvl < 4) return 'Pemula Kali';
    if (lvl < 8) return 'Penjelajah Danau';
    if (lvl < 13) return 'Pawang Muara';
    if (lvl < 19) return 'Jawara Samudra';
    if (lvl < 25) return 'Raja Bahari Nusantara';
    return 'Dewa Mancing Legendaris';
  }

  addXp(amount) {
    this.xp += amount;
    let leveledUp = false;
    let oldLevel = this.level;

    while (this.xp >= this.getXpRequired(this.level)) {
      this.xp -= this.getXpRequired(this.level);
      this.level++;
      leveledUp = true;
      // Bonus coins per level up
      this.coins += this.level * 40;
    }

    this.saveState();
    return {
      leveledUp,
      oldLevel,
      newLevel: this.level,
      bonusCoins: leveledUp ? (this.level * 40) : 0
    };
  }

  hasCaughtRarity(rarities) {
    for (const id in this.dexRecords) {
      const fish = FISH_DATABASE.find(f => f.id === id);
      if (fish && rarities.includes(fish.rarity)) return true;
    }
    return false;
  }

  generateDailyQuests() {
    this.quests = [
      {
        id: 'q_catch_5',
        title: 'Tangkapan Pagi',
        desc: 'Tangkap 5 ikan apa saja',
        type: 'count',
        target: 5,
        progress: 0,
        rewardCoins: 120,
        rewardXp: 80,
        completed: false,
        claimed: false
      },
      {
        id: 'q_perfect_cast',
        title: 'Tepatan Lemparan',
        desc: 'Lakukan 3x Lemparan Sempurna',
        type: 'perfect_cast',
        target: 3,
        progress: 0,
        rewardCoins: 160,
        rewardXp: 100,
        completed: false,
        claimed: false
      },
      {
        id: 'q_heavy_fish',
        title: 'Tarikan Berat',
        desc: 'Tangkap 1 ikan berbobot di atas 3 kg',
        type: 'weight',
        target: 3,
        progress: 0,
        rewardCoins: 200,
        rewardXp: 120,
        completed: false,
        claimed: false
      },
      {
        id: 'q_rare_catch',
        title: 'Berburu yang Berharga',
        desc: 'Tangkap 1 ikan Langka, Epik, atau Legendaris',
        type: 'rarity',
        target: 1,
        progress: 0,
        rewardCoins: 300,
        rewardXp: 180,
        completed: false,
        claimed: false
      }
    ];
    this.saveState();
  }

  updateQuestsOnCatch(fish, weight) {
    this.quests.forEach(q => {
      if (q.completed) return;
      if (q.type === 'count') {
        q.progress++;
      } else if (q.type === 'weight' && weight >= q.target) {
        q.progress = Math.max(q.progress, 1);
      } else if (q.type === 'rarity' && ['Langka', 'Epik', 'Legendaris'].includes(fish.rarity)) {
        q.progress++;
      }
      if (q.progress >= q.target) {
        q.completed = true;
      }
    });
    this.saveState();
  }

  updateQuestsOnPerfectCast() {
    this.perfectCasts++;
    this.quests.forEach(q => {
      if (q.completed) return;
      if (q.type === 'perfect_cast') {
        q.progress++;
        if (q.progress >= q.target) {
          q.completed = true;
        }
      }
    });
    this.saveState();
  }

  claimQuest(questId) {
    const q = this.quests.find(item => item.id === questId);
    if (!q || !q.completed || q.claimed) return false;
    q.claimed = true;
    this.coins += q.rewardCoins;
    const res = this.addXp(q.rewardXp);
    this.saveState();
    return { q, levelUp: res.leveledUp };
  }

  claimAchievement(achId) {
    const ach = ACHIEVEMENTS_DATA.find(a => a.id === achId);
    if (!ach || this.claimedAchievements.includes(achId)) return false;
    if (!ach.req(this)) return false;

    this.claimedAchievements.push(achId);
    this.coins += ach.reward;
    this.addXp(ach.reward * 0.8);
    this.saveState();
    return ach;
  }

  digForFreeWorms() {
    const now = Date.now();
    // Allow if bait is 0 or 30s elapsed
    const totalBait = Object.values(this.baitInventory).reduce((a, b) => a + b, 0);
    if (totalBait > 10 && now - this.lastDigTime < 30000) {
      return { success: false, reason: 'Tunggu sebentar sebelum menggali cacing lagi!' };
    }

    this.lastDigTime = now;
    this.baitInventory['cacing'] = (this.baitInventory['cacing'] || 0) + 5;
    this.equippedBait = 'cacing';
    this.saveState();
    return { success: true, count: 5 };
  }

  feedAquarium() {
    this.lastAquariumFed = Date.now();
    // Generate bonus passive coins based on species variety in dex
    const varietyCount = Object.keys(this.dexRecords).length;
    const bonus = 20 + varietyCount * 5;
    this.aquariumCoins += bonus;
    this.saveState();
    return bonus;
  }

  collectAquariumCoins() {
    if (this.aquariumCoins <= 0) return 0;
    const collected = this.aquariumCoins;
    this.coins += collected;
    this.aquariumCoins = 0;
    this.saveState();
    return collected;
  }

  saveState() {
    const data = {
      coins: this.coins,
      equippedRod: this.equippedRod,
      ownedRods: this.ownedRods,
      baitInventory: this.baitInventory,
      equippedBait: this.equippedBait,
      unlockedLocations: this.unlockedLocations,
      currentLocation: this.currentLocation,
      dexRecords: this.dexRecords,
      totalCatches: this.totalCatches,
      level: this.level,
      xp: this.xp,
      quests: this.quests,
      claimedAchievements: this.claimedAchievements,
      perfectCasts: this.perfectCasts,
      maxWeightEver: this.maxWeightEver,
      aquariumCoins: this.aquariumCoins,
      lastAquariumFed: this.lastAquariumFed
    };
    try {
      localStorage.setItem('mancing_nusantara_save_v2', JSON.stringify(data));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }

  loadState() {
    try {
      // Try v2 first, fallback to v1 migration
      let raw = localStorage.getItem('mancing_nusantara_save_v2');
      if (!raw) {
        raw = localStorage.getItem('mancing_nusantara_save_v1');
      }
      if (raw) {
        const data = JSON.parse(raw);
        if (typeof data.coins === 'number') this.coins = data.coins;
        if (data.equippedRod) this.equippedRod = data.equippedRod;
        if (Array.isArray(data.ownedRods)) this.ownedRods = data.ownedRods;
        if (data.baitInventory) this.baitInventory = { ...this.baitInventory, ...data.baitInventory };
        if (data.equippedBait) this.equippedBait = data.equippedBait;
        if (Array.isArray(data.unlockedLocations)) this.unlockedLocations = data.unlockedLocations;
        if (data.currentLocation) this.currentLocation = data.currentLocation;
        if (data.dexRecords) this.dexRecords = data.dexRecords;
        if (typeof data.totalCatches === 'number') this.totalCatches = data.totalCatches;
        if (typeof data.level === 'number') this.level = data.level;
        if (typeof data.xp === 'number') this.xp = data.xp;
        if (Array.isArray(data.quests)) this.quests = data.quests;
        if (Array.isArray(data.claimedAchievements)) this.claimedAchievements = data.claimedAchievements;
        if (typeof data.perfectCasts === 'number') this.perfectCasts = data.perfectCasts;
        if (typeof data.maxWeightEver === 'number') this.maxWeightEver = data.maxWeightEver;
        if (typeof data.aquariumCoins === 'number') this.aquariumCoins = data.aquariumCoins;
      }
    } catch (e) {
      console.warn('LocalStorage load failed:', e);
    }
  }

  getRod(id = this.equippedRod) {
    return RODS_CATALOG.find(r => r.id === id) || RODS_CATALOG[0];
  }

  getBait(id = this.equippedBait) {
    return BAITS_CATALOG.find(b => b.id === id) || BAITS_CATALOG[0];
  }

  getLocation(id = this.currentLocation) {
    return LOCATIONS_CATALOG.find(l => l.id === id) || LOCATIONS_CATALOG[0];
  }

  consumeBait() {
    if (this.baitInventory[this.equippedBait] > 0) {
      this.baitInventory[this.equippedBait]--;
      this.saveState();
      return true;
    }
    const available = Object.keys(this.baitInventory).find(k => this.baitInventory[k] > 0);
    if (available) {
      this.equippedBait = available;
      this.baitInventory[this.equippedBait]--;
      this.saveState();
      return true;
    }
    return false;
  }

  recordCatch(fish, weight, length, value) {
    this.coins += value;
    this.totalCatches++;
    if (weight > this.maxWeightEver) {
      this.maxWeightEver = weight;
    }

    const isFirstTime = !this.dexRecords[fish.id];
    if (isFirstTime) {
      this.dexRecords[fish.id] = {
        count: 1,
        maxWeight: weight,
        maxLength: length
      };
    } else {
      const rec = this.dexRecords[fish.id];
      rec.count++;
      if (weight > rec.maxWeight) rec.maxWeight = weight;
      if (length > rec.maxLength) rec.maxLength = length;
    }

    // Award XP
    const xpBase = { 'Biasa': 20, 'Tidak Biasa': 45, 'Langka': 90, 'Epik': 180, 'Legendaris': 400 };
    const xpEarned = Math.round((xpBase[fish.rarity] || 25) * (weight / fish.minWeight * 0.3 + 0.7));
    const levelResult = this.addXp(xpEarned);

    // Update Quests
    this.updateQuestsOnCatch(fish, weight);

    this.saveState();
    return { isFirstTime, xpEarned, levelResult };
  }

  buyRod(rodId) {
    const rod = RODS_CATALOG.find(r => r.id === rodId);
    if (!rod || this.ownedRods.includes(rodId)) return false;
    if (this.coins < rod.price) return false;

    this.coins -= rod.price;
    this.ownedRods.push(rodId);
    this.equippedRod = rodId;
    this.saveState();
    return true;
  }

  equipRod(rodId) {
    if (this.ownedRods.includes(rodId)) {
      this.equippedRod = rodId;
      this.saveState();
      return true;
    }
    return false;
  }

  buyBait(baitId) {
    const bait = BAITS_CATALOG.find(b => b.id === baitId);
    if (!bait) return false;
    if (this.coins < bait.price) return false;

    this.coins -= bait.price;
    this.baitInventory[baitId] = (this.baitInventory[baitId] || 0) + bait.amount;
    this.equippedBait = baitId;
    this.saveState();
    return true;
  }

  equipBait(baitId) {
    if ((this.baitInventory[baitId] || 0) > 0) {
      this.equippedBait = baitId;
      this.saveState();
      return true;
    }
    return false;
  }

  unlockLocation(locId) {
    const loc = LOCATIONS_CATALOG.find(l => l.id === locId);
    if (!loc || this.unlockedLocations.includes(locId)) return false;
    if (this.coins < loc.price || this.totalCatches < loc.reqCatches) return false;

    this.coins -= loc.price;
    this.unlockedLocations.push(locId);
    this.currentLocation = locId;
    this.saveState();
    return true;
  }

  switchLocation(locId) {
    if (this.unlockedLocations.includes(locId)) {
      this.currentLocation = locId;
      this.saveState();
      return true;
    }
    return false;
  }
}

// Global Shop instance
window.shopManager = new ShopManager();
