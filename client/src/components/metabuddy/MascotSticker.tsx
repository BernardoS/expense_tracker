import { AlertTriangle, Smile } from 'lucide-react';
import { mascotStates, type MascotState } from './mascotAssets';

export default function MascotSticker({ state }: { state: MascotState }) {
  const FallbackIcon = state === 'positive' ? Smile : AlertTriangle;
  return (
    <div className="flex h-[88px] w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-border bg-white">
      <img src={mascotStates[state].src} alt="" className="h-[76px] w-[76px] object-contain" onError={(event) => { event.currentTarget.style.display = 'none'; const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.style.display = 'block'; }} />
      <FallbackIcon aria-hidden="true" className="hidden h-8 w-8 text-foreground" />
    </div>
  );
}
