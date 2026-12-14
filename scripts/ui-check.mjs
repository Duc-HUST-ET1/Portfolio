import { mkdir, writeFile } from 'node:fs/promises';

class Browser {
  static async connect() {
    const targets = await (await fetch(`${process.env.BROWSER_DEBUG_URL || 'http://127.0.0.1:9230'}/json/list`)).json();
    const target = targets.find(target => target.type === 'page');
    const socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
    const browser = new Browser();
    browser.socket = socket;
    browser.nextId = 0;
    browser.pending = new Map();
    browser.errors = [];
    socket.onmessage = ({data}) => {
      const message = JSON.parse(data);
      if (message.method === 'Runtime.exceptionThrown') browser.errors.push(message.params.exceptionDetails.text);
      const pending = browser.pending.get(message.id);
      if (pending) { browser.pending.delete(message.id); message.error ? pending.reject(message.error) : pending.resolve(message.result); }
    };
    await browser.send('Page.enable');
    await browser.send('Runtime.enable');
    return browser;
  }
  send(method, params = {}) {
    const id = ++this.nextId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, {resolve, reject});
      this.socket.send(JSON.stringify({id, method, params}));
    });
  }
  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text + ' ' + result.exceptionDetails.exception?.description);
    return result.result.value;
  }
  async wait(expression) {
    for (let attempt = 0; attempt < 100; attempt++) {
      if (await this.evaluate(expression)) return;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw new Error(`Timed out: ${expression}`);
  }
  async go(path = '/') {
    await this.evaluate('document.documentElement.dataset.navigationStale = "true"');
    await this.send('Page.navigate', {url: (process.env.SITE_URL || 'http://127.0.0.1:5173') + path});
    await this.wait('!!document.documentElement && document.documentElement.dataset.navigationStale !== "true" && document.readyState === "complete" && !!document.querySelector("h1")');
  }
  async size(width, height = 1000) {
    await this.send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: width < 600});
  }
  async shot(path, full = false) {
    const result = await this.send('Page.captureScreenshot', {format: 'png', captureBeyondViewport: full, ...(full ? {clip: {...(await this.send('Page.getLayoutMetrics')).cssContentSize, scale: 1}} : {})});
    await writeFile(path, Buffer.from(result.data, 'base64'));
  }
  close() { this.socket.close(); }
}


// Start Vite and a Chromium-compatible browser with --remote-debugging-port=9230 first.
// No browser packages or downloads are needed. Artifacts stay outside the repository.
import assert from 'node:assert/strict';
import { join } from 'node:path';
const artifacts = process.env.UI_ARTIFACT_DIR || '/tmp/portfolio-ui-check';
await mkdir(artifacts, { recursive: true });
const browser = await Browser.connect();
let assertions = 0;
const check = (condition, message) => { assert.ok(condition, message); assertions++; };
const pause = () => new Promise(resolve => setTimeout(resolve, 120));

async function load(mode = 'demo', width = 1440, height = 1000) {
  await browser.size(width, height);
  await browser.go(mode === 'demo' ? '/' : `/?data=${mode}`);
  await browser.wait(`document.querySelector('.stress-preview')?.dataset.mode === ${JSON.stringify(mode)}`);
  await browser.evaluate('document.documentElement.style.fontSize = "100%"; document.documentElement.dir = "ltr"');
  await browser.send('Emulation.setEmulatedMedia', {features: []});
  await pause();
}
async function overflow(label) {
  const size = await browser.evaluate('({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth})');
  check(size.scroll <= size.width + 1, `${label}: horizontal overflow ${size.scroll} > ${size.width}`);
}
async function theme(value) {
  await browser.evaluate('document.querySelector(".theme-trigger").click()');
  await browser.wait('!!document.querySelector(".theme-popover")');
  await browser.evaluate(`document.querySelector('.theme-option input[value="${value}"]').click()`);
  await browser.wait(`document.documentElement.dataset.theme === '${value}'`);
  await new Promise(resolve => setTimeout(resolve, 180));
}
async function input(value) {
  await browser.evaluate(`{
    const field = document.querySelector('.project-search input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(field, ${JSON.stringify(value)});
    field.dispatchEvent(new Event('input', {bubbles:true}));
  }`);
  await pause();
}
async function key(key, code = key) {
  await browser.send('Input.dispatchKeyEvent', {type:'keyDown',key,code,windowsVirtualKeyCode:key === 'Escape' ? 27 : key === 'Tab' ? 9 : 32});
  await browser.send('Input.dispatchKeyEvent', {type:'keyUp',key,code,windowsVirtualKeyCode:key === 'Escape' ? 27 : key === 'Tab' ? 9 : 32});
}

