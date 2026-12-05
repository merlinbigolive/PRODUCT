import React, { useCallback, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { TextRevealPreviewScreen } from './src/screens/TextRevealPreviewScreen';
import { MEEiTextRevealTheme } from './src/theme/theme';

const MEEiTextRevealPreviewApp: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [replayKey, setReplayKey] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const handleReplay = useCallback(() => {
    setReplayKey((prev) => prev + 1);
  }, []);

  const handleContinueWithGmail = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('MEEi', 'Continue With Gmail pressed');
    }, 450);
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar style="light" translucent />
      <TextRevealPreviewScreen
        replayKey={replayKey}
        loading={loading}
        onContinueWithGmail={handleContinueWithGmail}
      />

      <Pressable
        onPress={handleReplay}
        accessibilityRole="button"
        accessibilityLabel="Replay Text Reveal Preview"
        style={[
          styles.replayButton,
          {
            top: Math.max(insets.top + 10, 18),
            right: Math.max(insets.right + 16, 20),
          },
        ]}
      >
        <Text style={styles.replayText}>Replay</Text>
      </Pressable>
    </View>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <MEEiTextRevealPreviewApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: MEEiTextRevealTheme.colors.canvas,
  },
  replayButton: {
    position: 'absolute',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: MEEiTextRevealTheme.radii.pill,
    backgroundColor: MEEiTextRevealTheme.colors.replayBg,
    borderWidth: 1,
    borderColor: MEEiTextRevealTheme.colors.cardBorder,
  },
  replayText: {
    color: MEEiTextRevealTheme.colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});
