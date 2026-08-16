/* ==========================================================================
   RAGEBAIT GAME - FAIL-SAFE 60 FPS CANVAS GAME ENGINE
   ========================================================================== */

/* --------------------------------------------------------------------------
   35 HAND-TUNED LEVEL CONFIGS
   Each level defines: display name, difficulty tier, whether it's a dense
   "checkpoint" wave, obstacle spawn interval (lower = faster spawns),
   a global obstacle speed multiplier, and a weighted mix of obstacle types
   that can appear ('meteor', 'skull', 'laser', 'swarm').
   -------------------------------------------------------------------------- */

const LEVELS = [
  { level: 1, name: 'Skibidi Start', tier: 'Warm-Up Rage', checkpoint: false, spawnRate: 52.0, speedMult: 1.0, weights: { meteor: 40 } },
  { level: 2, name: 'Ohio Onset', tier: 'Warm-Up Rage', checkpoint: false, spawnRate: 50.0, speedMult: 1.038, weights: { meteor: 40 } },
  { level: 3, name: 'Gyatt Check', tier: 'Warm-Up Rage', checkpoint: false, spawnRate: 48.0, speedMult: 1.075, weights: { meteor: 40 } },
  { level: 4, name: 'Rizz Rejection', tier: 'Warm-Up Rage', checkpoint: false, spawnRate: 46.0, speedMult: 1.112, weights: { meteor: 40 } },
  { level: 5, name: 'CHECKPOINT: Sigma Skull Storm', tier: 'Warm-Up Rage', checkpoint: true, spawnRate: 34.3, speedMult: 1.242, weights: { meteor: 40 } },
  { level: 6, name: 'Fanum Tax Frenzy', tier: 'Sigma Struggle', checkpoint: false, spawnRate: 44.0, speedMult: 1.15, weights: { meteor: 40, skull: 28 } },
  { level: 7, name: 'Mewing Meteor Rain', tier: 'Sigma Struggle', checkpoint: false, spawnRate: 42.0, speedMult: 1.188, weights: { meteor: 40, skull: 28 } },
  { level: 8, name: 'NPC Energy Field', tier: 'Sigma Struggle', checkpoint: false, spawnRate: 40.0, speedMult: 1.225, weights: { meteor: 40, skull: 28 } },
  { level: 9, name: 'Sussy Laser Sweep', tier: 'Sigma Struggle', checkpoint: false, spawnRate: 38.0, speedMult: 1.262, weights: { meteor: 40, skull: 28 } },
  { level: 10, name: 'CHECKPOINT: Baka Overload', tier: 'Sigma Struggle', checkpoint: true, spawnRate: 28.1, speedMult: 1.404, weights: { meteor: 50, skull: 50 } },
  { level: 11, name: 'Brainrot Breach', tier: 'NPC Nightmare', checkpoint: false, spawnRate: 36.0, speedMult: 1.3, weights: { meteor: 40, skull: 28, laser: 20 } },
  { level: 12, name: 'Skull Emoji Stampede', tier: 'NPC Nightmare', checkpoint: false, spawnRate: 34.5, speedMult: 1.337, weights: { meteor: 40, skull: 28, laser: 20 } },
  { level: 13, name: 'Griddy Under Fire', tier: 'NPC Nightmare', checkpoint: false, spawnRate: 33.0, speedMult: 1.375, weights: { meteor: 40, skull: 28, laser: 20 } },
  { level: 14, name: 'Only In Ohio', tier: 'NPC Nightmare', checkpoint: false, spawnRate: 31.5, speedMult: 1.413, weights: { meteor: 40, skull: 28, laser: 20 } },
  { level: 15, name: 'CHECKPOINT: Delulu Deadzone', tier: 'NPC Nightmare', checkpoint: true, spawnRate: 23.4, speedMult: 1.566, weights: { meteor: 33, skull: 33, laser: 33 } },
  { level: 16, name: 'Sigma Grindset Gauntlet', tier: 'Ohio Chaos', checkpoint: false, spawnRate: 30.0, speedMult: 1.45, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 17, name: 'Zesty Zigzag Zone', tier: 'Ohio Chaos', checkpoint: false, spawnRate: 28.8, speedMult: 1.482, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 18, name: 'Yeet or Be Yeeted', tier: 'Ohio Chaos', checkpoint: false, spawnRate: 27.5, speedMult: 1.515, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 19, name: 'Cap or No Cap Corridor', tier: 'Ohio Chaos', checkpoint: false, spawnRate: 26.2, speedMult: 1.548, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 20, name: 'CHECKPOINT: Rizzler\'s Reckoning', tier: 'Ohio Chaos', checkpoint: true, spawnRate: 19.5, speedMult: 1.706, weights: { meteor: 25, skull: 25, laser: 25, swarm: 25 } },
  { level: 21, name: 'Beta Male Blitz', tier: 'Gyatt Gauntlet', checkpoint: false, spawnRate: 25.0, speedMult: 1.58, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 22, name: 'Gigachad Gate', tier: 'Gyatt Gauntlet', checkpoint: false, spawnRate: 24.0, speedMult: 1.615, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 23, name: 'Sus Skull Swarm', tier: 'Gyatt Gauntlet', checkpoint: false, spawnRate: 23.0, speedMult: 1.65, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 24, name: 'Aura Farming Arena', tier: 'Gyatt Gauntlet', checkpoint: false, spawnRate: 22.0, speedMult: 1.685, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 25, name: 'CHECKPOINT: Mogging Meteor Wall', tier: 'Gyatt Gauntlet', checkpoint: true, spawnRate: 16.4, speedMult: 1.858, weights: { meteor: 25, skull: 25, laser: 25, swarm: 25 } },
  { level: 26, name: 'Fanum Tax Evasion', tier: 'Fanum Tax Frenzy', checkpoint: false, spawnRate: 21.0, speedMult: 1.72, weights: { skull: 40, laser: 28, swarm: 20 } },
  { level: 27, name: 'Skull Emoji Blizzard', tier: 'Fanum Tax Frenzy', checkpoint: false, spawnRate: 20.2, speedMult: 1.76, weights: { skull: 40, laser: 28, swarm: 20 } },
  { level: 28, name: 'NPC Uprising', tier: 'Fanum Tax Frenzy', checkpoint: false, spawnRate: 19.5, speedMult: 1.8, weights: { skull: 40, laser: 28, swarm: 20 } },
  { level: 29, name: 'Ratio\'d Runway', tier: 'Fanum Tax Frenzy', checkpoint: false, spawnRate: 18.8, speedMult: 1.84, weights: { skull: 40, laser: 28, swarm: 20 } },
  { level: 30, name: 'CHECKPOINT: Terminally Online Trial', tier: 'Fanum Tax Frenzy', checkpoint: true, spawnRate: 14.0, speedMult: 2.03, weights: { skull: 33, laser: 33, swarm: 33 } },
  { level: 31, name: 'Goon Cave Gauntlet', tier: 'Rage Ascension', checkpoint: false, spawnRate: 18.0, speedMult: 1.88, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 32, name: 'Sigma Male Skyline', tier: 'Rage Ascension', checkpoint: false, spawnRate: 17.0, speedMult: 1.935, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 33, name: 'Baby Gronk Blitz', tier: 'Rage Ascension', checkpoint: false, spawnRate: 16.0, speedMult: 1.99, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 34, name: 'Kai Cenat Chaos', tier: 'Rage Ascension', checkpoint: false, spawnRate: 15.0, speedMult: 2.045, weights: { meteor: 40, skull: 28, laser: 20, swarm: 12 } },
  { level: 35, name: 'FINAL BOSS: Total RageBait Meltdown', tier: 'Rage Ascension', checkpoint: true, spawnRate: 11, speedMult: 2.3, weights: { meteor: 25, skull: 25, laser: 25, swarm: 25 } },
];


class GameEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) {
      console.error("Canvas element not found:", canvasId);
      return;
    }
    this.ctx = this.canvas.getContext('2d');
    
    // Internal Logical Resolution
    this.width = 800;
    this.height = 600;
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    // Game States: 'MENU', 'PLAYING', 'PAUSED', 'GAMEOVER', 'VICTORY'
    this.state = 'MENU';

    // Current Level Setup
    this.currentLevel = 1;
    this.levelConfig = LEVELS[0];
    this.levelTimeLeft = 60;
    this.levelTimerInterval = null;

    // Player State
    this.player = {
      x: 400,
      y: 450,
      radius: 20,
      speed: 7,
      shieldActive: false,
      shieldTimer: 0,
      color: '#00f0ff'
    };

    // Score & Stats
    this.score = 0;
    this.coinsCollected = 0;

    // Input States
    this.keys = {};

    // Entity Lists
    this.obstacles = [];
    this.collectibles = [];
    this.particles = [];
    this.floatingTexts = [];

    // Spawner Timers
    this.lastObstacleSpawn = 0;
    this.lastCollectibleSpawn = 0;

    this.initInputs();
  }

  initInputs() {
    // Keyboard inputs
    window.addEventListener('keydown', (e) => {
      this.keys[e.key] = true;
      
      // If on MENU state, any action key starts the game immediately!
      if (this.state === 'MENU' && [' ', 'Enter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
        this.startLevel(GameStorage.getUnlockedLevel());
      }

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key] = false;
    });

    // Canvas Click / Mouse Down to Start & Move
    const handleCanvasClick = (e) => {
      if (this.state === 'MENU') {
        this.startLevel(GameStorage.getUnlockedLevel());
        return;
      }
      if (this.state === 'PLAYING' && e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.width / rect.width;
        const scaleY = this.height / rect.height;
        this.player.x = (e.clientX - rect.left) * scaleX;
        this.player.y = (e.clientY - rect.top) * scaleY;
      }
    };

    this.canvas.addEventListener('click', handleCanvasClick);
    this.canvas.addEventListener('mousedown', handleCanvasClick);

    // Mouse Move while dragging
    this.canvas.addEventListener('mousemove', (e) => {
      if (this.state === 'PLAYING' && e.buttons === 1) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.width / rect.width;
        const scaleY = this.height / rect.height;
        this.player.x = (e.clientX - rect.left) * scaleX;
        this.player.y = (e.clientY - rect.top) * scaleY;
      }
    });

    // Touch controls for mobile
    this.canvas.addEventListener('touchstart', (e) => {
      if (this.state === 'MENU') {
        this.startLevel(GameStorage.getUnlockedLevel());
      }
    });

    this.canvas.addEventListener('touchmove', (e) => {
      if (this.state === 'MENU') {
        this.startLevel(GameStorage.getUnlockedLevel());
      }
      if (this.state !== 'PLAYING') return;
      e.preventDefault();
      const touch = e.touches[0];
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.width / rect.width;
      const scaleY = this.height / rect.height;
      
      this.player.x = (touch.clientX - rect.left) * scaleX;
      this.player.y = (touch.clientY - rect.top) * scaleY;
    });
  }

  // Start a Level (1 to 35)
  startLevel(levelNum) {
    try {
      SoundEngine.init();
      SoundEngine.resume();
    } catch (e) {}

    this.currentLevel = levelNum || 1;
    this.levelConfig = LEVELS[this.currentLevel - 1] || LEVELS[LEVELS.length - 1];
    this.levelTimeLeft = 60;
    this.state = 'PLAYING';
    this.lastObstacleSpawn = 0;
    this.lastCollectibleSpawn = 0;

    // Reset Player Position & Shield
    this.player.x = this.width / 2;
    this.player.y = this.height - 100;
    this.player.shieldActive = true;
    this.player.shieldTimer = 180; // 3 sec invincibility shield on spawn

    // Clear Entities
    this.obstacles = [];
    this.collectibles = [];
    this.particles = [];

    // Update HUD Text
    const hudLvl = document.getElementById('hudLevel');
    const hudTimer = document.getElementById('hudTimer');
    const timerBar = document.getElementById('timerBar');

    if (hudLvl) hudLvl.innerText = `LV ${this.currentLevel} — ${this.levelConfig.name.replace('CHECKPOINT: ', '').replace('FINAL BOSS: ', '')}`;
    if (hudTimer) hudTimer.innerText = `60s`;
    if (timerBar) timerBar.style.width = '100%';

    // Flash a level-intro banner (name + tier) at the start of each level
    this.createFloatingText(this.levelConfig.name, this.width / 2 - 60, this.height / 2, this.levelConfig.checkpoint ? '#ff0055' : '#ffe600');

    // Start 60s Level Countdown
    if (this.levelTimerInterval) clearInterval(this.levelTimerInterval);
    this.levelTimerInterval = setInterval(() => {
      if (this.state === 'PLAYING') {
        this.levelTimeLeft -= 1;
        if (hudTimer) hudTimer.innerText = `${this.levelTimeLeft}s`;
        if (timerBar) timerBar.style.width = `${(this.levelTimeLeft / 60) * 100}%`;

        if (this.levelTimeLeft <= 0) {
          this.handleLevelVictory();
        }
      }
    }, 1000);
  }

  // Main 60 FPS Game Loop
  loop() {
    try {
      this.update();
      this.render();
    } catch (e) {
      console.error("Game loop error:", e);
    }
    requestAnimationFrame(() => this.loop());
  }

  update() {
    if (this.state !== 'PLAYING') return;

    // 1. Move Player via WASD / Arrow Keys
    let moveX = 0, moveY = 0;
    if (this.keys['ArrowLeft'] || this.keys['a'] || this.keys['A']) moveX -= 1;
    if (this.keys['ArrowRight'] || this.keys['d'] || this.keys['D']) moveX += 1;
    if (this.keys['ArrowUp'] || this.keys['w'] || this.keys['W']) moveY -= 1;
    if (this.keys['ArrowDown'] || this.keys['s'] || this.keys['S']) moveY += 1;

    if (moveX !== 0 && moveY !== 0) {
      moveX *= 0.7071;
      moveY *= 0.7071;
    }

    this.player.x += moveX * this.player.speed;
    this.player.y += moveY * this.player.speed;

    // Keep Player inside canvas bounds
    this.player.x = Math.max(this.player.radius, Math.min(this.width - this.player.radius, this.player.x));
    this.player.y = Math.max(this.player.radius, Math.min(this.height - this.player.radius, this.player.y));

    // Shield Timer
    if (this.player.shieldTimer > 0) {
      this.player.shieldTimer -= 1;
      if (this.player.shieldTimer <= 0) this.player.shieldActive = false;
    }

    // 2. Spawn Obstacles based on this level's hand-tuned config
    const cfg = this.levelConfig;
    this.lastObstacleSpawn += 1;
    if (this.lastObstacleSpawn > cfg.spawnRate) {
      this.lastObstacleSpawn = 0;
      this.spawnObstacle();
    }

    // 3. Spawn Collectibles (checkpoint levels hide bait a little longer)
    const collectibleRate = cfg.checkpoint ? 95 : 80;
    this.lastCollectibleSpawn += 1;
    if (this.lastCollectibleSpawn > collectibleRate) {
      this.lastCollectibleSpawn = 0;
      this.spawnCollectible();
    }

    // 4. Update Obstacles
    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const obs = this.obstacles[i];
      obs.x += obs.vx;
      obs.y += obs.vy;

      // Homing skulls (higher-tier levels track more aggressively)
      if (obs.type === 'skull') {
        const homingStrength = 0.045 * this.levelConfig.speedMult;
        const dx = this.player.x - obs.x;
        const dy = this.player.y - obs.y;
        obs.vx += (dx > 0 ? homingStrength : -homingStrength);
        obs.vy += (dy > 0 ? homingStrength : -homingStrength);
      }

      // Check Collision with Player
      const dist = Math.hypot(this.player.x - obs.x, this.player.y - obs.y);
      if (dist < this.player.radius + obs.radius) {
        if (this.player.shieldActive) {
          // Destroy obstacle if shield active
          this.createExplosion(obs.x, obs.y, '#00f0ff');
          this.obstacles.splice(i, 1);
          SoundEngine.playHit();
          continue;
        } else {
          // Player Hit -> Game Over
          this.handlePlayerDeath();
          return;
        }
      }

      // Remove out of bounds
      if (obs.y > this.height + 50 || obs.x < -50 || obs.x > this.width + 50) {
        this.obstacles.splice(i, 1);
      }
    }

    // 5. Update Collectibles
    for (let i = this.collectibles.length - 1; i >= 0; i--) {
      const item = this.collectibles[i];
      item.y += 2.5;

      const dist = Math.hypot(this.player.x - item.x, this.player.y - item.y);
      if (dist < this.player.radius + item.radius) {
        this.score += item.points;
        this.coinsCollected += 1;
        
        const hudScore = document.getElementById('hudScore');
        const hudCoins = document.getElementById('hudCoins');
        if (hudScore) hudScore.innerText = this.score;
        if (hudCoins) hudCoins.innerText = this.coinsCollected;
        
        SoundEngine.playCoin();
        this.createFloatingText(`+${item.points}`, item.x, item.y, '#39ff14');
        this.collectibles.splice(i, 1);
      } else if (item.y > this.height + 50) {
        this.collectibles.splice(i, 1);
      }
    }

    // 6. Update Particles & Floating Text
    this.particles.forEach((p, idx) => {
      p.x += p.vx; p.y += p.vy; p.alpha -= 0.02;
      if (p.alpha <= 0) this.particles.splice(idx, 1);
    });

    this.floatingTexts.forEach((ft, idx) => {
      ft.y -= 1; ft.alpha -= 0.02;
      if (ft.alpha <= 0) this.floatingTexts.splice(idx, 1);
    });
  }

  // Weighted-random pick of an obstacle type from the current level's mix
  pickObstacleType() {
    const weights = this.levelConfig.weights;
    const entries = Object.entries(weights);
    const total = entries.reduce((sum, [, w]) => sum + w, 0);
    let roll = Math.random() * total;
    for (const [type, w] of entries) {
      roll -= w;
      if (roll <= 0) return type;
    }
    return entries[0][0];
  }

  static OBSTACLE_COLORS = {
    meteor: '#ff0055',
    skull: '#9d00ff',
    laser: '#ffe600',
    swarm: '#ff8c00'
  };

  // Spawn Obstacles — type & pace driven entirely by this.levelConfig
  spawnObstacle() {
    const type = this.pickObstacleType();
    const baseSpeed = (3.5 + this.currentLevel * 0.15) * this.levelConfig.speedMult;

    if (type === 'swarm') {
      // Swarm bursts 3 small, erratic shards from a shared origin
      const originX = Math.random() * (this.width - 80) + 40;
      for (let i = 0; i < 3; i++) {
        this.obstacles.push({
          x: originX + (i - 1) * 26,
          y: -30 - i * 14,
          radius: 11,
          vx: (i - 1) * 1.6 + (Math.random() - 0.5),
          vy: baseSpeed * 1.15,
          type: 'swarm',
          color: GameEngine.OBSTACLE_COLORS.swarm
        });
      }
      return;
    }

    this.obstacles.push({
      x: Math.random() * (this.width - 60) + 30,
      y: -30,
      radius: type === 'meteor' ? 22 : type === 'laser' ? 15 : 16,
      vx: (Math.random() - 0.5) * (type === 'laser' ? 4 : 2),
      vy: type === 'laser' ? baseSpeed * 1.35 : baseSpeed,
      type: type,
      color: GameEngine.OBSTACLE_COLORS[type]
    });
  }

  spawnCollectible() {
    // Rare golden "bait" coin worth more, more common on higher levels
    const goldChance = 0.12 + Math.min(0.18, this.currentLevel * 0.005);
    const isGolden = Math.random() < goldChance;

    this.collectibles.push({
      x: Math.random() * (this.width - 60) + 30,
      y: -20,
      radius: isGolden ? 14 : 12,
      points: isGolden ? 30 : 10,
      color: isGolden ? '#ffd700' : '#ffe600'
    });
  }

  createExplosion(x, y, color) {
    for (let i = 0; i < 12; i++) {
      this.particles.push({
        x: x, y: y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        alpha: 1,
        color: color
      });
    }
  }

  createFloatingText(text, x, y, color) {
    this.floatingTexts.push({ text, x, y, alpha: 1, color });
  }

  // Player Death -> Trigger Rewarded Revive Modal or Interstitial Ad
  handlePlayerDeath() {
    this.state = 'GAMEOVER';
    if (this.levelTimerInterval) clearInterval(this.levelTimerInterval);
    SoundEngine.playHit();

    // Trigger Screen Shake
    const wrapper = document.querySelector('.game-wrapper');
    if (wrapper) {
      wrapper.classList.add('shake');
      setTimeout(() => wrapper.classList.remove('shake'), 400);
    }

    // Show Rewarded Revive Ad Modal
    AdManager.showRewardedReviveAd(
      () => {
        // Player accepted Revive Ad -> Grant Invincibility Shield
        this.player.shieldActive = true;
        this.player.shieldTimer = 300; // 5 sec shield
        this.state = 'PLAYING';
        SoundEngine.playPowerup();
      },
      () => {
        // Player declined -> Check Interstitial Ad & Restart
        AdManager.checkAndShowInterstitialAd(() => {
          this.startLevel(this.currentLevel);
        });
      }
    );
  }

  // Level Victory -> Unlock Next Level
  handleLevelVictory() {
    this.state = 'VICTORY';
    if (this.levelTimerInterval) clearInterval(this.levelTimerInterval);
    SoundEngine.playVictory();

    const nextLevel = Math.min(35, this.currentLevel + 1);
    GameStorage.unlockLevel(nextLevel);
    GameStorage.saveScore(this.score);
    GameStorage.addCoins(this.coinsCollected);

    const nextConfig = LEVELS[nextLevel - 1];
    const victoryModal = document.getElementById('victoryModal');
    const victoryText = document.getElementById('victoryScoreText');
    if (victoryModal) victoryModal.classList.add('active');
    if (victoryText) {
      const clearedName = this.levelConfig.name.replace('CHECKPOINT: ', '').replace('FINAL BOSS: ', '');
      const nextLine = nextLevel !== this.currentLevel
        ? ` | Next up: LV${nextLevel} "${nextConfig.name.replace('CHECKPOINT: ', '').replace('FINAL BOSS: ', '')}"`
        : '';
      victoryText.innerText = `Cleared "${clearedName}" — Score: ${this.score} | Coins: ${this.coinsCollected}${nextLine}`;
    }
  }

  // Render Loop
  render() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Draw Grid Background lines
    this.ctx.strokeStyle = 'rgba(0, 240, 255, 0.06)';
    this.ctx.lineWidth = 1;
    for (let x = 0; x < this.width; x += 40) {
      this.ctx.beginPath(); this.ctx.moveTo(x, 0); this.ctx.lineTo(x, this.height); this.ctx.stroke();
    }
    for (let y = 0; y < this.height; y += 40) {
      this.ctx.beginPath(); this.ctx.moveTo(0, y); this.ctx.lineTo(this.width, y); this.ctx.stroke();
    }

    // MENU SCREEN RENDER
    if (this.state === 'MENU') {
      this.ctx.save();
      
      // Title Banner
      this.ctx.font = 'bold 36px sans-serif';
      this.ctx.fillStyle = '#00f0ff';
      this.ctx.textAlign = 'center';
      this.ctx.shadowBlur = 20;
      this.ctx.shadowColor = '#00f0ff';
      this.ctx.fillText('RAGEBAIT GAME', this.width / 2, this.height / 2 - 80);

      // Subtitle
      this.ctx.font = '18px sans-serif';
      this.ctx.fillStyle = '#ffe600';
      this.ctx.shadowColor = '#ffe600';
      this.ctx.fillText('35 LEVELS • 60s SURVIVAL CHALLENGE', this.width / 2, this.height / 2 - 30);

      // Call to action button box (standard rect for maximum compatibility)
      this.ctx.fillStyle = '#ff0055';
      this.ctx.shadowColor = '#ff0055';
      this.ctx.shadowBlur = 25;
      this.ctx.beginPath();
      this.ctx.rect(this.width / 2 - 160, this.height / 2 + 20, 320, 60);
      this.ctx.fill();

      this.ctx.font = 'bold 20px sans-serif';
      this.ctx.fillStyle = '#ffffff';
      this.ctx.shadowBlur = 0;
      this.ctx.fillText('CLICK HERE TO PLAY NOW', this.width / 2, this.height / 2 + 56);

      // Player Demo Circle
      this.ctx.fillStyle = '#00f0ff';
      this.ctx.shadowBlur = 15;
      this.ctx.shadowColor = '#00f0ff';
      this.ctx.beginPath();
      this.ctx.arc(this.width / 2, this.height / 2 + 140, 22, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.restore();
      return;
    }

    // PLAYING STATE RENDER
    if (this.state === 'PLAYING') {
      // 1. Draw Player
      this.ctx.save();
      this.ctx.shadowBlur = 20;
      this.ctx.shadowColor = this.player.color;
      this.ctx.fillStyle = this.player.color;
      this.ctx.beginPath();
      this.ctx.arc(this.player.x, this.player.y, this.player.radius, 0, Math.PI * 2);
      this.ctx.fill();

      // Draw Shield Aura if active
      if (this.player.shieldActive) {
        this.ctx.strokeStyle = '#39ff14';
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.arc(this.player.x, this.player.y, this.player.radius + 8, 0, Math.PI * 2);
        this.ctx.stroke();
      }
      this.ctx.restore();

      // 2. Draw Obstacles (swarm shards render as diamonds so they read
      //    instantly as "fast & small" against the circular meteors/skulls)
      this.obstacles.forEach(obs => {
        this.ctx.save();
        this.ctx.shadowBlur = 15;
        this.ctx.shadowColor = obs.color;
        this.ctx.fillStyle = obs.color;
        if (obs.type === 'swarm') {
          this.ctx.translate(obs.x, obs.y);
          this.ctx.rotate(Math.PI / 4);
          this.ctx.fillRect(-obs.radius * 0.75, -obs.radius * 0.75, obs.radius * 1.5, obs.radius * 1.5);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(obs.x, obs.y, obs.radius, 0, Math.PI * 2);
          this.ctx.fill();
        }
        this.ctx.restore();
      });

      // 3. Draw Collectibles
      this.collectibles.forEach(item => {
        this.ctx.save();
        this.ctx.shadowBlur = 12;
        this.ctx.shadowColor = item.color;
        this.ctx.fillStyle = item.color;
        this.ctx.beginPath();
        this.ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();
      });

      // 4. Draw Particles
      this.particles.forEach(p => {
        this.ctx.fillStyle = p.color;
        this.ctx.globalAlpha = p.alpha;
        this.ctx.fillRect(p.x, p.y, 4, 4);
      });
      this.ctx.globalAlpha = 1;

      // 5. Draw Floating Text
      this.floatingTexts.forEach(ft => {
        this.ctx.font = 'bold 16px sans-serif';
        this.ctx.fillStyle = ft.color;
        this.ctx.globalAlpha = ft.alpha;
        this.ctx.fillText(ft.text, ft.x, ft.y);
      });
      this.ctx.globalAlpha = 1;
    }
  }
}
