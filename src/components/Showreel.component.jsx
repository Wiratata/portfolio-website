import { useEffect, useRef, useState } from 'react';
import FrameCycle from './FrameCycle.component';
import { cover, showreel } from '../data/projects';

const player = 'https://www.youtube-nocookie.com';
const src = `${player}/embed/${showreel.id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${showreel.id}&playsinline=1&rel=0&iv_load_policy=3&disablekb=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Browsers keep sound off until the visitor has clicked or pressed a key once.
const soundAllowed = () => navigator.userActivation?.hasBeenActive ?? true;

const post = (frame, message) => frame.current?.contentWindow?.postMessage(JSON.stringify(message), player);
const command = (frame, func, ...args) => post(frame, { event: 'command', func, args });

// YouTube shows its title and buttons for the first seconds of playback, so
// stills from the work cover the player until it is really playing and they
// have faded. If the video is blocked or never starts, the stills simply stay.
const AmbientReel = ({ sound, onSoundBlocked }) => {
  const frameRef = useRef(null);
  const soundRef = useRef(false);
  const volumeRef = useRef(0);
  const blockedRef = useRef(onSoundBlocked);
  const [playing, setPlaying] = useState(false);
  const [clean, setClean] = useState(false);
  const [loops, setLoops] = useState(0);

  useEffect(() => { blockedRef.current = onSoundBlocked; }, [onSoundBlocked]);

  useEffect(() => {
    let heard = false;
    let duration = 0;
    let looping = false;
    // The player ignores this until it is ready, so repeat it until it answers.
    const hello = setInterval(() => { if (!heard) post(frameRef, { event: 'listening' }); }, 400);

    const listen = ({ source, origin, data }) => {
      if (origin !== player || source !== frameRef.current?.contentWindow || typeof data !== 'string') return;
      let info;
      try { info = JSON.parse(data).info; } catch { return; }
      heard = true;
      if (!info) return;
      if (info.duration) duration = info.duration;
      // Jump back just before the end, where YouTube would show its own screen.
      // The jump brings its buttons up too, so the stills cover it again.
      const nearEnd = duration > 0 && info.currentTime > duration - 1;
      if (nearEnd && !looping) {
        setClean(false);
        setLoops((count) => count + 1);
        command(frameRef, 'seekTo', 0, true);
      }
      if (info.currentTime !== undefined) looping = nearEnd;

      const state = info.playerState;
      if (state === 1) {
        setPlaying(true);
        command(frameRef, 'unloadModule', 'captions');
      } else if (state === 2 || state === 5) {
        // Nothing here pauses it, so the browser did: go silent and carry on.
        if (soundRef.current) blockedRef.current();
        command(frameRef, 'mute');
        command(frameRef, 'playVideo');
      } else if (state === 0 || state === -1) {
        setPlaying(false);
        setClean(false);
        command(frameRef, 'playVideo');
      }
    };
    const resume = () => { if (!document.hidden) command(frameRef, 'playVideo'); };
    window.addEventListener('message', listen);
    document.addEventListener('visibilitychange', resume);
    return () => {
      clearInterval(hello);
      window.removeEventListener('message', listen);
      document.removeEventListener('visibilitychange', resume);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setClean(true), 4000);
    return () => clearTimeout(timer);
  }, [playing, loops]);

  // Fade, so sound never jumps in or cuts off.
  useEffect(() => {
    soundRef.current = sound;
    if (!sound && volumeRef.current === 0) return;
    if (sound) {
      command(frameRef, 'setVolume', volumeRef.current);
      command(frameRef, 'unMute');
    }
    const timer = setInterval(() => {
      volumeRef.current = Math.min(Math.max(volumeRef.current + (sound ? 8 : -16), 0), 80);
      command(frameRef, 'setVolume', volumeRef.current);
      if (volumeRef.current === 0) command(frameRef, 'mute');
      if (volumeRef.current === 0 || volumeRef.current === 80) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [sound]);

  return (
    <>
      <iframe ref={frameRef} src={src} title="Showreel" tabIndex={-1} allow="autoplay; encrypted-media" />
      {!clean && <FrameCycle />}
    </>
  );
};

// The reel fills the screen, then scrolling shrinks it into the gap between the
// words while they come into focus. It loads as it gets near and then keeps playing
// by itself. Pointing at it turns the sound on; a tap or click does the same.
const Showreel = () => {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const wordsRef = useRef(null);
  const slotRef = useRef(null);
  const reelRef = useRef(null);
  const [near, setNear] = useState(false);
  const [started, setStarted] = useState(() => !reducedMotion());
  const [sound, setSound] = useState(false);
  const [needsClick, setNeedsClick] = useState(() => !soundAllowed() || !window.matchMedia('(hover: hover)').matches);

  // The first click or key press anywhere is what lets hovering play sound.
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const allow = () => setNeedsClick(false);
    window.addEventListener('click', allow, { once: true });
    window.addEventListener('keyup', allow, { once: true });
    return () => {
      window.removeEventListener('click', allow);
      window.removeEventListener('keyup', allow);
    };
  }, []);

  // Only a mouse that really moved counts, not the reel scrolling under it.
  const handleMove = ({ pointerType, movementX, movementY }) => {
    if (pointerType !== 'mouse' || sound || !started || !(movementX || movementY)) return;
    if (soundAllowed()) setSound(true);
    else setNeedsClick(true);
  };
  const handleLeave = ({ pointerType }) => { if (pointerType === 'mouse') setSound(false); };
  const handleClick = () => {
    setStarted(true);
    setNeedsClick(!window.matchMedia('(hover: hover)').matches);
    setSound(!sound);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) setSound(false); }, { threshold: 0.2 });
    observer.observe(reelRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '50%' });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const draw = () => {
      const stage = stageRef.current?.getBoundingClientRect();
      if (!stage) return;
      const slot = slotRef.current.getBoundingClientRect();
      const track = trackRef.current.getBoundingClientRect();
      const travel = (track.height - stage.height) * 0.75;
      const progress = travel < 1 ? 1 : Math.min(Math.max((stage.top - track.top) / travel, 0), 1);
      const x = slot.left + slot.width / 2 - (stage.left + stage.width / 2);
      const y = slot.top + slot.height / 2 - (stage.top + stage.height / 2);
      const scale = 1 + (slot.width / reelRef.current.offsetWidth - 1) * progress;
      reelRef.current.style.transform = `translate(${x * progress}px, ${y * progress}px) scale(${scale})`;
      wordsRef.current.style.opacity = Math.min(Math.max((progress - 0.15) * 3, 0), 1);
      wordsRef.current.style.filter = progress < 1 ? `blur(${(1 - progress) * 0.16}em)` : '';
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    draw();
    const resize = new ResizeObserver(schedule);
    resize.observe(stageRef.current);
    resize.observe(wordsRef.current);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  return (
    <section ref={trackRef} aria-label="Showreel" className="reel-track">
      <div ref={stageRef} className="reel-stage">
        <h2 ref={wordsRef} className="reel-words">
          <span className="reel-line"><span>Motion</span><span ref={slotRef} className="reel-slot" /><span>design<span className="md:hidden"> &amp;</span></span></span>
          <span className="block"><span className="max-md:hidden">&amp; </span>front-end <span className="max-md:block">code</span></span>
        </h2>
        <div ref={reelRef} className="reel" onPointerMove={handleMove} onPointerLeave={handleLeave} onClick={handleClick}>
          <img src={cover(showreel)} alt="" />
          {near && started && <AmbientReel sound={sound} onSoundBlocked={() => { setSound(false); setNeedsClick(true); }} />}
        </div>
        <button type="button" className="reel-hint" aria-pressed={sound} aria-label="Showreel sound" onClick={handleClick}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor" />
            <path d={sound ? 'M15.500 9a4.200 4.200 0 0 1 0 6m2.500-8.500a7.800 7.800 0 0 1 0 11' : 'm16 9.500 5 5m0-5-5 5'} />
          </svg>
          {sound ? 'Sound on' : needsClick ? 'Press the video for sound' : 'Hover the video for sound'}
        </button>
      </div>
    </section>
  );
};

export default Showreel;
