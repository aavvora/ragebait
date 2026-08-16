/* ==========================================================================
   RAGEBAIT GAME - LOCAL STORAGE PROGRESSION MANAGER
   ========================================================================== */

const GameStorage = {
  KEYS: {
    UNLOCKED_LEVEL: 'br67_unlocked_level',
    HIGH_SCORE: 'br67_high_score',
    TOTAL_COINS: 'br67_total_coins',
    GAMES_PLAYED: 'br67_games_played',
    SOUND_ENABLED: 'br67_sound_enabled'
  },

  getUnlockedLevel() {
    return parseInt(localStorage.getItem(this.KEYS.UNLOCKED_LEVEL) || '1');
  },

  unlockLevel(levelNum) {
    const current = this.getUnlockedLevel();
    if (levelNum > current && levelNum <= 35) {
      localStorage.setItem(this.KEYS.UNLOCKED_LEVEL, levelNum.toString());
      return true;
    }
    return false;
  },

  getHighScore() {
    return parseInt(localStorage.getItem(this.KEYS.HIGH_SCORE) || '0');
  },

  saveScore(score) {
    const current = this.getHighScore();
    if (score > current) {
      localStorage.setItem(this.KEYS.HIGH_SCORE, score.toString());
      return true;
    }
    return false;
  },

  getTotalCoins() {
    return parseInt(localStorage.getItem(this.KEYS.TOTAL_COINS) || '0');
  },

  addCoins(amount) {
    const updated = this.getTotalCoins() + amount;
    localStorage.setItem(this.KEYS.TOTAL_COINS, updated.toString());
    return updated;
  },

  getGamesPlayed() {
    return parseInt(localStorage.getItem(this.KEYS.GAMES_PLAYED) || '0');
  },

  incrementGamesPlayed() {
    const updated = this.getGamesPlayed() + 1;
    localStorage.setItem(this.KEYS.GAMES_PLAYED, updated.toString());
    return updated;
  },

  isSoundEnabled() {
    return localStorage.getItem(this.KEYS.SOUND_ENABLED) !== 'false';
  },

  toggleSound() {
    const updated = !this.isSoundEnabled();
    localStorage.setItem(this.KEYS.SOUND_ENABLED, updated.toString());
    SoundEngine.enabled = updated;
    return updated;
  }
};
