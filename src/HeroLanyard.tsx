import { useEffect, useRef, useState } from 'react';
import { type MotionValue, useMotionValueEvent } from 'framer-motion';
import { sitePath } from './site-path';

const portrait = sitePath('assets/chen-hero-breakout.webp');
const cardFront = sitePath('assets/lanyard-card-front.webp');
const cardBack = sitePath('assets/lanyard-card-back.webp');
const strapArt = sitePath('assets/lanyard-strap.webp');
type LanyardComponent = typeof import('./vendor/Lanyard')['default'];

export function HeroLanyard({ reduced, progress }: { reduced: boolean | null; progress: MotionValue<number> }) {
  const framingTarget = useRef<HTMLDivElement>(null);
  const [Lanyard, setLanyard] = useState<LanyardComponent | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [active, setActive] = useState(() => progress.get() < .31);
  useMotionValueEvent(progress, 'change', value => setActive(value < .31));

  useEffect(() => {
    if (reduced) return;

    let disposed = false;
    import('./vendor/Lanyard').then(
      module => {
        if (!disposed) setLanyard(() => module.default);
      },
      () => {
        if (!disposed) setStatus('unavailable');
      },
    );
    return () => { disposed = true; };
  }, [reduced]);

  const ready = status === 'ready';
  const showFallback = reduced || status === 'unavailable';

  return (
    <>
      <div className="folio-window" ref={framingTarget}>
        {showFallback && (
          <>
            <span className="folio-window-frame" style={{ backgroundImage: `url("${cardFront}")` }} aria-hidden="true" />
            <span className="folio-window-character">
              <img src={portrait} alt="卡片中的陈小黑三维人物形象" width="470" height="1000" fetchPriority="high" />
            </span>
          </>
        )}
      </div>
      {!showFallback && Lanyard && (
        <div className="folio-lanyard-render" data-ready={ready} aria-hidden={!ready}>
          <Lanyard
            portraitImage={portrait}
            frontImage={cardFront}
            backImage={cardBack}
            strapImage={strapArt}
            framingTarget={framingTarget}
            label="陈小黑的人物挂件，按回车或空格翻面"
            onReady={() => setStatus('ready')}
            onUnavailable={() => setStatus('unavailable')}
            active={active}
            cardColor="#e7f1e5"
            strapColor="#233a2e"
            strapWidth={.42}
            cornerRadius={.79}
            damping={.64}
            elasticity={.45}
            breeze={0}
            interactive={active}
            intro
            finish="matte"
          />
        </div>
      )}
    </>
  );
}
