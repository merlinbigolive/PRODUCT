import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ContinueGmailCta } from '../components/ContinueGmailCta';
import { MEEiBrandReveal } from '../components/MEEiBrandReveal';
import { RevealStage } from '../components/RevealStage';
import { MEEiTextRevealTheme } from '../theme/theme';

interface TextRevealPreviewScreenProps {
  replayKey: number;
  loading?: boolean;
  onContinueWithGmail: () => void;
}

export const TextRevealPreviewScreen: React.FC<TextRevealPreviewScreenProps> = ({
  replayKey,
  loading = false,
  onContinueWithGmail,
}) => {
  return (
    <View style={styles.previewFrame}>
      <View pointerEvents="none" style={styles.topGlow} />
      <View pointerEvents="none" style={styles.bottomGlow} />

      <SafeAreaView
        edges={['top', 'bottom', 'left', 'right']}
        style={styles.safeArea}
      >
        <View style={styles.centerStage}>
          <RevealStage delayMs={120} replayKey={replayKey} offsetY={22}>
            <MEEiBrandReveal
              brandName="MEEi"
              tagline="Social Live Gossip Fun"
            />
          </RevealStage>

          <View style={styles.gap} />

          <RevealStage delayMs={360} replayKey={replayKey} offsetY={18}>
            <ContinueGmailCta
              label="Continue With Gmail"
              loading={loading}
              onPress={onContinueWithGmail}
            />
          </RevealStage>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  previewFrame: {
    flex: 1,
    backgroundColor: MEEiTextRevealTheme.colors.canvas,
    overflow: 'hidden',
  },
  topGlow: {
    position: 'absolute',
    top: -110,
    alignSelf: 'center',
    width: 320,
    height: 320,
    borderRadius: MEEiTextRevealTheme.radii.pill,
    backgroundColor: MEEiTextRevealTheme.colors.glowBlue,
  },
  bottomGlow: {
    position: 'absolute',
    bottom: -120,
    alignSelf: 'center',
    width: 340,
    height: 340,
    borderRadius: MEEiTextRevealTheme.radii.pill,
    backgroundColor: MEEiTextRevealTheme.colors.glowCyan,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: MEEiTextRevealTheme.spacing.lg,
  },
  centerStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gap: {
    height: MEEiTextRevealTheme.spacing.xl,
  },
});
