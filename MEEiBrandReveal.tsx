import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MEEiTextRevealTheme } from '../theme/theme';

interface MEEiBrandRevealProps {
  brandName?: string;
  tagline?: string;
}

export const MEEiBrandReveal: React.FC<MEEiBrandRevealProps> = ({
  brandName = 'MEEi',
  tagline = 'Social Live Gossip Fun',
}) => {
  return (
    <View style={styles.wrapper} accessibilityRole="header">
      <View pointerEvents="none" style={styles.halo} />
      <Text style={styles.brandName} maxFontSizeMultiplier={1.2}>
        {brandName}
      </Text>
      <Text style={styles.tagline} maxFontSizeMultiplier={1.2}>
        {tagline}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: MEEiTextRevealTheme.spacing.md,
  },
  halo: {
    position: 'absolute',
    width: 190,
    height: 82,
    borderRadius: MEEiTextRevealTheme.radii.pill,
    backgroundColor: 'rgba(56, 189, 248, 0.16)',
  },
  brandName: {
    fontSize: MEEiTextRevealTheme.typography.brandSize,
    fontWeight: '800',
    letterSpacing: MEEiTextRevealTheme.typography.brandLetterSpacing,
    color: MEEiTextRevealTheme.colors.textPrimary,
    textAlign: 'center',
  },
  tagline: {
    marginTop: MEEiTextRevealTheme.spacing.xs,
    fontSize: MEEiTextRevealTheme.typography.taglineSize,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: MEEiTextRevealTheme.colors.textSecondary,
    textAlign: 'center',
  },
});
