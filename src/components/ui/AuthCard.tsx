import React from 'react'
import { Platform, StyleSheet, View } from 'react-native'
import { colors } from '../../theme/colors'
import { spacing } from '../../theme/spacing'

export const AuthCard: React.FC<{ children: React.ReactNode; style?: any }> = ({ children, style }) => {
  return (
    <View style={[styles.wrapper]}>
      {/* Subtle inner gradient/overlay can be added as absolutely positioned below children */}
      <View style={[styles.card, style]}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
    marginTop: spacing.xl,
    // limit card width for large screens
    paddingHorizontal: spacing.lg,
  },
  card: {
    width: '100%',
    maxWidth: 420, // narrower card like figma
    padding: spacing.xl,
    paddingTop: spacing.xl + 8,
    backgroundColor: colors.cardBackground,
    // heavy asymmetric rounded corners like figma:
    borderTopLeftRadius: 36,
    borderTopRightRadius: 100,
    borderBottomRightRadius: 25,
    borderBottomLeftRadius: 33,
    // inner dark look: use shadow on web/native
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
      },
      android: {
        elevation: 12,
      },
      default: {
        // web: subtle box-shadow
        boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
      } as any,
    }),
    overflow: 'hidden',
  },
})
