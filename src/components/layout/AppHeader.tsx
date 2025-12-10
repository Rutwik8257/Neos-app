import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { spacing } from '../../theme/spacing';
import { AppText } from '../common/AppText';

export const AppHeader: React.FC<{ title?: string; onBack?: ()=>void }> = ({ title='',
  onBack }) => {
  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={onBack}><Ionicons name="arrow-back" size={24} color="#fff" /></TouchableOpacity>
      <AppText variant="title" style={{ marginLeft: spacing.md }}>{title}</AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.lg }
});
