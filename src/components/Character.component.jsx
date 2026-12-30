import { useEffect, useId, useRef, useState } from 'react';

// The original artwork with its pupils painted over and redrawn as SVG, so
// they can follow the cursor. Coordinates are pixels in the 1080px PNG.
const eyes = [
  { pupil: { cx: 249, cy: 655, rx: 23, ry: 31 }, white: { cx: 247, cy: 650, rx: 53, ry: 71 }, reach: [20, 30] },
  { pupil: { cx: 509, cy: 709, rx: 36, ry: 38 }, white: { cx: 511, cy: 709, rx: 83, ry: 82 }, reach: [34, 34] },
];

// He blinks on his own, and squeezes his eyes shut for a moment when pressed.
const Character = ({ alt = '', asleep = false }) => {
  const id = useId();
  const wrapRef = useRef(null);
  const pupilRefs = useRef([]);
  const [shut, setShut] = useState(false);

  useEffect(() => {
    if (!shut) return;
    const timer = setTimeout(() => setShut(false), 900);
    return () => clearTimeout(timer);
  }, [shut]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;

    const look = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = wrapRef.current?.getBoundingClientRect();
        if (!box) return;
        eyes.forEach(({ pupil, reach }, i) => {
          const dx = event.clientX - (box.left + (pupil.cx / 1080) * box.width);
          const dy = event.clientY - (box.top + (pupil.cy / 1080) * box.height);
          const distance = Math.hypot(dx, dy) || 1;
          const pull = Math.min(distance / 220, 1);
          pupilRefs.current[i]?.setAttribute(
            'transform',
            `translate(${(dx / distance) * pull * reach[0]} ${(dy / distance) * pull * reach[1]})`,
          );
        });
      });
    };

    window.addEventListener('pointermove', look, { passive: true });
    return () => {
      window.removeEventListener('pointermove', look);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span ref={wrapRef} onPointerDown={() => setShut(true)} className={`relative block aspect-square w-full select-none ${shut || asleep ? 'is-shut' : ''}`}>
      <img src={`${import.meta.env.BASE_URL}Cartoon Character.png`} alt={alt} width="1080" height="1080" draggable="false" className="size-full" />
      <svg viewBox="0 0 1080 1080" className="absolute inset-0 size-full" aria-hidden="true">
        {eyes.map(({ pupil, white }, i) => (
          <g key={pupil.cx}>
            <clipPath id={`${id}-${i}`}><ellipse {...white} rx={white.rx - 3} ry={white.ry - 3} /></clipPath>
            <ellipse {...pupil} rx={pupil.rx + 3} ry={pupil.ry + 3} fill="#e2e2e2" />
            <g clipPath={`url(#${id}-${i})`}>
              <g ref={(node) => { pupilRefs.current[i] = node; }}>
                <ellipse {...pupil} fill="#5f5526" />
                <circle cx={pupil.cx + 8} cy={pupil.cy - pupil.ry * 0.5} r={pupil.rx * 0.32} fill="#fff" />
              </g>
            </g>
            <g className="lid">
              <ellipse {...white} rx={white.rx + 2} ry={white.ry + 3} fill="#edb389" />
              <path
                d={`M${white.cx - white.rx + 6} ${white.cy + 8}q${white.rx - 6} ${white.ry * 0.55} ${2 * white.rx - 12} 0`}
                fill="none" stroke="#5f5526" strokeWidth="11" strokeLinecap="round"
              />
            </g>
          </g>
        ))}
      </svg>
    </span>
  );
};

export default Character;
