import { useMotionPreference } from '../../app/providers/MotionProvider';
import { Icon } from './Icon';

export function MotionControl() {
  const { enabled, reduced, toggle } = useMotionPreference();
  return (
    <button
      className="motion-control"
      type="button"
      aria-label="Animated effects"
      aria-pressed={enabled}
      disabled={reduced}
      title={reduced ? 'Reduced motion follows your system preference' : enabled ? 'Pause animated effects' : 'Enable animated effects'}
      onClick={toggle}
    >
      <Icon name={enabled ? 'pause' : 'play'} />
      <span>Effects <span className="motion-control-state">{enabled ? 'on' : 'off'}</span></span>
    </button>
  );
}
