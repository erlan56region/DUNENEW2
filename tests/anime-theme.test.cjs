const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'http://localhost' });
const w = dom.window;
const gradient = () => ({ addColorStop() {} });
const ctx = new Proxy({
  createLinearGradient: gradient,
  createRadialGradient: gradient,
  measureText: () => ({ width: 20 }),
  createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
  getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
}, { get: (t, k) => k in t ? t[k] : () => {}, set: (t, k, v) => (t[k] = v, true) });
w.HTMLCanvasElement.prototype.getContext = () => ctx;
w.HTMLCanvasElement.prototype.toDataURL = () => '';
w.ResizeObserver = class { observe() {} };
w.requestAnimationFrame = () => 0;
w.matchMedia = () => ({ matches: false });
w.structuredClone = undefined;
w.devicePixelRatio = 1;
Object.defineProperty(w.document, 'hidden', { value: false, configurable: true });
w.noteCount = 0;
w.clipLog = [];
w.Audio = class {
  constructor(src) { this.src = src; this.currentTime = 0; w.clipLog.push(['create', src]); }
  play() { w.clipLog.push(['play', this.src]); return Promise.resolve(); }
  pause() { w.clipLog.push(['pause', this.src]); }
};
const param = { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {} };
w.AudioContext = class {
  constructor() { this.state = 'running'; this.currentTime = 1; this.destination = {}; }
  resume() { return Promise.resolve(); }
  createGain() { return { gain: param, connect() {} }; }
  createOscillator() { return { frequency: param, connect() {}, start() { w.noteCount++; }, stop() {} }; }
  createWaveShaper() { return { connect() {} }; }
};
w.imageInstances = [];
w.Image = class {
  constructor() { this.complete = false; this.naturalWidth = 0; this.naturalHeight = 0; w.imageInstances.push(this); }
  set src(value) {
    this._src = value;
    // Keep loading deterministic: the test decides when images become available.
  }
  get src() { return this._src; }
};
w.speechLog = [];
w.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
w.speechSynthesis = { getVoices: () => [], speak: u => w.speechLog.push(u), cancel() {}, addEventListener() {} };

const inline = html.split('<script>').map(chunk => chunk.split('</script>')[0]).sort((a, b) => b.length - a.length)[0];
const anime = fs.readFileSync(path.join(__dirname, '../anime-theme.js'), 'utf8');
w.eval(inline + '\n' + anime + '\n;window.game={UNIT,BUILD,CAMPAIGN,MISSIONS,DIALOGUE_PORTRAITS,RECORDED_VOICES,updateMusic,musicScene,camera,buildings,units,shoot,get activeMusicTheme(){return activeMusicTheme},get modalOpen(){return modalOpen},set modalOpen(v){modalOpen=v},get lastCombatTime(){return lastCombatTime},set lastCombatTime(v){lastCombatTime=v},$,startGame,openMissionDialogue,finishDialogue,recordedVoiceKey,drawTerrain,drawUnit,drawBuilding,render,renderProduction,renderArchive,updateUI,get G(){return G},get dialogueLines(){return dialogueLines},get dialogueIndex(){return dialogueIndex},set dialogueIndex(v){dialogueIndex=v}};');
const game = w.game;

function assert(value, message) { if (!value) throw new Error(message); }
function readyImages() {
  for (const img of w.imageInstances) {
    img.complete = true; img.naturalWidth = 512; img.naturalHeight = 384;
    if (img.onload) img.onload();
  }
}

