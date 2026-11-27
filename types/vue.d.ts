// Vue 3 / Nuxt / Laravel Inertia Vue GlobalComponents augmentation for <kinetix-*> tags
import type { DefineComponent } from 'vue';
import type { KinetixElementAttributes } from './kinetix';

type VueKinetixComponents = {
  [K in keyof KinetixElementAttributes]: DefineComponent<KinetixElementAttributes[K]>;
};

declare module 'vue' {
  export interface GlobalComponents extends VueKinetixComponents {}
}
