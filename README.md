# BricVest Investor — React Native Mockup

Pixel-faithful React Native rebuild of the BricVest Investor App design canvas. **UI only — no backend integration.**

## Stack

- Expo SDK 52 + TypeScript 5.3
- React Navigation 7 (native-stack + bottom-tabs)
- `expo-linear-gradient` · `react-native-svg` · `lucide-react-native`

## Install & run

```bash
cd BricVestInvestor
npm install
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # browser preview
```

## Flow map (40 screens)

| Flow | Entry | Screens |
| --- | --- | --- |
| **Onboarding & KYC** | `Splash` → tap → `Onboarding` | Splash, Onboarding (3-slide), UserType, Register, Login, KycIntro, KycBvn, KycDocument, KycSelfie, KycAddress, KycStatus |
| **Discovery** | `Main` → Explore tab | Home, PropertyList, PropertySearch, PropertyDetail, ConstructionTracker |
| **Investment** | `PropertyDetail` → "Invest now" | InvestSelect → InvestCalculator → InvestReview → PaymentMethod → PaymentProcess → EscrowStatus → InvestSuccess |
| **Portfolio** | Portfolio tab | Portfolio, PortfolioProperty, ReturnsHistory, OwnershipCert |
| **Wallet** | Wallet tab | Wallet, TopUp, TransactionHistory, FxConversion, BankAccounts |
| **Mortgage** | Loans tab | MortgageIntro, MortgagePrequal, LoanOffers, LoanDetail |
| **Profile** | Profile tab | Profile, EditProfile, Security, Documents, Referral, Notifications, Help, Settings |

## File layout

```
src/
  theme/      tokens.ts (palette, colors, radius, spacing, shadow)
              type.ts (text style presets)
  components/ shared primitives: Btn, Card, Pill, PageHeader, Tabs, Avatar,
              Eyebrow, Display, Progress, Spark, ImgBox, Field, Toggle,
              Screen (SafeArea + ScrollView), Stepper, Logo
  data/       properties.ts (mock catalogue), format.ts (₦/$/£/% helpers)
  navigation/ RootNavigator (Onboarding | Main | InvestStack[modal])
              MainTabs (5 tabs, each owning a stack)
  screens/    onboarding/, kyc/, discovery/, investment/,
              portfolio/, wallet/, mortgage/, profile/
App.tsx       GestureHandlerRootView → SafeAreaProvider → NavigationContainer
```

## Design system

Tokens map directly to the handoff PRD (`tokens.ts`):
- **Royal palette** purple is the default — Indigo/Forest/Ember presets can be added later by remapping `palette`.
- Tap targets: 38–44 px (meets 44 px iOS minimum).
- Numeric values use `fontFamily: 'Courier'` for tabular alignment (swap to JetBrains Mono via `expo-font` for production).
- Decorative italic serif (certificate, ROI projection, referral hero) currently uses Georgia — swap to Instrument Serif via `expo-font`.

## Mock data

All static — sourced from `src/data/properties.ts`:
- 5 properties (Lagos, FCT, Oyo) with full developer/yield/gallery data
- Portfolio summary with 9-month value history
- Fixed FX rates (₦1,490 = $1)

Property imagery loads from `images.unsplash.com` — replace with rights-cleared assets before shipping.

## What's intentionally **not** implemented

This is a mockup, so:
- No API calls, no TanStack Query, no Zustand store
- No form validation (`react-hook-form` + Zod stubs only)
- No biometric auth, camera, or liveness check
- No payment SDK (Stripe / Paystack / Flutterwave) integration
- No KYC polling, no escrow polling, no FX rate refresh
- Most interactions navigate or toggle local state only

See the handoff `README.md` (in the source zip) for the full PRD-aligned implementation contract when integrating backend.
