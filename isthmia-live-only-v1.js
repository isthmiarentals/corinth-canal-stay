(() => {
  const box = document.querySelector('[data-ist-live-channel]');
  if (!box || !box.dataset.istLiveChannel) return;
  const message = box.querySelector('[data-live-status]');
  let player, frame, interval, retry, generation = 0;
  let previous, rises, lastRise, startedAt;
  function offline(delay = 45000) {
    generation++;
    clearInterval(interval);
    clearTimeout(retry);
    if (frame) frame.style.visibility = 'hidden';
    message.hidden = false;
    interval = undefined;
    if (player) try { player.destroy(); } catch {}
    frame?.remove();
    player = frame = undefined;
    retry = setTimeout(start, delay);
  }
  function check() {
    if (document.hidden || !player || typeof player.getDuration !== 'function') return;
    const now = performance.now();
    const duration = Number(player.getDuration());
    // YouTube returns elapsed live time here; a recording has a fixed duration.
    if (duration > 0) {
      if (previous != null && duration > previous) {
        if (now - lastRise > 12000) rises = 0;
        rises++;
        lastRise = now;
      } else if (previous != null && duration < previous) {
        offline();
        return;
      }
      previous = duration;
    }
    if (rises >= 2 && now - lastRise <= 12000) {
      frame.style.visibility = 'visible';
      message.hidden = true;
    } else if (now - startedAt > 25000 || (rises > 0 && now - lastRise > 12000)) {
      offline();
    }
  }
  function start() {
    clearTimeout(retry);
    if (document.hidden) return;
    if (!window.YT || !window.YT.Player) {
      retry = setTimeout(start, 1000);
      return;
    }
    if (frame) return;
    const current = ++generation;
    previous = undefined;
    rises = lastRise = 0;
    startedAt = performance.now();
    const src = new URL('https://www.youtube-nocookie.com/embed/live_stream');
    for (const [k,v] of Object.entries({
      channel: box.dataset.istLiveChannel,
      autoplay: '1', mute: '1', playsinline: '1', enablejsapi: '1',
      rel: '0', origin: location.origin
    })) src.searchParams.set(k,v);
    frame = document.createElement('iframe');
    frame.title = 'Isthmia Live Cam on YouTube';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.style.position = 'absolute';
    frame.style.top = '50%';
    frame.style.left = '0';
    frame.style.transform = 'translateY(-50%)';
    frame.style.visibility = 'hidden';
    frame.src = src.href;
    box.prepend(frame);
    try {
      player = new window.YT.Player(frame, {
        events: {
          onReady(event) {
            if (current !== generation) return;
            event.target.mute();
            event.target.playVideo();
          },
          onError() { if (current === generation) offline(); },
          onStateChange(event) {
            if (current === generation && event.data === 0) offline();
          }
        }
      });
      interval = setInterval(check, 2500);
    } catch { offline(); }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (frame) frame.style.visibility = 'hidden';
      message.hidden = false;
      previous = undefined;
      rises = lastRise = 0;
    } else if (!frame) {
      start();
    } else {
      startedAt = performance.now();
    }
  });
  const api = document.createElement('script');
  api.src = 'https://www.youtube.com/iframe_api';
  api.async = true;
  document.head.append(api);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        start();
      }
    }, {rootMargin:'240px'});
    observer.observe(box);
  } else start();
})();
