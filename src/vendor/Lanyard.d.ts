import type { RefObject } from 'react';

declare function Lanyard(props: {
  portraitImage: string;
  frontImage?: string;
  backImage?: string;
  strapImage?: string;
  framingTarget: RefObject<HTMLDivElement>;
  label: string;
  onReady: () => void;
  onUnavailable: () => void;
  active: boolean;
  cardColor: string;
  strapColor: string;
  strapWidth: number;
  cornerRadius: number;
  damping: number;
  elasticity: number;
  breeze: number;
  interactive: boolean;
  intro: boolean;
  finish: 'glossy' | 'matte';
}): JSX.Element;

export default Lanyard;