try {
  for (const width of [320, 375, 768, 1440, 2560]) {
    for (const mode of ['demo', 'worst']) {
      await load(mode, width);
      await overflow(`${mode} at ${width}px`);
      await browser.shot(join(artifacts, `${mode}-${width}.png`));
      if (width === 320 || width === 1440) {
        await browser.evaluate('document.documentElement.style.fontSize = "200%"');
        await pause();
        await overflow(`${mode} at ${width}px with 200% text`);
        await browser.shot(join(artifacts, `${mode}-${width}-200-percent.png`));
      }
    }
  }

  await load('worst', 375);
  await browser.wait('!document.querySelector(".hero-portrait > img")');
  check(await browser.evaluate('!!document.querySelector(".hero-portrait .systems-concept")'), 'Failed portrait has a conceptual fallback');
  await browser.evaluate('document.querySelector(".project-card").scrollIntoView({block:"center"})');
  await browser.wait('!document.querySelector(".project-card:first-child .project-cover")');
  check(await browser.evaluate('!!document.querySelector(".project-card .generic-artwork")'), 'Failed cover has a fallback');
  check(await browser.evaluate('!document.querySelector(".timeline-entry").textContent.match(/^0$| – $/)'), 'Timeline has no stray zero or dangling separator');
  await browser.evaluate('document.querySelector(".extra-tags summary").click()');
  check(await browser.evaluate('document.querySelector(".extra-tags").open && document.querySelector(".extra-tags .content-tags").children.length === 6'), 'All additional tags are available');
  await theme('dark');
  await overflow('Dark worst case at 375px');
  await browser.evaluate('window.scrollTo(0,0)');
  await browser.shot(join(artifacts, 'worst-dark-mobile.png'));
  await browser.go('/?data=worst');
  await browser.wait('!!document.querySelector(".stress-controls")');
  check(await browser.evaluate('document.documentElement.dataset.theme === "dark"'), 'Theme survives reload');
  await browser.evaluate('document.documentElement.dir = "rtl"');
  await overflow('RTL worst case');
  await browser.evaluate('document.documentElement.dir = "ltr"');
  await theme('light');

  await load('worst', 812, 375);
  await overflow('Landscape phone');
  await load('demo', 375);
  await browser.evaluate('document.querySelector(".menu-button").click()');
  check(await browser.evaluate('document.querySelector(".menu-button").getAttribute("aria-expanded") === "true"'), 'Menu opens');
  await key('Escape');
  check(await browser.evaluate('document.activeElement === document.querySelector(".menu-button") && document.querySelector(".menu-button").getAttribute("aria-expanded") === "false"'), 'Escape closes menu and returns focus');
  await browser.evaluate(`document.querySelector('.menu-button').click(); document.querySelector('.site-navigation a[href="#projects"]').click()`);
  check(await browser.evaluate('document.activeElement.id === "projects" && document.querySelector(".menu-button").getAttribute("aria-expanded") === "false"'), 'Menu link focuses section and closes menu');
  await browser.evaluate('document.querySelector(".project-details summary").focus()');
  await key(' ', 'Space');
  check(await browser.evaluate('document.querySelector(".project-details").open'), 'Project disclosure opens with keyboard');
  await overflow('Expanded project details');
  await browser.evaluate('document.querySelector(".theme-trigger").click()');
  await key('Escape');
  check(await browser.evaluate('!document.querySelector(".theme-popover") && document.activeElement === document.querySelector(".theme-trigger")'), 'Theme Escape restores focus');
  await browser.evaluate('document.querySelector(".skip-link").focus()');
  check(await browser.evaluate('document.querySelector(".skip-link").getBoundingClientRect().top >= 0'), 'Skip link becomes visible');
  await browser.evaluate('document.querySelector(".skip-link").click()');
  check(await browser.evaluate('document.activeElement.id === "main-content"'), 'Skip link moves focus to main');
  await browser.send('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  check(await browser.evaluate('getComputedStyle(document.documentElement).scrollBehavior === "auto" && getComputedStyle(document.querySelector(".portfolio-button")).transitionDuration === "0s"'), 'Reduced motion removes smooth scroll and transitions');

  await load('empty', 320);
  check(await browser.evaluate('document.querySelectorAll(".content-section").length === 0 && !document.querySelector(".hero-actions")'), 'Empty content omits unavailable sections and actions');
  await overflow('Empty at 320px');
  await load('one', 320);
  check(await browser.evaluate('document.querySelectorAll(".project-card").length === 1 && document.querySelector(".project-count").textContent === "1 project in focus"'), 'One item has correct singular count');
  await overflow('One at 320px');

  await load('huge');
  check(await browser.evaluate('document.querySelectorAll(".project-card").length === 6 && document.querySelector(".project-count").textContent === "1,000 projects in focus"'), '1000 records render six cards with formatted count');
  await browser.evaluate('document.querySelector(".project-pagination button:last-child").click()');
  await browser.wait('document.querySelector(".project-card h3")?.textContent === "Engineering notebook 7"');
  check(await browser.evaluate('document.querySelector(".project-pagination p").textContent === "Page 2 of 167"'), 'Next page displays expected records');
  await input('Engineering notebook 1000');
  check(await browser.evaluate('document.querySelectorAll(".project-card").length === 1 && document.querySelector(".project-card h3").textContent === "Engineering notebook 1000"'), 'Search reaches records beyond current page');
  await input('No matching scientific notebook');
  check(await browser.evaluate('!!document.querySelector(".project-empty") && document.querySelectorAll(".project-card").length === 0'), 'Search has a useful empty state');
  await browser.evaluate('document.querySelector(".project-empty button").click()');
  await browser.wait('document.querySelectorAll(".project-card").length === 6');
  check(await browser.evaluate('document.querySelector(".project-card h3").textContent === "Engineering notebook 1"'), 'Clear search restores first page');
  await browser.evaluate(`document.querySelector('.stress-controls input[value="one"]').click()`);
  await browser.wait('document.querySelector(".stress-preview")?.dataset.mode === "one"');
  check(await browser.evaluate('new URLSearchParams(location.search).get("data") === "one"'), 'Test control persists mode in URL');
  await browser.go('/?data=one');
  await browser.wait('document.querySelector(".stress-preview")?.dataset.mode === "one"');
  check(await browser.evaluate('document.querySelector("h1").textContent === "Jo"'), 'Test mode survives reload');

  await load('demo', 1440);
  await theme('dark');
  await browser.shot(join(artifacts, 'demo-dark-desktop.png'), true);
  await theme('light');
  await browser.shot(join(artifacts, 'demo-light-desktop.png'), true);

  await browser.evaluate('localStorage.removeItem("portfolio-motion-preference")');
  await load('demo', 1440);
  await browser.send('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await browser.wait('document.documentElement.dataset.motion === "running" && !!document.querySelector(".motion-control")');
  await browser.evaluate('window.scrollTo({top:0,behavior:"instant"})');
  await browser.wait('document.querySelector(".systems-concept")?.dataset.inView === "true" && getComputedStyle(document.querySelector(".systems-concept .signal-packet")).animationPlayState === "running"');
  check(await browser.evaluate('document.querySelector(".motion-control").getAttribute("aria-pressed") === "true" && !document.querySelector(".motion-control").disabled'), 'Animated effects are enabled by default with an accessible control');
  check(await browser.evaluate('getComputedStyle(document.querySelector(".systems-concept .signal-packet")).animationName !== "none"'), 'Visible hero packets animate when effects are enabled');

  const progressStart = await browser.evaluate('new DOMMatrixReadOnly(getComputedStyle(document.querySelector(".reading-progress-fill")).transform).a');
  await browser.evaluate('window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})');
  await browser.wait('document.querySelector(".systems-concept")?.dataset.inView !== "true" && getComputedStyle(document.querySelector(".systems-concept .signal-packet")).animationPlayState === "paused"');
  check(await browser.evaluate('document.documentElement.dataset.motion === "running"'), 'Offscreen hero packets pause while animated effects remain enabled');
  await browser.wait('new DOMMatrixReadOnly(getComputedStyle(document.querySelector(".reading-progress-fill")).transform).a > .99');
  const progressEnd = await browser.evaluate('new DOMMatrixReadOnly(getComputedStyle(document.querySelector(".reading-progress-fill")).transform).a');
  check(progressStart >= 0 && progressStart < .01 && progressEnd > progressStart && progressEnd <= 1, 'Reading progress follows scrolling from the start to the end of the page');

  await browser.evaluate('document.querySelector(".project-card-body").scrollIntoView({block:"center",behavior:"instant"})');
  await browser.wait(`(() => {
    const animation = document.getAnimations().find(animation => animation.id === 'portfolio-reveal' && animation.playState === 'running' && animation.effect?.target?.matches('.project-card-body'));
    if (!animation) return false;
    window.portfolioRevealToCancel = animation;
    return true;
  })()`);
  await browser.evaluate('document.querySelector(".motion-control").click()');
  await browser.wait('document.documentElement.dataset.motion === "paused" && window.portfolioRevealToCancel.playState === "idle"');
  check(await browser.evaluate('!document.getAnimations().some(animation => animation.id === "portfolio-reveal" && animation.playState === "running") && getComputedStyle(document.querySelector(".project-card-body")).opacity === "1"'), 'Pausing cancels an active project reveal and leaves its content visible');
  await browser.evaluate('delete window.portfolioRevealToCancel; document.querySelector(".motion-control").click()');
  await browser.wait('document.documentElement.dataset.motion === "running"');

  await browser.evaluate('window.scrollTo({top:0,behavior:"instant"})');
  await browser.wait('document.querySelector(".systems-concept")?.dataset.inView === "true"');
  await browser.evaluate('document.querySelector(".motion-control").click()');
  await browser.wait('document.documentElement.dataset.motion === "paused"');
  check(await browser.evaluate('document.querySelector(".motion-control").getAttribute("aria-pressed") === "false" && getComputedStyle(document.querySelector(".systems-concept .signal-packet")).animationPlayState === "paused" && localStorage.getItem("portfolio-motion-preference") === "paused"'), 'The effects control pauses visible packets and saves the choice');
  check(await browser.evaluate('!document.getAnimations().some(animation => animation.id === "portfolio-reveal" && animation.playState === "running")'), 'Pausing effects leaves no reveal animations running');
  await browser.go('/');
  await browser.wait('document.documentElement.dataset.motion === "paused" && !!document.querySelector(".motion-control")');
  check(await browser.evaluate('document.querySelector(".motion-control").getAttribute("aria-pressed") === "false" && localStorage.getItem("portfolio-motion-preference") === "paused"'), 'The paused effects preference survives reload');
  await browser.evaluate('window.scrollTo({top:0,behavior:"instant"}); document.querySelector(".motion-control").click()');
  await browser.wait('document.documentElement.dataset.motion === "running" && getComputedStyle(document.querySelector(".systems-concept .signal-packet")).animationPlayState === "running"');
  check(await browser.evaluate('document.querySelector(".motion-control").getAttribute("aria-pressed") === "true" && localStorage.getItem("portfolio-motion-preference") === null'), 'Enabling effects resumes visible packets and clears the saved pause');

  await browser.send('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await browser.wait('document.documentElement.dataset.motion === "paused" && document.querySelector(".motion-control").disabled');
  check(await browser.evaluate('document.querySelector(".motion-control").getAttribute("aria-pressed") === "false" && !document.getAnimations().some(animation => animation.id === "portfolio-reveal" && animation.playState === "running")'), 'A live reduced-motion preference disables the effects control and reveal motion');
  check(await browser.evaluate('getComputedStyle(document.querySelector("h1")).opacity === "1" && getComputedStyle(document.querySelector(".hero-intro")).opacity === "1"'), 'Reduced motion keeps the hero content visible');
  await browser.send('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await browser.wait('document.documentElement.dataset.motion === "running" && !document.querySelector(".motion-control").disabled');
  check(await browser.evaluate('document.querySelector(".motion-control").getAttribute("aria-pressed") === "true" && localStorage.getItem("portfolio-motion-preference") === null'), 'Clearing reduced motion restores the enabled user preference');

  await browser.size(320);
  await browser.evaluate('document.documentElement.style.fontSize = "200%"; window.scrollTo({top:0,behavior:"instant"})');
  await pause();
  await overflow('Motion controls at 320px with 200% text');
  check(await browser.evaluate('{ const rect = document.querySelector(".motion-control").getBoundingClientRect(); rect.width > 0 && rect.height > 0 && rect.left >= 0 && rect.right <= document.documentElement.clientWidth + 1; }'), 'The effects control stays reachable at 320px with 200% text');
  await browser.shot(join(artifacts, 'demo-motion-controls-320-200-percent.png'));
  await browser.send('Emulation.setEmulatedMedia', {features:[]});
  check(browser.errors.length === 0, `No uncaught JavaScript errors: ${browser.errors.join(', ')}`);
  console.log(`UI checks passed: ${assertions} assertions. Screenshots: ${artifacts}`);
} finally {
  browser.close();
}
