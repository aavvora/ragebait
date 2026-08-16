/* ==========================================================================
   RAGEBAIT GAME - ADSENSE AD MANAGER (REWARDED & INTERSTITIAL ADS)
   ========================================================================== */

const AdManager = {
  gamesPlayedCounter: 0,
  INTERSTITIAL_FREQUENCY: 3, // Show Interstitial Ad every 3 games

  // Triggered on Player Death -> Rewarded Revive Ad
  showRewardedReviveAd(onSuccessRevive, onFailRestart) {
    const modal = document.getElementById('rewardedAdModal');
    const timerText = document.getElementById('adCountdownText');
    const skipBtn = document.getElementById('adSkipBtn');
    const reviveBtn = document.getElementById('adReviveBtn');

    if (!modal) {
      // Fallback if modal missing
      onFailRestart();
      return;
    }

    modal.classList.add('active');
    let timeLeft = 5;
    if (timerText) timerText.innerText = timeLeft.toString();
    if (reviveBtn) {
      reviveBtn.disabled = true;
      reviveBtn.innerHTML = `<i class="fas fa-lock"></i> Rewarding in ${timeLeft}s...`;
    }

    const countdownInterval = setInterval(() => {
      timeLeft -= 1;
      if (timerText) timerText.innerText = timeLeft.toString();
      
      if (timeLeft <= 0) {
        clearInterval(countdownInterval);
        if (reviveBtn) {
          reviveBtn.disabled = false;
          reviveBtn.innerHTML = `<i class="fas fa-bolt"></i> REVIVE NOW (FREE)`;
          reviveBtn.classList.add('btn-primary');
        }
      } else {
        if (reviveBtn) reviveBtn.innerHTML = `<i class="fas fa-clock"></i> Rewarding in ${timeLeft}s...`;
      }
    }, 1000);

    // Revive button click handler
    const handleReviveClick = () => {
      cleanup();
      modal.classList.remove('active');
      onSuccessRevive();
    };

    // Skip / Give Up handler
    const handleSkipClick = () => {
      cleanup();
      modal.classList.remove('active');
      onFailRestart();
    };

    const cleanup = () => {
      clearInterval(countdownInterval);
      if (reviveBtn) reviveBtn.removeEventListener('click', handleReviveClick);
      if (skipBtn) skipBtn.removeEventListener('click', handleSkipClick);
    };

    if (reviveBtn) reviveBtn.addEventListener('click', handleReviveClick);
    if (skipBtn) skipBtn.addEventListener('click', handleSkipClick);
  },

  // Interstitial Ad Trigger (Every 3 Games)
  checkAndShowInterstitialAd(onComplete) {
    const totalGames = GameStorage.incrementGamesPlayed();
    
    if (totalGames % this.INTERSTITIAL_FREQUENCY === 0) {
      const modal = document.getElementById('interstitialAdModal');
      const closeBtn = document.getElementById('interstitialCloseBtn');
      const timerSpan = document.getElementById('interstitialTimer');

      if (!modal) {
        onComplete();
        return;
      }

      modal.classList.add('active');
      let countdown = 3;
      if (timerSpan) timerSpan.innerText = `Close in ${countdown}s`;
      if (closeBtn) closeBtn.style.display = 'none';

      const timer = setInterval(() => {
        countdown -= 1;
        if (timerSpan) timerSpan.innerText = `Close in ${countdown}s`;

        if (countdown <= 0) {
          clearInterval(timer);
          if (timerSpan) timerSpan.innerText = 'Ready';
          if (closeBtn) {
            closeBtn.style.display = 'inline-flex';
          }
        }
      }, 1000);

      const handleClose = () => {
        clearInterval(timer);
        modal.classList.remove('active');
        if (closeBtn) closeBtn.removeEventListener('click', handleClose);
        onComplete();
      };

      if (closeBtn) closeBtn.addEventListener('click', handleClose);
    } else {
      onComplete();
    }
  }
};
