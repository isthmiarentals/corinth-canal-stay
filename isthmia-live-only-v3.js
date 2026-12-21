(() => {
  const box = document.querySelector('[data-ist-live-channel]');
  if (!box || !box.dataset.istLiveChannel) return;
  const message = box.querySelector('[data-live-status]');
  if (!message) return;
  const connecting = message.textContent;
  const offlineText = message.dataset.liveOffline;
  let player, frame, timeout, retry, apiDeadline, generation = 0;
  Object.assign(message.style, {
    position:'absolute', inset:'0', zIndex:'1',
    display:'grid', placeItems:'center', background:'#0d373a'
  });
  function offline(delay = 45000) {
    generation++;
    clearTimeout(timeout);
    clearTimeout(retry);
    apiDeadline = undefined;
    message.textContent = offlineText;
    message.style.display = 'grid';
    if (player) try { player.destroy(); } catch {}
    frame?.remove();
    player = frame = undefined;
    retry = setTimeout(start, delay);
  }
  function show() {
    clearTimeout(timeout);
    message.style.display = 'none';
  }
  function start() {
    clearTimeout(retry);
    if (document.hidden || frame) return;
    message.textContent = connecting;
    message.style.display = 'grid';
    if (!window.YT || !window.YT.Player) {
      apiDeadline ??= Date.now() + 24000;
      if (Date.now() >= apiDeadline) { offline(); return; }
      retry = setTimeout(start, 1000);
      return;
    }
    apiDeadline = undefined;
    const current = ++generation;
    // The channel's live endpoint selects the current broadcast, never a fixed replay ID.
    const src = new URL('https://www.youtube-nocookie.com/embed/live_stream');
    for (const [k,v] of Object.entries({
      channel:box.dataset.istLiveChannel, autoplay:'1', mute:'1',
      playsinline:'1', enablejsapi:'1', rel:'0', origin:location.origin
    })) src.searchParams.set(k,v);
    frame = document.createElement('iframe');
    frame.title = 'Isthmia Live Cam on YouTube';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    Object.assign(frame.style,{position:'absolute',top:'50%',left:'0',transform:'translateY(-50%)'});
    frame.src = src.href;
    box.prepend(frame);
    timeout = setTimeout(offline, 24000);
    try {
      player = new window.YT.Player(frame, {
        events: {
          onReady(event) {
            if (current !== generation) return;
            event.target.mute();
            event.target.playVideo();
          },
          onAutoplayBlocked() {
            if (current === generation) show();
          },
          onError() { if (current === generation) offline(); },
          onStateChange(event) {
            if (current !== generation) return;
            if (event.data === 0) offline();
            else if (event.data === 1) show();
            else if (event.data === 3 && message.style.display === 'none') {
              clearTimeout(timeout);
              timeout = setTimeout(offline, 24000);
            }
          }
        }
      });
    } catch { offline(); }
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !frame) start();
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