assert(w.document.documentElement.dataset.theme === 'anime', 'anime is the default world');
assert(w.document.title.includes('NEO-YAMATO'), 'document title is localized');
assert(game.UNIT.tank.name === 'Меcha «Рю»' && game.UNIT.tank.hp === 320, 'unit names change without stats');
assert(game.BUILD.yard.name === 'Замок клана', 'building names are localized');
assert(game.CAMPAIGN[0].enemy === 'Клан Карасу' && game.CAMPAIGN[0].quota === 1000, 'campaign story keeps mechanics');
assert(game.DIALOGUE_PORTRAITS.mentor === 'assets/anime/portraits/mentor.jpg', 'anime portrait selected');
assert(game.RECORDED_VOICES['m1-0'] === 'assets/voices/anime/m1-0.mp3', 'anime voice selected');
assert(game.RECORDED_VOICES['m5-0'] && game.RECORDED_VOICES['m9-0'] && game.RECORDED_VOICES['m9-4'], 'later missions are voiced');
assert(w.document.querySelector('.intro-backdrop').style.backgroundImage.includes('anime/intro.jpg'), 'anime intro background');
assert(w.document.querySelectorAll('.anime-cast-item').length === 4, 'intro shows the anime cast');
assert(w.document.querySelector('.anime-voice-test'), 'one-tap voice check on the intro');
assert(w.document.querySelector('#themeToggle'), 'theme toggle added to header');
assert(game.$('themeSelect').value === 'anime', 'theme selector synchronized');

game.startGame();
assert(game.dialogueLines[0][0] === 'Ментат Кэйто', 'anime advisor speaks first');
assert(game.dialogueLines[0][1].includes('эссенцию сакуры'), 'recorded anime line matches its transcript');
assert(game.recordedVoiceKey() === 'm1-0', 'first anime recording key');
assert(w.clipLog.at(-1)[1] === 'assets/voices/anime/m1-0.mp3', 'anime recording is played');
assert(game.dialogueLines.length === 5 && game.dialogueLines[4][0] === 'Император', 'emperor appears in first mission');
while (game.dialogueIndex < 4) game.$('dialogueNext').click();
assert(game.dialogueLines[4][1].includes('Когда падёт последний лепесток'), 'emperor anime line matches recording');
assert(game.recordedVoiceKey() === 'm1-4', 'emperor anime recording key');
game.$('dialogueSkip').click();

game.G.campaignIndex = 1;
game.openMissionDialogue(false);
assert(game.dialogueLines[0][1].includes('клана Кицунэ'), 'second mission anime story');
assert(game.recordedVoiceKey() === 'm2-0', 'second mission recording');
game.dialogueIndex = 3;
assert(game.recordedVoiceKey() === 'm1-3', 'shared officer recording is reused');
game.finishDialogue();
game.G.campaignIndex = 2;
game.openMissionDialogue(false);
assert(game.recordedVoiceKey() === 'm3-0' && game.dialogueLines[0][1].includes('Клан Карасу'), 'third mission recording');
game.finishDialogue();

readyImages();
game.drawTerrain();
game.drawUnit(w.ctx || ctx, { kind: 'tank', x: 100, y: 100, owner: 0, angle: 0 }, 1, false);
game.drawUnit(ctx, { kind: 'soldier', x: 100, y: 100, owner: 1, angle: 2.3 }, 1, false);
game.drawUnit(ctx, { kind: 'harvester', x: 100, y: 100, owner: 0, angle: 0, cargo: 100 }, 1, false);
game.drawUnit(ctx, { kind: 'ornithopter', x: 100, y: 100, owner: 0, angle: 0 }, 1, false);
game.drawUnit(ctx, { kind: 'worm', x: 100, y: 100, owner: 1, angle: 0 }, 1, false);
game.drawBuilding(ctx, { kind: 'yard', x: 100, y: 100, owner: 0, build: 1 }, 1, false);
game.drawBuilding(ctx, { kind: 'factory', x: 100, y: 100, owner: 1, build: 1, flash: 1 }, 1, false);
game.render(1);
game.renderProduction();
game.renderArchive();
game.updateUI();

game.$('themeToggle').click();
assert(w.document.documentElement.dataset.theme === 'dune', 'toggle restores Dune');
assert(game.UNIT.tank.name === 'Боевой танк', 'Dune unit names restored');
assert(game.CAMPAIGN[0].enemy === 'Ордосы', 'Dune campaign restored');
assert(game.DIALOGUE_PORTRAITS.mentor.startsWith('data:image/jpeg'), 'Dune portraits restored');
assert(game.RECORDED_VOICES['m1-0'].startsWith('data:audio/mpeg'), 'Dune voices restored');
assert(w.localStorage.getItem('dune-remake-world-theme') === 'dune', 'Dune choice persisted');
game.drawTerrain();
game.render(1);

