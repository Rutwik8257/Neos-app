import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export const ScreenContainer: React.FC<{ children: React.ReactNode; background?: string }> = ({
  children,
  background = colors.background,
}) => {
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: background }]}>
      <View style={styles.inner}>{children}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: spacing.lg },
});
