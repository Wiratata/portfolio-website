import FrameCycle from './FrameCycle.component';

// A small window in the headline that cuts between projects and opens the reel.
const InlineReel = ({ onPlay }) => (
  <button type="button" className="inline-reel" aria-label="Play showreel" onClick={onPlay}>
    <FrameCycle size="mqdefault" />
    <span aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3v18l15-9z" /></svg></span>
  </button>
);

export default InlineReel;
