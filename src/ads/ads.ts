import mobileAds, { AdEventType, InterstitialAd, RewardedAd, RewardedAdEventType, TestIds } from 'react-native-google-mobile-ads';
import { canShowInterstitial } from '../domain/adPolicy';

const PRODUCTION_ADS = process.env.EXPO_PUBLIC_ADS === 'production';

export const bannerAdId = PRODUCTION_ADS ? 'ca-app-pub-9218769381944425/2583373193' : TestIds.ADAPTIVE_BANNER;
const interstitialAdId = PRODUCTION_ADS ? 'ca-app-pub-9218769381944425/3386579382' : TestIds.INTERSTITIAL;
const rewardedAdId = PRODUCTION_ADS ? 'ca-app-pub-9218769381944425/6103168363' : TestIds.REWARDED;

export const adRequest = { keywords: ['jogos', 'games', 'festa', 'amigos', 'bebida', 'sorte'] };

const interstitial = InterstitialAd.createForAdRequest(interstitialAdId, adRequest);
const rewarded = RewardedAd.createForAdRequest(rewardedAdId, adRequest);
let lastInterstitialAt: number | null = null;

export function initAds(): void {
  mobileAds()
    .initialize()
    .then(() => {
      interstitial.addAdEventListener(AdEventType.CLOSED, () => interstitial.load());
      interstitial.addAdEventListener(AdEventType.ERROR, () => setTimeout(() => interstitial.load(), 60_000));
      rewarded.addAdEventListener(AdEventType.CLOSED, () => rewarded.load());
      rewarded.addAdEventListener(AdEventType.ERROR, () => setTimeout(() => rewarded.load(), 60_000));
      interstitial.load();
      rewarded.load();
    });
}

export function maybeShowInterstitial(): void {
  const now = Date.now();
  if (!interstitial.loaded || !canShowInterstitial(lastInterstitialAt, now)) return;
  lastInterstitialAt = now;
  interstitial.show();
}

export type RewardedResult = 'earned' | 'skipped' | 'unavailable';

export function showRewarded(onDone: (result: RewardedResult) => void): void {
  if (!rewarded.loaded) {
    onDone('unavailable');
    return;
  }
  let earned = false;
  const offEarned = rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
    earned = true;
  });
  const offClosed = rewarded.addAdEventListener(AdEventType.CLOSED, () => {
    offEarned();
    offClosed();
    lastInterstitialAt = Date.now();
    onDone(earned ? 'earned' : 'skipped');
  });
  rewarded.show().catch(() => {
    offEarned();
    offClosed();
    onDone('unavailable');
  });
}
