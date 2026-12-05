import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { MEEiTextRevealTheme } from '../theme/theme';

interface ContinueGmailCtaProps {
  label?: string;
  loading?: boolean;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ContinueGmailCta: React.FC<ContinueGmailCtaProps> = ({
  label = 'Continue With Gmail',
  loading = false,
  onPress,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPressIn={() => {
        scale.value = withSpring(0.96, { damping: 18, stiffness: 320 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 18, stiffness: 320 });
      }}
      style={[styles.button, animatedStyle]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={MEEiTextRevealTheme.colors.ctaText} />
      ) : (
        <View style={styles.content}>
          <View style={styles.googleBadge}>
            <Text style={styles.googleLetter}>G</Text>
          </View>
          <Text style={styles.label} maxFontSizeMultiplier={1.2}>
            {label}
          </Text>
        </View>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    minWidth: 236,
    paddingHorizontal: MEEiTextRevealTheme.spacing.lg,
    borderRadius: MEEiTextRevealTheme.radii.button,
    backgroundColor: MEEiTextRevealTheme.colors.ctaBg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 6,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  googleBadge: {
    width: 24,
    height: 24,
    borderRadius: MEEiTextRevealTheme.radii.pill,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleLetter: {
    fontSize: 14,
    fontWeight: '800',
    color: MEEiTextRevealTheme.colors.ctaAccent,
  },
  label: {
    fontSize: MEEiTextRevealTheme.typography.ctaSize,
    fontWeight: '700',
    color: MEEiTextRevealTheme.colors.ctaText,
    letterSpacing: 0.2,
  },
});
