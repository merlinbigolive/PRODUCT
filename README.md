# MEEi Text Reveal Preview

Dedicated React Native + Expo (TypeScript + Reanimated 4 + Safe Area Context) preview for the centered **MEEi** text reveal stage:

- **MEEi**
- **Social Live Gossip Fun**
- **Continue With Gmail**

## Files

- `App.tsx` — Preview container with Android safe-area insets and `Replay` button.
- `src/theme/theme.ts` — Design tokens for the text reveal preview.
- `src/components/RevealStage.tsx` — Staggered Reanimated 4 reveal wrapper (`opacity`, `translateY`, `scale`).
- `src/components/MEEiBrandReveal.tsx` — Centered `MEEi` title and `Social Live Gossip Fun` tagline.
- `src/components/ContinueGmailCta.tsx` — Centered `Continue With Gmail` button with spring press animation and loading state.
- `src/screens/TextRevealPreviewScreen.tsx` — Full-screen centered text reveal preview screen.