game.$('themeToggle').click();
assert(w.document.documentElement.dataset.theme === 'anime', 'anime can be restored');
assert(w.localStorage.getItem('dune-remake-world-theme') === 'anime', 'anime choice persisted');
assert(game.UNIT.harvester.price === 450 && game.BUILD.factory.hp === 1100, 'economy and building stats unchanged');

// Animation: movement leaves dust and tread marks, firing sets recoil and a flash.
const mover = game.units.find(u => u.owner === 0 && u.kind === 'tank');
assert(mover, 'player tank exists');
mover.x = 700; mover.y = 600;
game.render(10);
mover.x = 730; mover.y = 604;
game.render(10.1);
assert(mover.__moving === true && mover.__speed > 8, 'movement is detected');
assert(w.__animeAnim.particles.length > 0, 'dust particles spawn while driving');
assert(w.__animeAnim.tracksPainted === true, 'tread marks are painted');
const victim = game.units.find(u => u.owner === 1) || mover;
game.shoot(mover, victim, game.UNIT.tank);
assert(mover.__shot > 0, 'firing records a recoil timestamp');
game.render(10.15);
assert(w.__animeAnim.particles.length > 0, 'muzzle smoke is emitted');

// Heavy explosions shake the camera and throw sparks.
w.__animeAnim.blast(700, 600, 45);
game.render(10.2);
const shakePeak = w.__animeAnim.shake;
assert(shakePeak > 0, 'explosions shake the camera');
game.render(10.4);
assert(w.__animeAnim.shake < shakePeak, 'shake decays');

// Anime score: a different arrangement per scene, all driven by the synthesizer.
w.noteCount = 0;
w.document.getElementById('dialogueScreen').hidden = true;
w.document.getElementById('introScreen').hidden = true;
game.modalOpen = false;
game.G.state = 'playing';
game.G.time = 100; game.lastCombatTime = 100;
assert(game.musicScene() === 'battle', 'battle scene after combat');
game.updateMusic();
const battleNotes = w.noteCount;
assert(battleNotes > 3, 'battle arrangement schedules taiko and koto');
assert(game.activeMusicTheme.startsWith('anime:battle'), 'battle arrangement key');

game.G.time = 200; game.lastCombatTime = 0;
assert(game.musicScene() === 'calm', 'calm scene after the fight settles');
w.noteCount = 0; game.updateMusic();
assert(w.noteCount > 0 && game.activeMusicTheme.startsWith('anime:calm'), 'calm koto arrangement');

w.document.getElementById('introScreen').hidden = false;
assert(game.musicScene() === 'intro', 'intro scene');
w.noteCount = 0; game.updateMusic();
assert(w.noteCount > 0 && game.activeMusicTheme.startsWith('anime:intro'), 'intro flute arrangement');
w.document.getElementById('introScreen').hidden = true;

// Camera framing: squads must not be tiny specks on the tactical map.
game.startGame();
assert(game.camera.zoom >= 1.05, 'default zoom keeps units readable');
const yard = game.buildings.find(b => b.owner === 0 && b.kind === 'yard');
assert(yard, 'player castle exists');
assert(Math.abs(game.camera.x - yard.x) < 1 && Math.abs(game.camera.y - yard.y) < 1, 'camera starts on the player castle');
// Retro cel animation: four baked frames per vehicle, stepped at 10 fps.
const themeSrc = fs.readFileSync(require('path').join(__dirname, '..', 'anime-theme.js'), 'utf8');
assert(/const FRAME_COUNT = 4;/.test(themeSrc), 'four frames per ground vehicle');
assert(/function spriteFrames\(/.test(themeSrc), 'frame baking helper');
assert(/Math\.floor\(wheel \/ 11\) % FRAME_COUNT/.test(themeSrc), 'frame pick follows the wheel counter');
assert(/function retroStep\(/.test(themeSrc), 'retro 10 fps stepping helper');
console.log('PASS anime theme, art hooks, Russian recordings, dialogue and Dune restoration');
w.close();