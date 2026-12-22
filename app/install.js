/* Makes the web app work without internet and tells the grown-up how to install it. */
window.INSTALL = (function () {
  const app = 'serviceWorker' in navigator;
  const installed = navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
  const ipad = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const wait = (p, ms) => Promise.race([p, new Promise((ok) => setTimeout(ok, ms))]);
  let offline = false;
  // Called before the first screen: a new version that is already downloaded is switched to now, never mid-lesson.
  async function boot() {
    if (!app) return;
    try {
      const old = await navigator.serviceWorker.getRegistration('./');
      if (old?.waiting && !sessionStorage.getItem('switched')) {
        const swapped = new Promise((ok) => navigator.serviceWorker.addEventListener('controllerchange', () => ok(true), { once: true }));
        old.waiting.postMessage('switch');
        // Reload once, and only if the switch really happened; otherwise carry on with the version we have.
        if (await wait(swapped, 3000)) { sessionStorage.setItem('switched', '1'); location.reload(); await wait(new Promise(() => {}), 5000); }
      }
      sessionStorage.removeItem('switched');
      navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).catch(() => {});
      navigator.serviceWorker.ready.then(() => { offline = true; document.dispatchEvent(new Event('offline-ready')); });
      navigator.storage?.persist?.().catch(() => {});
    } catch {}
  }
  return { boot, installed, get offline() { return offline; }, hint: app && ipad && !installed };
})();
