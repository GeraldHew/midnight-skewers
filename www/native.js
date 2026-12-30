/* iPhone extras. In a normal browser every function here quietly does nothing. */
window.native = (() => {
  const plugins = window.Capacitor?.Plugins || {}, KEYS = ['midnight-skewers', 'midnight-skewers-night'], prefs = plugins.Preferences, h = plugins.Haptics;
  /* iOS may clear web storage when space is short, so progress is also kept in the app's own settings. */
  try {
    if (prefs && !localStorage.getItem(KEYS[0])) Promise.all(KEYS.map(key => prefs.get({key}))).then(all => {
      if (!all[0]?.value || localStorage.getItem(KEYS[0])) return;
      all.forEach((r, i) => r?.value && localStorage.setItem(KEYS[i], r.value));
      location.reload();
    }).catch(() => {});
  } catch {}
  /* Apple's Game Center rankings. These ids must match App Store Connect exactly. "daily" is a recurring leaderboard that resets every day. */
  const gc = plugins.GameCenter, BOARDS = {market: 'com.midnightskewers.market', harbour: 'com.midnightskewers.harbour', daily: 'com.midnightskewers.daily'};
  return {
    app: true,
    keep(i, value) { prefs?.set({key: KEYS[i], value}).catch(() => {}); },
    join() { return gc ? gc.signIn({}).then(r => !!r?.signedIn).catch(() => false) : Promise.resolve(false); },
    rank(board, score) { if (gc && score > 0) gc.submit({id: BOARDS[board], score: Math.round(score)}).catch(() => {}); },
    show(board) { return gc ? gc.show({id: BOARDS[board]}).then(() => true).catch(() => false) : Promise.resolve(false); },
    /* the world top 10: {entries, mine}, or {why: 'signin' | 'failed'} */
    top(board) {
      if (!gc) return Promise.resolve({why: 'failed'});
      const wait = new Promise(done => setTimeout(done, 12000, {why: 'failed'}));
      return Promise.race([wait, gc.top({id: BOARDS[board]}).then(r => ({entries: r?.entries || [], mine: r?.mine})).catch(e => ({why: e?.code === 'SIGNIN' ? 'signin' : 'failed'}))]);
    },
    buzz(kind) {
      if (!h) return;
      const hit = style => h.impact({style}).catch(() => {});
      if (kind === 'win') h.notification({type: 'SUCCESS'}).catch(() => {});
      else if (kind === 'lose') h.notification({type: 'ERROR'}).catch(() => {});
      else hit({tap: 'LIGHT', sale: 'MEDIUM', big: 'HEAVY'}[kind]);
    },
  };
})();
