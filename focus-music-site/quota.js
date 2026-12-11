/* Daily free-listening quota for the standalone use-case pages.
 *
 * Those pages are separate documents with their own player, so they never had
 * the home page's timer and a guest could listen there without limit. This
 * spends the same budget: same storage key, same daily reset, same wall.
 *
 * Membership is read from a flag the home page writes when auth changes, so no
 * Firebase SDK is loaded on landing pages — they stay as light as they were.
 */
(function () {
  var KEY = 'ffTimer_v2';
  var MEMBER_KEY = 'ffMember';
  var MAX_FREE = 3600;

  var audio = document.getElementById('real-audio');
  if (!audio) return;

  function today() {
    return new Date().toDateString();
  }

  function isMember() {
    try { return localStorage.getItem(MEMBER_KEY) === '1'; } catch (e) { return false; }
  }

  var left = MAX_FREE;
  try {
    var stored = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (stored && stored.date === today() && typeof stored.secs === 'number') {
      left = Math.max(0, Math.min(MAX_FREE, stored.secs));
    }
  } catch (e) { /* corrupt entry: start the day fresh */ }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ date: today(), secs: Math.max(0, Math.round(left)) }));
    } catch (e) { /* private mode */ }
  }

  if (isMember()) return; // unlimited: nothing to count, nothing to show

  /* ---------- the wall ---------- */
  var wall = null;

  function buildWall() {
    var style = document.createElement('style');
    style.textContent = [
      '.ff-quota-wall{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;',
      'justify-content:center;padding:24px;background:rgba(4,10,22,.9);backdrop-filter:blur(8px);}',
      '.ff-quota-card{max-width:420px;text-align:center;background:linear-gradient(160deg,#0d1f3c,#0a1628);',
      'border:1px solid rgba(30,143,255,.22);border-radius:18px;padding:34px 28px;',
      'box-shadow:0 26px 70px rgba(0,0,0,.6);font-family:inherit;}',
      '.ff-quota-card h2{font-size:1.15rem;color:#e8eefc;margin:0 0 10px;font-weight:650;}',
      '.ff-quota-card p{font-size:.86rem;line-height:1.65;color:#93a4bd;margin:0 0 22px;}',
      '.ff-quota-cta{display:block;background:linear-gradient(135deg,#1e8fff,#0d6efd);color:#fff;',
      'text-decoration:none;font-weight:600;font-size:.9rem;padding:12px 18px;border-radius:10px;',
      'margin-bottom:12px;}',
      '.ff-quota-cta:hover{filter:brightness(1.08);}',
      '.ff-quota-later{display:inline-block;color:#7f90aa;font-size:.8rem;text-decoration:none;',
      'border-bottom:1px solid rgba(127,144,170,.35);padding-bottom:1px;}'
    ].join('');
    document.head.appendChild(style);

    wall = document.createElement('div');
    wall.className = 'ff-quota-wall';
    wall.innerHTML =
      '<div class="ff-quota-card">' +
        '<h2>That is your hour for today</h2>' +
        '<p>Guests get one hour of listening a day. A free account removes the limit ' +
        '— no card, no ads, nothing to cancel.</p>' +
        '<a class="ff-quota-cta" href="/?join=1">Create a free account</a>' +
        '<a class="ff-quota-later" href="#" id="ff-quota-dismiss">Not now</a>' +
      '</div>';
    document.body.appendChild(wall);
    document.body.style.overflow = 'hidden';

    document.getElementById('ff-quota-dismiss').addEventListener('click', function (e) {
      e.preventDefault();
      wall.remove();
      wall = null;
      document.body.style.overflow = '';
    });
  }

  function hitWall() {
    if (left > 0) return;
    try { audio.pause(); } catch (e) {}
    buildWall();
  }

  /* ---------- counting ---------- */
  // Wall-clock while playing, not tick counts: background tabs throttle timers,
  // and a throttled interval would quietly hand out extra minutes.
  var playingSince = null;

  function commit() {
    if (playingSince === null) return;
    left -= (Date.now() - playingSince) / 1000;
    playingSince = null;
    if (left < 0) left = 0;
    persist();
    hitWall();
  }

  audio.addEventListener('play', function () {
    if (left <= 0) { hitWall(); return; }
    if (playingSince === null) playingSince = Date.now();
  });
  audio.addEventListener('pause', commit);
  audio.addEventListener('ended', commit);
  window.addEventListener('pagehide', commit);

  setInterval(function () {
    if (playingSince !== null && left - (Date.now() - playingSince) / 1000 <= 0) commit();
  }, 1000);

  if (left <= 0) hitWall();
})();
