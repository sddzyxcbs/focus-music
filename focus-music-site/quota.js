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
  var HINT_KEY = 'ffQuotaHint';
  var MAX_FREE = 3600;
  var WARN_AT = 300; // five minutes left

  var audio = document.getElementById('real-audio');
  if (!audio) return;

  function today() {
    return new Date().toDateString();
  }

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  function isMember() {
    return read(MEMBER_KEY) === '1';
  }

  var left = MAX_FREE;
  try {
    var stored = JSON.parse(read(KEY) || 'null');
    if (stored && stored.date === today() && typeof stored.secs === 'number') {
      left = Math.max(0, Math.min(MAX_FREE, stored.secs));
    }
  } catch (e) { /* corrupt entry: start the day fresh */ }

  function persist() {
    write(KEY, JSON.stringify({ date: today(), secs: Math.max(0, Math.round(left)) }));
  }

  if (isMember()) return; // unlimited: nothing to count, nothing to show

  /* ---------- shared styling ---------- */
  if (!document.getElementById('ff-quota-style')) {
    var style = document.createElement('style');
    style.id = 'ff-quota-style';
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
      'border-bottom:1px solid rgba(127,144,170,.35);padding-bottom:1px;}',
      '.ff-quota-strip{position:fixed;left:50%;transform:translateX(-50%);z-index:9000;',
      'display:flex;align-items:center;gap:12px;max-width:calc(100% - 32px);',
      'background:rgba(13,31,60,.94);border:1px solid rgba(30,143,255,.26);border-radius:12px;',
      'padding:10px 14px;box-shadow:0 14px 40px rgba(0,0,0,.5);',
      'font-size:.8rem;color:#b6c4da;backdrop-filter:blur(10px);}',
      '.ff-quota-strip a{color:#6fb2ff;text-decoration:none;font-weight:600;white-space:nowrap;}',
      '.ff-quota-strip a:hover{text-decoration:underline;}',
      '.ff-quota-close{background:none;border:none;color:#6b7d96;cursor:pointer;font-size:1rem;',
      'line-height:1;padding:2px 4px;margin-left:2px;}',
      '.ff-quota-close:hover{color:#c3d1e6;}'
    ].join('');
    document.head.appendChild(style);
  }

  function playerOffset() {
    var bar = document.querySelector('.player-bar');
    var h = bar ? bar.getBoundingClientRect().height : 0;
    return Math.round(h) + 14;
  }

  /* ---------- one-time note explaining the rule ---------- */
  function showHint() {
    var strip = document.createElement('div');
    strip.className = 'ff-quota-strip';
    strip.innerHTML =
      '<span>Guests get <strong>1 hour a day</strong>.</span>' +
      '<a href="/?join=1&next=' + encodeURIComponent(location.pathname) + '">Listen without a limit</a>' +
      '<button class="ff-quota-close" aria-label="Dismiss">&times;</button>';
    document.body.appendChild(strip);
    strip.style.bottom = playerOffset() + 'px';

    strip.querySelector('.ff-quota-close').addEventListener('click', function () {
      strip.remove();
      write(HINT_KEY, '1');
    });
  }

  /* ---------- five minute warning ---------- */
  function showWarning() {
    var strip = document.createElement('div');
    strip.className = 'ff-quota-strip';
    strip.innerHTML =
      '<span>About <strong>5 minutes</strong> of free listening left today.</span>' +
      '<a href="/?join=1&next=' + encodeURIComponent(location.pathname) + '">Create a free account</a>' +
      '<button class="ff-quota-close" aria-label="Dismiss">&times;</button>';
    document.body.appendChild(strip);
    strip.style.bottom = playerOffset() + 'px';

    strip.querySelector('.ff-quota-close').addEventListener('click', function () {
      strip.remove();
    });
    setTimeout(function () { if (strip.parentNode) strip.remove(); }, 12000);
  }

  /* ---------- the wall ---------- */
  var wall = null;

  function buildWall() {
    wall = document.createElement('div');
    wall.className = 'ff-quota-wall';
    wall.innerHTML =
      '<div class="ff-quota-card">' +
        '<h2>That is your hour for today</h2>' +
        '<p>Guests get one hour of listening a day. A free account removes the limit ' +
        '— no card, no ads, nothing to cancel.</p>' +
        '<a class="ff-quota-cta" href="/?join=1&next=' +
          encodeURIComponent(location.pathname) + '">Create a free account</a>' +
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
    if (left > 0 || wall) return;
    try { audio.pause(); } catch (e) {}
    buildWall();
  }

  /* ---------- counting ---------- */
  // Wall-clock while playing, not tick counts: background tabs throttle timers,
  // and a throttled interval would quietly hand out extra minutes.
  var playingSince = null;
  var warned = false;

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
    if (playingSince === null) return;
    var remaining = left - (Date.now() - playingSince) / 1000;
    if (!warned && remaining <= WARN_AT && remaining > 0) {
      warned = true;
      showWarning();
    }
    if (remaining <= 0) commit();
  }, 1000);

  if (left <= 0) hitWall();
  else if (!read(HINT_KEY)) showHint();
})();
