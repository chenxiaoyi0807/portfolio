import { lazy, Suspense, useRef, useState } from 'react';
import { type MotionValue, useMotionValueEvent } from 'framer-motion';
import { sitePath } from './site-path';

const Lanyard = lazy(() => import('./vendor/Lanyard'));
const portrait = sitePath('assets/chen-hero-breakout.webp');

export function HeroLanyard({ reduced, progress }: { reduced: boolean | null; progress: MotionValue<number> }) {
  const framingTarget = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(() => progress.get() < .31);
  useMotionValueEvent(progress, 'change', value => setActive(value < .31));

  return (
    <>
      <div className="folio-window" ref={framingTarget}>
        {(!ready || reduced) && (
          <>
            <span className="folio-window-frame" aria-hidden="true" />
            <span className="folio-window-character">
              <img src={portrait} alt="卡片中的陈小黑三维人物形象" width="470" height="1000" fetchPriority="high" />
            </span>
          </>
        )}
      </div>
      {!reduced && (
        <div className="folio-lanyard-render" data-ready={ready} aria-hidden={!ready}>
          <Suspense fallback={null}>
            <Lanyard
              portraitImage={portrait}
              framingTarget={framingTarget}
              label="陈小黑的人物挂件，按回车或空格翻面"
              onReady={() => setReady(true)}
              active={active}
              cardColor="#e7f1e5"
              strapColor="#233a2e"
              strapWidth={.42}
              cornerRadius={.79}
              damping={.64}
              elasticity={.45}
              breeze={0}
              interactive={active}
              intro={false}
              finish="matte"
            />
          </Suspense>
        </div>
      )}
    </>
  );
}
