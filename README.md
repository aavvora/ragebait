# RageBait Game: Meme Survival

An ultra-addictive, hyper-casual 35-level web survival game built with HTML5 Canvas, CSS3, and Vanilla JavaScript.

## Game Features

- **35 Progressive Levels**: 60-second survival countdown timer per level with increasing difficulty, obstacles (falling meteors, laser beams, homing skulls), and power-ups.
- **Rewarding Revive Ad System**: Gives players a 5-second Rewarded Video Ad Modal upon death to revive with an invincibility shield.
- **Interstitial Ads**: Automatically triggers a full-screen interstitial ad after every 3 games/level attempts.
- **Zero Friction (No Login)**: Progress, coins, level unlocks (1-35), and high scores save automatically in browser `LocalStorage`.
- **Audio Synthesizer**: Web Audio API retro arcade sound effects for coin pickups, jumps, hit explosions, and level victory fanfare.

## File Structure

- `index.html` - Game Portal UI, Canvas, HUD overlay, Level Selector, AdSense containers, and SEO schema.
- `css/style.css` - Dark neon arcade theme & mobile touch control pad.
- `js/game.js` - 60 FPS HTML5 Canvas engine & collision detection.
- `js/ads.js` - AdSense Rewarded & Interstitial Ad manager.
- `js/audio.js` - Web Audio API sound synthesizer.
- `js/storage.js` - LocalStorage progression manager.
- `privacy.html`, `terms.html`, `robots.txt`, `sitemap.xml`, `manifest.json`.
