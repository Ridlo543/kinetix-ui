// React 18 & React 19 JSX IntrinsicElements augmentation for raw <kinetix-*> tags
import type * as React from 'react';
import type { KinetixElementAttributes, KinetixElementTagMap } from './kinetix';

export type KinetixIntrinsicElements = {
  [K in keyof KinetixElementTagMap]: React.HTMLAttributes<KinetixElementTagMap[K]> &
    KinetixElementAttributes[K] & {
      ref?: React.Ref<KinetixElementTagMap[K]>;
      children?: React.ReactNode;
      slot?: string;
      part?: string;
    };
};

declare global {
  namespace JSX {
    interface IntrinsicElements extends KinetixIntrinsicElements {}
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends KinetixIntrinsicElements {}
  }
}
