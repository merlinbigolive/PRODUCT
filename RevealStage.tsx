import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

interface RevealStageProps {
  children: React.ReactNode;
  delayMs: number;
  replayKey: number;
  offsetY?: number;
}

export const RevealStage: React.FC<RevealStageProps> = ({
  children,
  delayMs,
  replayKey,
  offsetY = 20,
}) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(offsetY);
  const scale = useSharedValue(0.96);

  useEffect(() => {
    opacity.value = 0;
    translateY.value = offsetY;
    scale.value = 0.96;

    const animConfig = {
      duration: 540,
      easing: Easing.out(Easing.cubic),
    };

    opacity.value = withDelay(delayMs, withTiming(1, animConfig));
    translateY.value = withDelay(delayMs, withTiming(0, animConfig));
    scale.value = withDelay(delayMs, withTiming(1, animConfig));
  }, [delayMs, replayKey, offsetY, opacity, translateY, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return <Animated.View style={[styles.container, animatedStyle]}>{children}</Animated.View>;
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
});
