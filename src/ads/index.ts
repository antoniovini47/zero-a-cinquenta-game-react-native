import type { ComponentType } from 'react';
import { PREMIUM } from '../variant';
import type { RewardedResult } from './ads';

type Ads = {
  initAds: () => void;
  maybeShowInterstitial: () => void;
  showRewarded: (onDone: (result: RewardedResult) => void) => void;
  AdBanner: ComponentType;
};

const noAds: Ads = { initAds: () => {}, maybeShowInterstitial: () => {}, showRewarded: (onDone) => onDone('unavailable'), AdBanner: () => null };

// Premium ships without the ads native module, so the module must never be evaluated there.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const ads: Ads = PREMIUM ? noAds : { ...require('./ads'), AdBanner: require('./AdBanner').AdBanner };

export const { initAds, maybeShowInterstitial, showRewarded, AdBanner } = ads;
