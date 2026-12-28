import { Heart } from 'lucide-react';
import { FOOTER } from '../data/birthdayData';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-violet-300/10 px-5 py-10 text-center">
      <div className="mx-auto max-w-md space-y-2">
        <p className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-violet-200/75 sm:text-sm">
          <span>{FOOTER.line}</span>
          <Heart className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        </p>
        <p className="text-[11px] font-semibold tracking-[0.2em] text-amber-300/75 uppercase">
          {FOOTER.date}
        </p>
      </div>
    </footer>
  );
}
