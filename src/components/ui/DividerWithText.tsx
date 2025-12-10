import React from 'react'
import { View } from 'react-native'
import { colors } from '../../theme/colors'
import { spacing } from '../../theme/spacing'
import { AppText } from '../common/AppText'

export const DividerWithText: React.FC<{ text?: string }> = ({ text = 'or' }) => {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: spacing.lg }}>
      <View style={{ flex: 1, height: 1, backgroundColor: colors.accentLeft, opacity: 0.9 }} />
      <AppText style={{ marginHorizontal: spacing.md }}>{text}</AppText>
      <View style={{ flex: 1, height: 1, backgroundColor: colors.accentRight, opacity: 0.9 }} />
    </View>
  )
}
