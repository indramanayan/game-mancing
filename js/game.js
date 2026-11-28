/**
 * Main Game Controller & Canvas Renderer - Upgraded Edition
 * Mancing Nusantara - Petualangan Memancing
 */

class FishingGame {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = new ParticleSystem();

    // Game States: IDLE, AIMING, FLYING, WAITING, NIBBLE, STRIKE, REELING, CAUGHT
    this.state = 'IDLE';

    // World & Dimensions
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.waterY = this.height * 0.62;

    // Environmental elements
    this.clouds = [];
    this.ambientFish = [];
    this.time = 0;

    // Time of Day & Weather System
    // timeOfDay: 'morning', 'day', 'dusk', 'night'
    // weather: 'clear', 'rain', 'fog'
    this.timeOfDayList = ['morning', 'day', 'dusk', 'night'];
    this.timeOfDay = 'day';
    this.timeOfDayTimer = 0;

    this.weatherList = ['clear', 'rain', 'fog'];
    this.weather = 'clear';
    this.weatherTimer = 0;
    this.thunderTimer = 0;

    // Casting & Rod Physics
    this.power = 0;
    this.powerDir = 1;
    this.powerSpeed = 1.6;
    this.isPerfectCast = false;

    this.bobber = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      vx: 0,
      vy: 0,
      inWater: false,
      dipOffset: 0
    };

    // Battle / Reeling State
    this.activeFish = null;
    this.fishDistance = 0;
    this.fishMaxDistance = 50;
    this.fishStamina = 100;
    this.tension = 35; // 0 to 100
    this.isReeling = false;
    this.fishStruggleTimer = 0;
    this.isFishThrashing = false;
    this.strikeTimer = 0;
    this.nibbleTimer = 0;
    this.nibbleCount = 0;
    this.snapWarningTimer = 0;
    this.slackTimer = 0;

    // Fish Jump Akrobatik QTE mechanic
    this.isFishJumping = false;
    this.jumpTimer = 0;
    this.jumpY = 0;

    // Controls tracking
    this.isMouseDown = false;
    this.isSpaceDown = false;

    // Aquarium Mode State
    this.isAquariumOpen = false;
    this.aquariumCanvas = null;
    this.aquariumCtx = null;
    this.aquariumFishList = [];

    // Cache DOM Elements
    this.cacheDOMElements();
    this.init();
  }

  cacheDOMElements() {
    this.dom = {
      coinDisplay: document.getElementById('coin-display'),
      baitName: document.getElementById('bait-name'),
      baitCount: document.getElementById('bait-count'),
      rodName: document.getElementById('rod-name'),
      locationBadge: document.getElementById('current-location-badge'),
      locationName: document.getElementById('location-name'),
      timeBadge: document.getElementById('time-weather-badge'),
      levelPill: document.getElementById('level-pill'),
      levelNum: document.getElementById('level-num'),
      levelTitle: document.getElementById('level-title'),
      xpBar: document.getElementById('xp-bar-fill'),
      btnSound: document.getElementById('btn-sound'),
      btnShop: document.getElementById('btn-shop'),
      btnDex: document.getElementById('btn-dex'),
      btnQuests: document.getElementById('btn-quests'),
      btnAquarium: document.getElementById('btn-aquarium'),
      btnAchieve: document.getElementById('btn-achieve'),
      btnHelp: document.getElementById('btn-help'),
      btnDigBait: document.getElementById('btn-dig-bait'),
      btnAction: document.getElementById('btn-action'),
      btnActionText: document.getElementById('btn-action-text'),
      instructionsHint: document.getElementById('instructions-hint'),
      banner: document.getElementById('game-banner'),
      bannerText: document.getElementById('banner-text'),
      powerContainer: document.getElementById('power-bar-container'),
      powerFill: document.getElementById('power-fill'),
      reelingOverlay: document.getElementById('reeling-overlay'),
      battleFishHint: document.getElementById('battle-fish-hint'),
      battleDistance: document.getElementById('battle-distance'),
      tensionNeedle: document.getElementById('tension-needle'),
      tensionWarning: document.getElementById('tension-warning'),
      fishStaminaFill: document.getElementById('fish-stamina-fill'),
      jumpPrompt: document.getElementById('jump-qte-prompt'),

      // Modals
      modalCatch: document.getElementById('modal-catch'),
      catchFishName: document.getElementById('catch-fish-name'),
      catchRarity: document.getElementById('catch-rarity'),
      catchStars: document.getElementById('catch-stars'),
      catchWeight: document.getElementById('catch-weight'),
      catchLength: document.getElementById('catch-length'),
      catchCoins: document.getElementById('catch-coins'),
      catchXp: document.getElementById('catch-xp'),
      catchDesc: document.getElementById('catch-desc'),
      catchNewBadge: document.getElementById('catch-new-badge'),
      catchFishCanvas: document.getElementById('catchFishCanvas'),
      btnCatchOk: document.getElementById('btn-catch-ok'),

      modalShop: document.getElementById('modal-shop'),
      shopTabContent: document.getElementById('shop-tab-content'),
      btnCloseShop: document.getElementById('btn-close-shop'),

      modalDex: document.getElementById('modal-dex'),
      dexGrid: document.getElementById('dex-grid'),
      dexCount: document.getElementById('dex-count'),
      dexProgress: document.getElementById('dex-progress'),
      btnCloseDex: document.getElementById('btn-close-dex'),

      modalQuests: document.getElementById('modal-quests'),
      questsList: document.getElementById('quests-list'),
      btnCloseQuests: document.getElementById('btn-close-quests'),

      modalAquarium: document.getElementById('modal-aquarium'),
      aquariumCanvas: document.getElementById('aquariumCanvas'),
      aquariumCoinsText: document.getElementById('aquarium-coins-text'),
      btnFeedAquarium: document.getElementById('btn-feed-aquarium'),
      btnCollectAquarium: document.getElementById('btn-collect-aquarium'),
      btnCloseAquarium: document.getElementById('btn-close-aquarium'),

      modalAchieve: document.getElementById('modal-achieve'),
      achieveGrid: document.getElementById('achieve-grid'),
      btnCloseAchieve: document.getElementById('btn-close-achieve'),

      modalHelp: document.getElementById('modal-help'),
      btnCloseHelp: document.getElementById('btn-close-help'),

      modalLevelUp: document.getElementById('modal-levelup'),
      lvlUpNum: document.getElementById('lvlup-num'),
      lvlUpTitle: document.getElementById('lvlup-title'),
      lvlUpBonus: document.getElementById('lvlup-bonus'),
      btnLvlUpOk: document.getElementById('btn-lvlup-ok')
    };

    if (this.dom.aquariumCanvas) {
      this.aquariumCanvas = this.dom.aquariumCanvas;
      this.aquariumCtx = this.aquariumCanvas.getContext('2d');
    }
  }

  init() {
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());

    this.initEnvironment();
    this.bindEvents();
    this.updateHUD();

    // Start Main Loop
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  handleResize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.waterY = this.height * 0.62;

    if (this.aquariumCanvas) {
      this.aquariumCanvas.width = Math.min(800, window.innerWidth - 40);
      this.aquariumCanvas.height = Math.min(420, window.innerHeight * 0.55);
    }

    if (this.state === 'IDLE') {
      this.resetBobberPosition();
    }
  }

  resetBobberPosition() {
    const boatX = this.width * 0.16;
    const boatY = this.waterY - 8;
    this.bobber.x = boatX + 75;
    this.bobber.y = boatY - 45;
    this.bobber.inWater = false;
  }

  initEnvironment() {
    // Generate clouds
    this.clouds = [];
    for (let i = 0; i < 7; i++) {
      this.clouds.push({
        x: Math.random() * this.width,
        y: 20 + Math.random() * (this.waterY * 0.42),
        speed: 0.15 + Math.random() * 0.35,
        scale: 0.7 + Math.random() * 0.8
      });
    }

    // Spawn ambient underwater fish pool
    this.ambientFish = [];
    const pool = FISH_DATABASE.filter(f => f.habitat === window.shopManager.currentLocation || f.rarity === 'Biasa');
    for (let i = 0; i < 8; i++) {
      const fishType = pool[Math.floor(Math.random() * pool.length)] || FISH_DATABASE[0];
      this.ambientFish.push({
        fish: fishType,
        x: this.width * 0.32 + Math.random() * (this.width * 0.64),
        y: this.waterY + 40 + Math.random() * (this.height - this.waterY - 80),
        speed: (0.45 + Math.random() * 0.85) * (Math.random() > 0.5 ? 1 : -1),
        size: 32 + Math.random() * 26,
        bobOffset: Math.random() * Math.PI * 2
      });
    }
  }

  bindEvents() {
    // Action handler
    const handleActionDown = (e) => {
      window.soundManager.init();
      if (this.isAnyModalOpen()) return;

      if (this.state === 'IDLE') {
        this.startAiming();
      } else if (this.state === 'AIMING') {
        this.castRod();
      } else if (this.state === 'STRIKE' || this.state === 'NIBBLE') {
        this.hookFish();
      } else if (this.state === 'REELING') {
        // If fish is jumping, trigger jump slam QTE!
        if (this.isFishJumping) {
          this.triggerJumpSlam();
        } else {
          this.isReeling = true;
          this.dom.btnAction.classList.add('reeling-active');
        }
      }
    };

    const handleActionUp = () => {
      if (this.state === 'REELING') {
        this.isReeling = false;
        this.dom.btnAction.classList.remove('reeling-active');
      }
    };

    // Action button
    this.dom.btnAction.addEventListener('mousedown', handleActionDown);
    window.addEventListener('mouseup', handleActionUp);
    this.dom.btnAction.addEventListener('touchstart', (e) => { e.preventDefault(); handleActionDown(e); }, { passive: false });
    window.addEventListener('touchend', handleActionUp);

    // Spacebar control
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !e.repeat && !this.isAnyModalOpen()) {
        e.preventDefault();
        this.isSpaceDown = true;
        handleActionDown(e);
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space') {
        this.isSpaceDown = false;
        handleActionUp();
      }
    });

    // Sound toggle
    this.dom.btnSound.addEventListener('click', () => {
      window.soundManager.init();
      const muted = window.soundManager.toggleMute();
      this.dom.btnSound.textContent = muted ? '🔇' : '🔊';
    });

    // Time & Weather Badge click: cycle time of day manually!
    this.dom.timeBadge.addEventListener('click', () => {
      window.soundManager.playClick();
      this.cycleTimeOfDay();
    });

    // Emergency Dig Worms Button
    this.dom.btnDigBait.addEventListener('click', () => {
      const res = window.shopManager.digForFreeWorms();
      if (res.success) {
        window.soundManager.playDig();
        this.particles.addSparkles(this.width * 0.16, this.waterY, 15, '#a7f3d0');
        this.showBanner('🪱 Berhasil menggali 5 Cacing Tanah!', 2000);
        this.updateHUD();
      } else {
        alert(res.reason);
      }
    });

    // Modals bindings
    this.dom.btnShop.addEventListener('click', () => {
      window.soundManager.playClick();
      this.openShopModal();
    });
    this.dom.btnCloseShop.addEventListener('click', () => this.closeShopModal());

    this.dom.btnDex.addEventListener('click', () => {
      window.soundManager.playClick();
      this.openDexModal();
    });
    this.dom.btnCloseDex.addEventListener('click', () => this.closeDexModal());

    this.dom.btnQuests.addEventListener('click', () => {
      window.soundManager.playClick();
      this.openQuestsModal();
    });
    this.dom.btnCloseQuests.addEventListener('click', () => {
      this.dom.modalQuests.classList.add('hidden');
    });

    this.dom.btnAquarium.addEventListener('click', () => {
      window.soundManager.playClick();
      this.openAquariumModal();
    });
    this.dom.btnCloseAquarium.addEventListener('click', () => this.closeAquariumModal());

    this.dom.btnFeedAquarium.addEventListener('click', () => {
      const bonus = window.shopManager.feedAquarium();
      window.soundManager.playSplash();
      if (this.aquariumCanvas) {
        this.particles.addFood(this.aquariumCanvas.width / 2, 20, 12);
      }
      this.dom.aquariumCoinsText.textContent = `${window.shopManager.aquariumCoins} 🪙`;
    });

    this.dom.btnCollectAquarium.addEventListener('click', () => {
      const collected = window.shopManager.collectAquariumCoins();
      if (collected > 0) {
        window.soundManager.playCatchFanfare('Biasa');
        this.showBanner(`+${collected} 🪙 berhasil dikumpulkan dari Kolam!`, 2000);
        this.updateHUD();
        this.dom.aquariumCoinsText.textContent = `0 🪙`;
      }
    });

    this.dom.btnAchieve.addEventListener('click', () => {
      window.soundManager.playClick();
      this.openAchieveModal();
    });
    this.dom.btnCloseAchieve.addEventListener('click', () => {
      this.dom.modalAchieve.classList.add('hidden');
    });

    this.dom.btnHelp.addEventListener('click', () => {
      window.soundManager.playClick();
      this.dom.modalHelp.classList.remove('hidden');
    });
    this.dom.btnCloseHelp.addEventListener('click', () => {
      this.dom.modalHelp.classList.add('hidden');
    });

    this.dom.btnCatchOk.addEventListener('click', () => {
      window.soundManager.playClick();
      this.dom.modalCatch.classList.add('hidden');
      this.setState('IDLE');
    });

    this.dom.btnLvlUpOk.addEventListener('click', () => {
      window.soundManager.playClick();
      this.dom.modalLevelUp.classList.add('hidden');
    });

    this.dom.locationBadge.addEventListener('click', () => {
      this.openShopModal('spots');
    });

    // Close on backdrop
    [this.dom.modalCatch, this.dom.modalShop, this.dom.modalDex, this.dom.modalQuests, this.dom.modalAquarium, this.dom.modalAchieve, this.dom.modalHelp, this.dom.modalLevelUp].forEach(m => {
      m.addEventListener('click', (e) => {
        if (e.target === m) {
          m.classList.add('hidden');
          if (m === this.dom.modalCatch) this.setState('IDLE');
          if (m === this.dom.modalAquarium) this.isAquariumOpen = false;
        }
      });
    });
  }

  isAnyModalOpen() {
    return !this.dom.modalCatch.classList.contains('hidden') ||
           !this.dom.modalShop.classList.contains('hidden') ||
           !this.dom.modalDex.classList.contains('hidden') ||
           !this.dom.modalQuests.classList.contains('hidden') ||
           !this.dom.modalAquarium.classList.contains('hidden') ||
           !this.dom.modalAchieve.classList.contains('hidden') ||
           !this.dom.modalHelp.classList.contains('hidden') ||
           !this.dom.modalLevelUp.classList.contains('hidden');
  }

  cycleTimeOfDay() {
    const idx = (this.timeOfDayList.indexOf(this.timeOfDay) + 1) % this.timeOfDayList.length;
    this.timeOfDay = this.timeOfDayList[idx];
    window.soundManager.setTimeOfDaySound(this.timeOfDay);
    this.updateHUD();
  }

  cycleWeather() {
    const idx = (this.weatherList.indexOf(this.weather) + 1) % this.weatherList.length;
    this.weather = this.weatherList[idx];
    window.soundManager.setWeatherSound(this.weather);
    this.updateHUD();
  }

  setState(newState) {
    this.state = newState;

    if (newState === 'IDLE') {
      this.dom.btnActionText.textContent = 'LEMPAR KAIL';
      this.dom.instructionsHint.textContent = 'Klik tombol atau tekan [SPASI] untuk memancing';
      this.dom.powerContainer.classList.add('hidden');
      this.dom.reelingOverlay.classList.add('hidden');
      this.dom.banner.classList.add('hidden');
      this.isFishJumping = false;
      this.dom.jumpPrompt.classList.add('hidden');
      this.resetBobberPosition();
    } else if (newState === 'AIMING') {
      this.dom.btnActionText.textContent = 'LEPAS SEKARANG!';
      this.dom.instructionsHint.textContent = 'Tahan & lepas di ZONA HIJAU untuk Lemparan Sempurna!';
      this.dom.powerContainer.classList.remove('hidden');
    } else if (newState === 'FLYING') {
      this.dom.btnActionText.textContent = 'MELAYANG...';
      this.dom.instructionsHint.textContent = 'Umpan sedang meluncur ke air';
      this.dom.powerContainer.classList.add('hidden');
    } else if (newState === 'WAITING') {
      this.dom.btnActionText.textContent = 'MENUNGGU...';
      this.dom.instructionsHint.textContent = 'Perhatikan pelampung, tunggu ikan menyambar!';
    } else if (newState === 'NIBBLE') {
      this.dom.btnActionText.textContent = 'BERSIAP-SIAP!';
      this.dom.instructionsHint.textContent = 'Ada ikan mendekati umpan!';
    } else if (newState === 'STRIKE') {
      this.dom.btnActionText.textContent = 'STRIKE! TARIK!';
      this.dom.instructionsHint.textContent = 'CEPAT TEKAN SEKARANG SEBELUM LEPAS!';
      this.showBanner('⚡ STRIKE! TEKAN SEKARANG! ⚡');
    } else if (newState === 'REELING') {
      this.dom.btnActionText.textContent = 'TAHAN UNTUK TARIK';
      this.dom.instructionsHint.textContent = 'Jaga tegangan di zona HIJAU! Waspada jika ikan melompat!';
      this.dom.reelingOverlay.classList.remove('hidden');
      this.dom.banner.classList.add('hidden');
    }
  }

  showBanner(text, duration = 0) {
    this.dom.bannerText.textContent = text;
    this.dom.banner.classList.remove('hidden');
    if (duration > 0) {
      setTimeout(() => {
        this.dom.banner.classList.add('hidden');
      }, duration);
    }
  }

  // --- CASTING WORKFLOW ---
  startAiming() {
    const currentBaitCount = window.shopManager.baitInventory[window.shopManager.equippedBait] || 0;
    if (currentBaitCount <= 0) {
      this.showBanner('Umpan Habis! Klik [Gali Cacing] atau Buka Toko 🏪', 2500);
      return;
    }

    this.power = 0;
    this.powerDir = 1;
    this.setState('AIMING');
  }

  castRod() {
    window.shopManager.consumeBait();
    this.updateHUD();

    window.soundManager.playCast();
    this.setState('FLYING');

    // Perfect Cast Check: sweet spot is 76% - 88%
    this.isPerfectCast = (this.power >= 76 && this.power <= 88);
    if (this.isPerfectCast) {
      window.soundManager.playPerfectCast();
      this.showBanner('🎯 LEMPARAN SEMPURNA! (+25% Jarak & Peluang Ikan Langka)', 1800);
      this.particles.addSparkles(this.width * 0.16 + 75, this.waterY - 50, 30, '#fde047');
      window.shopManager.updateQuestsOnPerfectCast();
    }

    const boatX = this.width * 0.16;
    const minX = boatX + 160;
    const maxX = this.width * 0.88;
    const range = maxX - minX;

    const distRatio = Math.max(0.2, (this.power / 100) * (this.isPerfectCast ? 1.25 : 1.0));
    this.bobber.targetX = Math.min(this.width * 0.95, minX + range * distRatio);
    this.bobber.targetY = this.waterY + 4;

    const startX = boatX + 75;
    const startY = this.waterY - 50;

    this.bobber.x = startX;
    this.bobber.y = startY;

    const dx = this.bobber.targetX - startX;
    const flightTime = 45;
    this.bobber.vx = dx / flightTime;
    this.bobber.vy = -8.5;
    this.bobber.gravity = (2 * (this.bobber.targetY - startY - this.bobber.vy * flightTime)) / (flightTime * flightTime);
  }

  hookFish() {
    if (this.state === 'STRIKE') {
      window.soundManager.playClick();
      this.startReelingBattle();
    } else if (this.state === 'NIBBLE') {
      if (Math.random() < 0.4) {
        this.startReelingBattle();
      } else {
        this.showBanner('Ikan Kaget & Kabur!', 1200);
        this.particles.addSplash(this.bobber.x, this.waterY, 8);
        this.setState('IDLE');
      }
    }
  }

  startReelingBattle() {
    const availableFish = FISH_DATABASE.filter(f => f.habitat === window.shopManager.currentLocation);
    const bait = window.shopManager.getBait();

    // Weighted selection influenced by bait bonusTier and Perfect Cast
    let candidates = [];
    availableFish.forEach(fish => {
      let weight = 10;
      const perfectBonus = this.isPerfectCast ? 3 : 0;

      if (fish.rarity === 'Biasa') weight = Math.max(2, 20 - bait.bonusTier * 3);
      if (fish.rarity === 'Tidak Biasa') weight = 12 + bait.bonusTier * 2;
      if (fish.rarity === 'Langka') weight = 4 + bait.bonusTier * 3 + perfectBonus;
      if (fish.rarity === 'Epik') weight = 1 + bait.bonusTier * 2.5 + perfectBonus * 1.5;
      if (fish.rarity === 'Legendaris') weight = bait.bonusTier >= 4 ? (2 + perfectBonus * 2) : 0.4;

      for (let i = 0; i < Math.ceil(weight); i++) {
        candidates.push(fish);
      }
    });

    this.activeFish = candidates[Math.floor(Math.random() * candidates.length)] || availableFish[0];

    // Initialize battle params
    this.fishDistance = 25 + Math.floor((this.power / 100) * 22);
    this.fishMaxDistance = this.fishDistance + 24;
    this.fishStamina = 100;
    this.tension = 45;
    this.isFishThrashing = false;
    this.fishStruggleTimer = 0;
    this.snapWarningTimer = 0;
    this.slackTimer = 0;
    this.isFishJumping = false;
    this.jumpTimer = 0;

    this.dom.battleFishHint.textContent = `${this.activeFish.name} Sedang Melawan!`;
    this.setState('REELING');
  }

  triggerJumpSlam() {
    if (!this.isFishJumping) return;
    this.isFishJumping = false;
    this.dom.jumpPrompt.classList.add('hidden');

    window.soundManager.playFishJump();
    this.particles.addSplash(this.bobber.x, this.waterY, 22, 1.6);
    this.particles.addSparkles(this.bobber.x, this.waterY - 30, 25, '#38bdf8');

    // Stun fish stamina by 25% and pull 4 meters closer!
    this.fishStamina = Math.max(0, this.fishStamina - 26);
    this.fishDistance = Math.max(2, this.fishDistance - 4.5);
    this.showBanner('💥 SENTAKAN SEMPURNA! IKAN LEMAH! (-25% STAMINA)', 1400);
  }

  // --- REELING BATTLE LOOP ---
  updateReeling() {
    const rod = window.shopManager.getRod();
    const fish = this.activeFish;
    const diff = fish.difficulty;

    // Thrashing cycle
    this.fishStruggleTimer += 0.02;
    if (this.fishStruggleTimer > 2.5) {
      this.isFishThrashing = !this.isFishThrashing;
      this.fishStruggleTimer = 0;
      if (this.isFishThrashing) {
        this.particles.addSplash(this.bobber.x, this.waterY, 7, 0.8);

        // Rare fish acrobatic jump opportunity!
        if (['Langka', 'Epik', 'Legendaris'].includes(fish.rarity) && Math.random() < 0.45 && !this.isFishJumping) {
          this.isFishJumping = true;
          this.jumpTimer = 1.35; // reaction window in seconds
          this.dom.jumpPrompt.classList.remove('hidden');
          window.soundManager.playFishJump();
          this.particles.addSplash(this.bobber.x, this.waterY, 15, 1.2);
        }
      }
    }

    // Jump timer countdown
    if (this.isFishJumping) {
      this.jumpTimer -= 0.016;
      this.jumpY = Math.sin((1 - this.jumpTimer / 1.35) * Math.PI) * 45;
      if (this.jumpTimer <= 0) {
        this.isFishJumping = false;
        this.dom.jumpPrompt.classList.add('hidden');
      }
    }

    // Player reeling
    if (this.isReeling) {
      if (Math.random() < 0.35) {
        window.soundManager.playReel();
      }

      // Reeling power
      const pullSpeed = (0.30 * rod.power) / (1 + (this.fishStamina / 100) * 0.4);
      this.fishDistance -= pullSpeed;

      // Tension rise dampened by higher rod tensionCap
      const rodDampener = 100 / rod.tensionCap;
      const tensionRise = (this.isFishThrashing ? 1.5 : 0.82) * (diff / 1.5) * rodDampener;
      this.tension += tensionRise;

      this.fishStamina = Math.max(0, this.fishStamina - 0.24 * rod.power);

      if (Math.random() < 0.22) {
        this.particles.addSplash(this.bobber.x, this.waterY, 2, 0.4);
      }
    } else {
      // Releasing tension
      this.tension = Math.max(5, this.tension - 1.05);

      if (this.isFishThrashing && this.fishStamina > 10) {
        this.fishDistance += 0.16 * diff;
      }
    }

    const boatX = this.width * 0.16 + 75;
    const targetX = boatX + (this.fishDistance * 10);
    this.bobber.x += (targetX - this.bobber.x) * 0.1;

    // Tension Snap Warning (> 90%)
    if (this.tension >= 90) {
      this.snapWarningTimer += 0.016;
      this.dom.tensionWarning.textContent = 'BAHAYA! SENAR HAMPIR PUTUS!';
      this.dom.tensionWarning.style.color = '#ef4444';

      if (this.snapWarningTimer > 0.8) {
        window.soundManager.playSnap();
        this.showBanner('SENAR PUTUS!', 2000);
        this.particles.addSplash(this.bobber.x, this.waterY, 18);
        this.setState('IDLE');
        return;
      }
    } else if (this.tension <= 15) {
      this.slackTimer += 0.016;
      this.dom.tensionWarning.textContent = 'SENAR KENDUR! TARIK SEGERA!';
      this.dom.tensionWarning.style.color = '#38bdf8';

      if (this.slackTimer > 2.2) {
        this.showBanner('IKAN LEPAS KARENA KENDUR!', 2000);
        this.particles.addSplash(this.bobber.x, this.waterY, 8);
        this.setState('IDLE');
        return;
      }
    } else {
      this.snapWarningTimer = 0;
      this.slackTimer = 0;
      this.dom.tensionWarning.textContent = 'TARIK TERUS! (ZONA IDEAL)';
      this.dom.tensionWarning.style.color = '#34d399';
    }

    if (this.fishDistance > this.fishMaxDistance) {
      this.showBanner('IKAN BERHASIL MELARIKAN DIRI!', 2000);
      this.setState('IDLE');
      return;
    }

    // Update overlay UI
    this.dom.battleDistance.textContent = `${Math.max(0, Math.round(this.fishDistance))}m`;
    this.dom.tensionNeedle.style.left = `${Math.min(100, Math.max(0, this.tension))}%`;
    this.dom.fishStaminaFill.style.width = `${this.fishStamina}%`;

    // Victory check
    if (this.fishDistance <= 2) {
      this.catchFishSuccess();
    }
  }

  catchFishSuccess() {
    const fish = this.activeFish;
    this.setState('CAUGHT');
    this.dom.reelingOverlay.classList.add('hidden');

    const weight = +(fish.minWeight + Math.random() * (fish.maxWeight - fish.minWeight)).toFixed(2);
    const length = Math.round(fish.minLength + Math.random() * (fish.maxLength - fish.minLength));

    const rarityMulti = { 'Biasa': 1, 'Tidak Biasa': 1.4, 'Langka': 2.0, 'Epik': 3.2, 'Legendaris': 5.2 };
    const value = Math.round(fish.basePrice * (weight / fish.minWeight * 0.4 + 0.6) * (rarityMulti[fish.rarity] || 1));

    // Record catch
    const { isFirstTime, xpEarned, levelResult } = window.shopManager.recordCatch(fish, weight, length, value);
    this.updateHUD();

    // Audio & effects
    window.soundManager.playCatchFanfare(fish.rarity);
    this.particles.addConfetti(this.width * 0.5, this.height * 0.45, fish.rarity === 'Legendaris' ? 65 : 35);
    this.particles.addSplash(this.bobber.x, this.waterY, 22, 1.4);

    // Modal data
    this.dom.catchFishName.textContent = fish.name;
    this.dom.catchRarity.textContent = fish.rarity.toUpperCase();
    this.dom.catchRarity.className = `rarity-badge rarity-${fish.rarity.toLowerCase().replace(' ', '-')}`;
    this.dom.catchStars.textContent = '⭐'.repeat(fish.stars);
    this.dom.catchWeight.textContent = `${weight} kg`;
    this.dom.catchLength.textContent = `${length} cm`;
    this.dom.catchCoins.textContent = `+${value} 🪙`;
    this.dom.catchXp.textContent = `+${xpEarned} XP`;
    this.dom.catchDesc.textContent = fish.desc;

    if (isFirstTime) {
      this.dom.catchNewBadge.classList.remove('hidden');
    } else {
      this.dom.catchNewBadge.classList.add('hidden');
    }

    const catchCtx = this.dom.catchFishCanvas.getContext('2d');
    catchCtx.clearRect(0, 0, 280, 150);
    drawFishSprite(catchCtx, fish, 140, 75, 110, true, 0);

    this.dom.modalCatch.classList.remove('hidden');

    // Check level up celebration modal!
    if (levelResult && levelResult.leveledUp) {
      setTimeout(() => {
        window.soundManager.playLevelUp();
        this.dom.lvlUpNum.textContent = `Level ${levelResult.newLevel}`;
        this.dom.lvlUpTitle.textContent = window.shopManager.getLevelTitle(levelResult.newLevel);
        this.dom.lvlUpBonus.textContent = `+${levelResult.bonusCoins} Koin Bonus!`;
        this.dom.modalLevelUp.classList.remove('hidden');
        this.particles.addConfetti(this.width * 0.5, this.height * 0.35, 60);
      }, 700);
    }
  }

  // --- MAIN LOOP ---
  gameLoop(timestamp) {
    this.time += 0.016;

    // Day / Night cycle (natural transition every 120 seconds)
    this.timeOfDayTimer += 0.016;
    if (this.timeOfDayTimer > 120) {
      this.timeOfDayTimer = 0;
      this.cycleTimeOfDay();
    }

    // Weather cycle (natural transition every 180 seconds)
    this.weatherTimer += 0.016;
    if (this.weatherTimer > 180) {
      this.weatherTimer = 0;
      this.cycleWeather();
    }

    // Thunder in rain
    if (this.weather === 'rain') {
      this.thunderTimer += 0.016;
      if (this.thunderTimer > 15 + Math.random() * 20) {
        this.thunderTimer = 0;
        window.soundManager.playThunder();
      }
    }

    this.update();
    this.render();

    if (this.isAquariumOpen) {
      this.renderAquarium();
    }

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  update() {
    this.particles.update(this.waterY, this.width, this.height, this.weather);

    // Clouds
    for (const c of this.clouds) {
      c.x += c.speed;
      if (c.x > this.width + 120) {
        c.x = -120;
        c.y = 20 + Math.random() * (this.waterY * 0.42);
      }
    }

    // Ambient Fish
    for (const af of this.ambientFish) {
      af.x += af.speed;
      af.y += Math.sin(this.time * 2 + af.bobOffset) * 0.35;

      if (af.speed > 0 && af.x > this.width + 60) {
        af.speed = -Math.abs(af.speed);
      } else if (af.speed < 0 && af.x < this.width * 0.26) {
        af.speed = Math.abs(af.speed);
      }

      if (this.state === 'WAITING' && Math.abs(af.x - this.bobber.x) < 220) {
        if (af.x < this.bobber.x) af.x += 0.4;
        else af.x -= 0.4;
      }
    }

    // Casting States
    if (this.state === 'AIMING') {
      this.power += this.powerDir * this.powerSpeed;
      if (this.power >= 100) {
        this.power = 100;
        this.powerDir = -1;
      } else if (this.power <= 0) {
        this.power = 0;
        this.powerDir = 1;
      }
      this.dom.powerFill.style.width = `${this.power}%`;
    } else if (this.state === 'FLYING') {
      this.bobber.x += this.bobber.vx;
      this.bobber.y += this.bobber.vy;
      this.bobber.vy += this.bobber.gravity;

      if (this.bobber.y >= this.waterY) {
        this.bobber.y = this.waterY;
        this.bobber.inWater = true;
        window.soundManager.playSplash();
        this.particles.addSplash(this.bobber.x, this.waterY, 15);
        this.setState('WAITING');

        this.nibbleTimer = 2.0 + Math.random() * 2.5;
        this.nibbleCount = 0;
      }
    } else if (this.state === 'WAITING') {
      this.bobber.y = this.waterY + Math.sin(this.time * 3) * 3;

      this.nibbleTimer -= 0.016;
      if (this.nibbleTimer <= 0) {
        this.nibbleCount++;
        this.setState('NIBBLE');
        this.bobber.dipOffset = 8;
        this.particles.addRipple(this.bobber.x, this.waterY, 22, 1.2);
        this.particles.addBubbles(this.bobber.x, this.waterY + 15, 3);
        if (Math.random() < 0.5) window.soundManager.playReel();

        if (this.nibbleCount >= 2 || Math.random() < 0.6) {
          setTimeout(() => {
            if (this.state === 'NIBBLE') {
              this.triggerStrike();
            }
          }, 800 + Math.random() * 800);
        } else {
          setTimeout(() => {
            if (this.state === 'NIBBLE') {
              this.setState('WAITING');
              this.nibbleTimer = 1.0 + Math.random() * 1.5;
            }
          }, 600);
        }
      }
    } else if (this.state === 'NIBBLE') {
      this.bobber.y = this.waterY + 5 + Math.sin(this.time * 8) * 4;
    } else if (this.state === 'STRIKE') {
      this.bobber.y = this.waterY + 16 + Math.sin(this.time * 12) * 3;
      this.strikeTimer -= 0.016;

      if (this.strikeTimer <= 0) {
        this.showBanner('Umpan Lepas!', 1500);
        this.particles.addSplash(this.bobber.x, this.waterY, 8);
        this.setState('IDLE');
      }
    } else if (this.state === 'REELING') {
      this.updateReeling();
    }
  }

  triggerStrike() {
    window.soundManager.playStrike();
    this.particles.addSplash(this.bobber.x, this.waterY, 18, 1.2);
    this.particles.addBubbles(this.bobber.x, this.waterY + 20, 6);
    this.strikeTimer = 1.85;
    this.setState('STRIKE');
  }

  // --- SCENE RENDERING ---
  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const currentLoc = window.shopManager.currentLocation;

    // 1. Sky & Backdrop
    this.drawSkyAndHills(ctx, currentLoc);

    // 2. Clouds & Celestial (Sun / Moon / Stars)
    this.drawCelestialAndClouds(ctx);

    // 3. Water Base & Wave ripples
    this.drawWater(ctx, currentLoc);

    // 4. Underwater Ambient Fish
    for (const af of this.ambientFish) {
      const facingLeft = af.speed < 0;
      drawFishSprite(ctx, af.fish, af.x, af.y, af.size, facingLeft, this.time);
    }

    // 5. Fisherman, Boat & Lantern
    this.drawFishermanAndBoat(ctx);

    // 6. Rod, Line & Bobber
    this.drawRodAndLine(ctx);

    // 7. If fish is jumping in battle, draw jumping fish above water!
    if (this.isFishJumping && this.activeFish) {
      const jumpX = this.bobber.x;
      const jumpY = this.waterY - this.jumpY;
      drawFishSprite(ctx, this.activeFish, jumpX, jumpY, 70, true, this.time);
    }

    // 8. Particles (Rain, Mist, Splashes, Bubbles, Confetti, Fireflies)
    this.particles.draw(ctx, this.waterY, this.time, this.timeOfDay, this.weather);

    // 9. Day/Night Light Filter Overlay
    this.drawLightingOverlay(ctx);
  }

  drawSkyAndHills(ctx, loc) {
    let skyGradient = ctx.createLinearGradient(0, 0, 0, this.waterY);

    if (this.timeOfDay === 'morning') {
      skyGradient.addColorStop(0, '#f472b6');
      skyGradient.addColorStop(0.4, '#fbcfe8');
      skyGradient.addColorStop(1, '#fef08a');
    } else if (this.timeOfDay === 'day') {
      if (loc === 'danau') {
        skyGradient.addColorStop(0, '#38bdf8');
        skyGradient.addColorStop(0.65, '#bae6fd');
        skyGradient.addColorStop(1, '#fef08a');
      } else if (loc === 'sungai') {
        skyGradient.addColorStop(0, '#0284c7');
        skyGradient.addColorStop(0.6, '#7dd3fc');
        skyGradient.addColorStop(1, '#fde68a');
      } else if (loc === 'rawa') {
        skyGradient.addColorStop(0, '#701a75');
        skyGradient.addColorStop(0.5, '#c084fc');
        skyGradient.addColorStop(1, '#fbcfe8');
      } else if (loc === 'palung') {
        skyGradient.addColorStop(0, '#020617');
        skyGradient.addColorStop(0.5, '#0f172a');
        skyGradient.addColorStop(1, '#1e293b');
      } else {
        // laut
        skyGradient.addColorStop(0, '#0369a1');
        skyGradient.addColorStop(0.7, '#67e8f9');
        skyGradient.addColorStop(1, '#fed7aa');
      }
    } else if (this.timeOfDay === 'dusk') {
      skyGradient.addColorStop(0, '#4c1d95');
      skyGradient.addColorStop(0.35, '#c026d3');
      skyGradient.addColorStop(0.75, '#ea580c');
      skyGradient.addColorStop(1, '#fde047');
    } else {
      // Night
      skyGradient.addColorStop(0, '#030712');
      skyGradient.addColorStop(0.5, '#0b1329');
      skyGradient.addColorStop(1, '#1e293b');
    }

    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, this.width, this.waterY);

    // Distant Hills / Mountains
    let hillColor1, hillColor2;
    if (this.timeOfDay === 'night') {
      hillColor1 = '#090d16';
      hillColor2 = '#040711';
    } else if (this.timeOfDay === 'dusk') {
      hillColor1 = '#581c87';
      hillColor2 = '#3b0764';
    } else {
      if (loc === 'laut') {
        hillColor1 = '#0891b2';
        hillColor2 = '#0e7490';
      } else if (loc === 'rawa') {
        hillColor1 = '#365314';
        hillColor2 = '#1a2e05';
      } else if (loc === 'palung') {
        hillColor1 = '#0f172a';
        hillColor2 = '#020617';
      } else {
        hillColor1 = '#15803d';
        hillColor2 = '#166534';
      }
    }

    ctx.fillStyle = hillColor1;
    ctx.beginPath();
    ctx.moveTo(0, this.waterY);
    ctx.quadraticCurveTo(this.width * 0.25, this.waterY - 95, this.width * 0.55, this.waterY);
    ctx.quadraticCurveTo(this.width * 0.78, this.waterY - 135, this.width, this.waterY);
    ctx.lineTo(this.width, this.waterY);
    ctx.lineTo(0, this.waterY);
    ctx.fill();

    ctx.fillStyle = hillColor2;
    ctx.beginPath();
    ctx.moveTo(this.width * 0.2, this.waterY);
    ctx.quadraticCurveTo(this.width * 0.45, this.waterY - 65, this.width * 0.7, this.waterY);
    ctx.quadraticCurveTo(this.width * 0.88, this.waterY - 48, this.width, this.waterY);
    ctx.lineTo(this.width, this.waterY);
    ctx.closePath();
    ctx.fill();
  }

  drawCelestialAndClouds(ctx) {
    // Night: Moon & Twinkling Stars
    if (this.timeOfDay === 'night') {
      // Stars
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 35; i++) {
        const sx = (Math.sin(i * 123.4) * 0.5 + 0.5) * this.width;
        const sy = (Math.cos(i * 567.8) * 0.5 + 0.5) * (this.waterY * 0.65);
        const blink = 0.4 + 0.6 * Math.sin(this.time * 2 + i);
        ctx.globalAlpha = blink;
        ctx.fillRect(sx, sy, 1.8, 1.8);
      }
      ctx.globalAlpha = 1.0;

      // Full Moon
      ctx.save();
      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#fef08a';
      ctx.shadowBlur = 25;
      ctx.beginPath();
      ctx.arc(this.width * 0.8, this.waterY * 0.3, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      // Sun
      ctx.save();
      ctx.fillStyle = this.timeOfDay === 'dusk' ? 'rgba(249, 115, 22, 0.9)' : 'rgba(254, 240, 138, 0.88)';
      ctx.shadowColor = this.timeOfDay === 'dusk' ? '#ea580c' : '#fef08a';
      ctx.shadowBlur = 30;
      ctx.beginPath();
      ctx.arc(this.width * 0.78, this.waterY * 0.35, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Clouds
    ctx.fillStyle = this.timeOfDay === 'night' ? 'rgba(255, 255, 255, 0.18)' :
                    (this.timeOfDay === 'dusk' ? 'rgba(254, 215, 170, 0.65)' : 'rgba(255, 255, 255, 0.75)');

    for (const c of this.clouds) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(c.scale, c.scale);
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.arc(22, -8, 28, 0, Math.PI * 2);
      ctx.arc(48, 0, 20, 0, Math.PI * 2);
      ctx.arc(25, 10, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawWater(ctx, loc) {
    let waterGradient = ctx.createLinearGradient(0, this.waterY, 0, this.height);

    if (loc === 'danau') {
      waterGradient.addColorStop(0, '#0284c7');
      waterGradient.addColorStop(0.4, '#0369a1');
      waterGradient.addColorStop(1, '#082f49');
    } else if (loc === 'sungai') {
      waterGradient.addColorStop(0, '#0d9488');
      waterGradient.addColorStop(0.4, '#0f766e');
      waterGradient.addColorStop(1, '#042f2e');
    } else if (loc === 'rawa') {
      waterGradient.addColorStop(0, '#581c87');
      waterGradient.addColorStop(0.4, '#3b0764');
      waterGradient.addColorStop(1, '#170326');
    } else if (loc === 'palung') {
      waterGradient.addColorStop(0, '#030712');
      waterGradient.addColorStop(0.35, '#02163b');
      waterGradient.addColorStop(1, '#000814');
    } else {
      // laut
      waterGradient.addColorStop(0, '#0284c7');
      waterGradient.addColorStop(0.35, '#1d4ed8');
      waterGradient.addColorStop(1, '#0f172a');
    }

    ctx.fillStyle = waterGradient;
    ctx.fillRect(0, this.waterY, this.width, this.height - this.waterY);

    // Waves on surface
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, this.waterY);
    for (let x = 0; x <= this.width; x += 30) {
      const yWave = this.waterY + Math.sin(x * 0.02 + this.time * 2.5) * 3.5;
      ctx.lineTo(x, yWave);
    }
    ctx.lineTo(this.width, this.waterY + 12);
    ctx.lineTo(0, this.waterY + 12);
    ctx.closePath();
    ctx.fill();

    // Seaweed swaying
    ctx.strokeStyle = loc === 'palung' ? 'rgba(56, 189, 248, 0.25)' : 'rgba(34, 197, 94, 0.35)';
    ctx.lineWidth = 4;
    for (let x = this.width * 0.28; x < this.width; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, this.height);
      const sway = Math.sin(this.time * 1.5 + x) * 16;
      ctx.quadraticCurveTo(x + sway, this.height - 40, x + sway * 0.5, this.height - 85);
      ctx.stroke();
    }
  }

  drawFishermanAndBoat(ctx) {
    const boatX = this.width * 0.16;
    const boatY = this.waterY - 8;
    const bob = Math.sin(this.time * 2.2) * 3;

    ctx.save();
    ctx.translate(boatX, boatY + bob);

    // 1. Wooden Traditional Boat
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.moveTo(-65, -8);
    ctx.quadraticCurveTo(0, 32, 75, -8);
    ctx.lineTo(65, 0);
    ctx.quadraticCurveTo(0, 24, -55, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Boat Planks Detail
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-50, 4);
    ctx.quadraticCurveTo(0, 18, 55, 4);
    ctx.stroke();

    // 2. Fisherman Character
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.roundRect(-10, -38, 22, 32, 6);
    ctx.fill();

    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.arc(2, -26, 6, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = '#fed7aa';
    ctx.beginPath();
    ctx.arc(0, -48, 12, 0, Math.PI * 2);
    ctx.fill();

    // Caping / Hat
    ctx.fillStyle = '#ca8a04';
    ctx.beginPath();
    ctx.moveTo(-24, -48);
    ctx.lineTo(0, -68);
    ctx.lineTo(24, -48);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#a16207';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3. Glowing Lantern on Boat Prow (Dusk & Night)
    if (this.timeOfDay === 'night' || this.timeOfDay === 'dusk') {
      ctx.save();
      ctx.translate(68, -12);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.strokeRect(-4, -14, 8, 14);

      // Lantern glow
      ctx.fillStyle = '#fde047';
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 18;
      ctx.fillRect(-3, -12, 6, 10);
      ctx.restore();
    }

    ctx.restore();
  }

  drawRodAndLine(ctx) {
    const boatX = this.width * 0.16;
    const boatY = this.waterY - 8 + Math.sin(this.time * 2.2) * 3;

    const rodHandX = boatX + 12;
    const rodHandY = boatY - 26;

    let rodTipX = boatX + 75;
    let rodTipY = boatY - 65;

    if (this.state === 'REELING') {
      const bend = (this.tension / 100) * 25;
      rodTipX += bend * 0.4;
      rodTipY += bend;
    } else if (this.state === 'AIMING') {
      rodTipX -= (this.power / 100) * 15;
      rodTipY += (this.power / 100) * 10;
    }

    // 1. Fishing Rod
    const rodObj = window.shopManager.getRod();
    ctx.strokeStyle = rodObj.id === 'kris' ? '#a855f7' :
                     (rodObj.id === 'dragon' ? '#f59e0b' : (rodObj.id === 'carbon' ? '#334155' : '#854d0e'));
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rodHandX, rodHandY);
    ctx.quadraticCurveTo(rodHandX + 35, rodHandY - 45, rodTipX, rodTipY);
    ctx.stroke();

    // 2. Fishing Line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(rodTipX, rodTipY);

    if (this.state === 'IDLE') {
      ctx.quadraticCurveTo(rodTipX + 10, this.bobber.y, this.bobber.x, this.bobber.y);
    } else if (this.state === 'REELING') {
      const vibe = Math.sin(this.time * 30) * (this.tension > 70 ? 2 : 0.8);
      ctx.lineTo(this.bobber.x, this.bobber.y + vibe);
    } else {
      const midX = (rodTipX + this.bobber.x) / 2;
      const sag = Math.max(0, 30 - (this.tension || 0) * 0.3);
      ctx.quadraticCurveTo(midX, Math.max(rodTipY, this.bobber.y) + sag, this.bobber.x, this.bobber.y);
    }
    ctx.stroke();

    // 3. Bobber
    ctx.save();
    ctx.translate(this.bobber.x, this.bobber.y);

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(0, -6, 7, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, -6, 7, 0, Math.PI);
    ctx.fill();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(0, 0);
    ctx.stroke();

    ctx.restore();
  }

  drawLightingOverlay(ctx) {
    if (this.timeOfDay === 'night') {
      ctx.fillStyle = 'rgba(11, 19, 43, 0.38)';
      ctx.fillRect(0, 0, this.width, this.height);
    } else if (this.timeOfDay === 'dusk') {
      ctx.fillStyle = 'rgba(249, 115, 22, 0.12)';
      ctx.fillRect(0, 0, this.width, this.height);
    }
  }

  // --- AQUARIUM RENDERING ---
  renderAquarium() {
    if (!this.aquariumCtx) return;
    const actx = this.aquariumCtx;
    const aw = this.aquariumCanvas.width;
    const ah = this.aquariumCanvas.height;

    actx.clearRect(0, 0, aw, ah);

    // Deep Aqua Gradient Background
    const aquaGrad = actx.createLinearGradient(0, 0, 0, ah);
    aquaGrad.addColorStop(0, '#0284c7');
    aquaGrad.addColorStop(0.6, '#0369a1');
    aquaGrad.addColorStop(1, '#082f49');
    actx.fillStyle = aquaGrad;
    actx.fillRect(0, 0, aw, ah);

    // Gravel bottom
    actx.fillStyle = '#fde047';
    actx.fillRect(0, ah - 25, aw, 25);
    actx.fillStyle = '#ca8a04';
    for (let x = 10; x < aw; x += 18) {
      actx.beginPath();
      actx.arc(x, ah - 12, 6, 0, Math.PI * 2);
      actx.fill();
    }

    // Aquarium plants
    actx.strokeStyle = '#22c55e';
    actx.lineWidth = 4;
    for (let x = 40; x < aw; x += 110) {
      actx.beginPath();
      actx.moveTo(x, ah - 25);
      const sway = Math.sin(this.time * 2 + x) * 14;
      actx.quadraticCurveTo(x + sway, ah - 90, x + sway * 0.5, ah - 140);
      actx.stroke();
    }

    // Render swimming collection fish
    for (const af of this.aquariumFishList) {
      af.x += af.speed;
      af.y += Math.sin(this.time * 2 + af.bobOffset) * 0.4;
      if (af.speed > 0 && af.x > aw - 40) af.speed = -Math.abs(af.speed);
      if (af.speed < 0 && af.x < 40) af.speed = Math.abs(af.speed);

      drawFishSprite(actx, af.fish, af.x, af.y, af.size, af.speed < 0, this.time);
    }
  }

  // --- UI & HUD UPDATE ---
  updateHUD() {
    const sm = window.shopManager;
    this.dom.coinDisplay.textContent = sm.coins;
    const bait = sm.getBait();
    const rod = sm.getRod();
    const loc = sm.getLocation();

    const baitCount = sm.baitInventory[bait.id] || 0;
    this.dom.baitName.textContent = bait.name.split(' ')[0];
    this.dom.baitCount.textContent = `x${baitCount}`;
    this.dom.rodName.textContent = rod.name;
    this.dom.locationName.textContent = loc.name;

    // Show/hide Emergency Dig Bait button if bait is 0
    if (baitCount <= 0) {
      this.dom.btnDigBait.classList.remove('hidden');
    } else {
      this.dom.btnDigBait.classList.add('hidden');
    }

    // Time & Weather Badge
    const timeLabels = { 'morning': '🌅 Pagi', 'day': '☀️ Siang', 'dusk': '🌇 Sore', 'night': '🌙 Malam' };
    const weatherIcons = { 'clear': '', 'rain': ' 🌧️', 'fog': ' 🌫️' };
    this.dom.timeBadge.textContent = `${timeLabels[this.timeOfDay] || '☀️'}${weatherIcons[this.weather] || ''}`;

    // Level & XP Bar
    this.dom.levelNum.textContent = `Lv. ${sm.level}`;
    this.dom.levelTitle.textContent = sm.getLevelTitle();
    const curXp = sm.xp;
    const reqXp = sm.getXpRequired();
    const xpPercent = Math.min(100, Math.round((curXp / reqXp) * 100));
    this.dom.xpBar.style.width = `${xpPercent}%`;
  }

  // --- SHOP MODAL ---
  openShopModal(tab = 'rods') {
    this.renderShopTab(tab);
    this.dom.modalShop.classList.remove('hidden');

    const tabBtns = this.dom.modalShop.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
      btn.onclick = () => {
        window.soundManager.playClick();
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderShopTab(btn.dataset.tab);
      };
    });
  }

  closeShopModal() {
    window.soundManager.playClick();
    this.dom.modalShop.classList.add('hidden');
    this.updateHUD();
  }

  renderShopTab(tab) {
    const container = this.dom.shopTabContent;
    container.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'shop-grid';

    if (tab === 'rods') {
      RODS_CATALOG.forEach(rod => {
        const isOwned = window.shopManager.ownedRods.includes(rod.id);
        const isEquipped = window.shopManager.equippedRod === rod.id;
        const canBuy = window.shopManager.coins >= rod.price;

        const item = document.createElement('div');
        item.className = `shop-item ${isEquipped ? 'equipped' : ''}`;
        item.innerHTML = `
          <div class="item-left">
            <div class="item-icon">${rod.icon}</div>
            <div>
              <div class="item-name">${rod.name}</div>
              <div class="item-desc">${rod.desc}</div>
              <div class="item-stats">⚡ Daya Tarik: ${rod.power}x &bull; 🛡️ Kuat Senar: ${rod.tensionCap}</div>
            </div>
          </div>
          <div>
            ${isEquipped ? '<span class="badge-equipped">Terpasang</span>' :
              isOwned ? `<button class="btn-equip" data-id="${rod.id}">Pakai</button>` :
              `<button class="btn-buy" data-id="${rod.id}" ${canBuy ? '' : 'disabled'}>Beli ${rod.price} 🪙</button>`}
          </div>
        `;
        grid.appendChild(item);
      });

      grid.querySelectorAll('.btn-buy').forEach(btn => {
        btn.onclick = () => {
          if (window.shopManager.buyRod(btn.dataset.id)) {
            window.soundManager.playClick();
            this.updateHUD();
            this.renderShopTab('rods');
          }
        };
      });
      grid.querySelectorAll('.btn-equip').forEach(btn => {
        btn.onclick = () => {
          if (window.shopManager.equipRod(btn.dataset.id)) {
            window.soundManager.playClick();
            this.updateHUD();
            this.renderShopTab('rods');
          }
        };
      });
    } else if (tab === 'baits') {
      BAITS_CATALOG.forEach(bait => {
        const count = window.shopManager.baitInventory[bait.id] || 0;
        const isEquipped = window.shopManager.equippedBait === bait.id;
        const canBuy = window.shopManager.coins >= bait.price;

        const item = document.createElement('div');
        item.className = `shop-item ${isEquipped ? 'equipped' : ''}`;
        item.innerHTML = `
          <div class="item-left">
            <div class="item-icon">${bait.icon}</div>
            <div>
              <div class="item-name">${bait.name} <span class="badge">x${count}</span></div>
              <div class="item-desc">${bait.desc}</div>
              <div class="item-stats">⭐ Kualitas Umpan: Tier ${bait.bonusTier}</div>
            </div>
          </div>
          <div style="display:flex; gap:6px;">
            ${count > 0 && !isEquipped ? `<button class="btn-equip" data-id="${bait.id}">Pakai</button>` : ''}
            ${isEquipped ? '<span class="badge-equipped">Aktif</span>' : ''}
            <button class="btn-buy" data-id="${bait.id}" ${canBuy ? '' : 'disabled'}>+${bait.amount} (${bait.price}🪙)</button>
          </div>
        `;
        grid.appendChild(item);
      });

      grid.querySelectorAll('.btn-buy').forEach(btn => {
        btn.onclick = () => {
          if (window.shopManager.buyBait(btn.dataset.id)) {
            window.soundManager.playClick();
            this.updateHUD();
            this.renderShopTab('baits');
          }
        };
      });
      grid.querySelectorAll('.btn-equip').forEach(btn => {
        btn.onclick = () => {
          if (window.shopManager.equipBait(btn.dataset.id)) {
            window.soundManager.playClick();
            this.updateHUD();
            this.renderShopTab('baits');
          }
        };
      });
    } else if (tab === 'spots') {
      LOCATIONS_CATALOG.forEach(loc => {
        const isUnlocked = window.shopManager.unlockedLocations.includes(loc.id);
        const isCurrent = window.shopManager.currentLocation === loc.id;
        const canUnlock = window.shopManager.coins >= loc.price && window.shopManager.totalCatches >= loc.reqCatches;

        const item = document.createElement('div');
        item.className = `shop-item ${isCurrent ? 'equipped' : ''}`;
        item.innerHTML = `
          <div class="item-left">
            <div class="item-icon">${loc.icon}</div>
            <div>
              <div class="item-name">${loc.name}</div>
              <div class="item-desc">${loc.desc}</div>
              <div class="item-stats">${!isUnlocked ? `Syarat: ${loc.reqCatches} Ikan ditangkap &bull; Biaya: ${loc.price}🪙` : 'Sudah Terbuka!'}</div>
            </div>
          </div>
          <div>
            ${isCurrent ? '<span class="badge-equipped">Lokasi Saat Ini</span>' :
              isUnlocked ? `<button class="btn-equip" data-id="${loc.id}">Kunjungi</button>` :
              `<button class="btn-buy" data-id="${loc.id}" ${canUnlock ? '' : 'disabled'}>Buka (${loc.price}🪙)</button>`}
          </div>
        `;
        grid.appendChild(item);
      });

      grid.querySelectorAll('.btn-buy').forEach(btn => {
        btn.onclick = () => {
          if (window.shopManager.unlockLocation(btn.dataset.id)) {
            window.soundManager.playClick();
            this.initEnvironment();
            this.updateHUD();
            this.renderShopTab('spots');
          }
        };
      });
      grid.querySelectorAll('.btn-equip').forEach(btn => {
        btn.onclick = () => {
          if (window.shopManager.switchLocation(btn.dataset.id)) {
            window.soundManager.playClick();
            this.initEnvironment();
            this.updateHUD();
            this.renderShopTab('spots');
          }
        };
      });
    }

    container.appendChild(grid);
  }

  // --- FISHDEX MODAL ---
  openDexModal() {
    const grid = this.dom.dexGrid;
    grid.innerHTML = '';

    const dex = window.shopManager.dexRecords;
    const totalFish = FISH_DATABASE.length;
    let caughtCount = 0;

    FISH_DATABASE.forEach(fish => {
      const rec = dex[fish.id];
      const isCaught = !!rec;
      if (isCaught) caughtCount++;

      const card = document.createElement('div');
      card.className = `dex-card-item ${isCaught ? '' : 'unknown'}`;

      const canvas = document.createElement('canvas');
      canvas.width = 90;
      canvas.height = 55;
      const cctx = canvas.getContext('2d');

      if (isCaught) {
        drawFishSprite(cctx, fish, 45, 27, 45, true, 0);
      } else {
        cctx.fillStyle = '#475569';
        cctx.fillRect(15, 20, 60, 15);
      }

      card.innerHTML = `
        <div class="dex-thumb-wrap"></div>
        <div class="dex-name">${isCaught ? fish.name : '???'}</div>
        <div class="dex-record">
          ${isCaught ? `Tertangkap: <strong>${rec.count}x</strong><br>Terberat: <strong>${rec.maxWeight}kg</strong>` : `Habitat: ${fish.habitat.toUpperCase()}`}
        </div>
      `;

      card.querySelector('.dex-thumb-wrap').appendChild(canvas);
      grid.appendChild(card);
    });

    this.dom.dexCount.textContent = `${caughtCount} / ${totalFish}`;
    this.dom.dexProgress.style.width = `${(caughtCount / totalFish) * 100}%`;
    this.dom.modalDex.classList.remove('hidden');
  }

  closeDexModal() {
    window.soundManager.playClick();
    this.dom.modalDex.classList.add('hidden');
  }

  // --- QUESTS / SAYEMBARA MODAL ---
  openQuestsModal() {
    const list = this.dom.questsList;
    list.innerHTML = '';

    window.shopManager.quests.forEach(q => {
      const card = document.createElement('div');
      card.className = `quest-card ${q.completed ? 'completed' : ''}`;
      const percent = Math.min(100, Math.round((q.progress / q.target) * 100));

      card.innerHTML = `
        <div class="quest-info">
          <h4>${q.title}</h4>
          <p>${q.desc}</p>
          <div class="quest-bar-wrap">
            <div class="quest-bar-fill" style="width: ${percent}%;"></div>
          </div>
          <span class="quest-progress-text">${q.progress} / ${q.target}</span>
        </div>
        <div class="quest-actions">
          <div class="quest-rewards">+${q.rewardCoins} 🪙 &bull; +${q.rewardXp} XP</div>
          ${q.claimed ? '<span class="badge-claimed">Sudah Diklaim</span>' :
            (q.completed ? `<button class="btn-claim-quest" data-id="${q.id}">Klaim Hadiah!</button>` :
            '<span class="badge-in-progress">Sedang Berjalan</span>')}
        </div>
      `;
      list.appendChild(card);
    });

    list.querySelectorAll('.btn-claim-quest').forEach(btn => {
      btn.onclick = () => {
        const res = window.shopManager.claimQuest(btn.dataset.id);
        if (res) {
          window.soundManager.playCatchFanfare('Biasa');
          this.particles.addConfetti(this.width * 0.5, this.height * 0.4, 30);
          this.updateHUD();
          this.openQuestsModal();
        }
      };
    });

    this.dom.modalQuests.classList.remove('hidden');
  }

  // --- AQUARIUM MODAL ---
  openAquariumModal() {
    this.isAquariumOpen = true;
    this.dom.aquariumCoinsText.textContent = `${window.shopManager.aquariumCoins} 🪙`;

    // Populate aquarium with caught fish
    this.aquariumFishList = [];
    const dex = window.shopManager.dexRecords;
    const caughtIds = Object.keys(dex);

    if (caughtIds.length === 0) {
      // Put a friendly wader fish preview if none caught
      this.aquariumFishList.push({
        fish: FISH_DATABASE[0],
        x: 100,
        y: 120,
        speed: 0.8,
        size: 55,
        bobOffset: 0
      });
    } else {
      caughtIds.slice(0, 10).forEach((id, idx) => {
        const f = FISH_DATABASE.find(item => item.id === id);
        if (f) {
          this.aquariumFishList.push({
            fish: f,
            x: 80 + idx * 65,
            y: 80 + (idx % 3) * 55,
            speed: (0.4 + Math.random() * 0.7) * (Math.random() > 0.5 ? 1 : -1),
            size: 45 + Math.random() * 20,
            bobOffset: Math.random() * Math.PI * 2
          });
        }
      });
    }

    this.dom.modalAquarium.classList.remove('hidden');
  }

  closeAquariumModal() {
    this.isAquariumOpen = false;
    this.dom.modalAquarium.classList.add('hidden');
  }

  // --- ACHIEVEMENTS MODAL ---
  openAchieveModal() {
    const grid = this.dom.achieveGrid;
    grid.innerHTML = '';

    ACHIEVEMENTS_DATA.forEach(ach => {
      const isUnlocked = ach.req(window.shopManager);
      const isClaimed = window.shopManager.claimedAchievements.includes(ach.id);

      const card = document.createElement('div');
      card.className = `achieve-card ${isUnlocked ? 'unlocked' : ''} ${isClaimed ? 'claimed' : ''}`;
      card.innerHTML = `
        <div class="achieve-icon">${ach.icon}</div>
        <div class="achieve-details">
          <h4>${ach.name}</h4>
          <p>${ach.desc}</p>
          <span class="achieve-reward">+${ach.reward} 🪙</span>
        </div>
        <div class="achieve-status">
          ${isClaimed ? '<span class="badge-claimed">Tercapai</span>' :
            (isUnlocked ? `<button class="btn-claim-achieve" data-id="${ach.id}">Klaim 🪙</button>` :
            '<span class="badge-locked">Terkunci</span>')}
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.btn-claim-achieve').forEach(btn => {
      btn.onclick = () => {
        const ach = window.shopManager.claimAchievement(btn.dataset.id);
        if (ach) {
          window.soundManager.playCatchFanfare('Biasa');
          this.particles.addConfetti(this.width * 0.5, this.height * 0.4, 35);
          this.updateHUD();
          this.openAchieveModal();
        }
      };
    });

    this.dom.modalAchieve.classList.remove('hidden');
  }
}

// Start game when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
  window.game = new FishingGame();
});
