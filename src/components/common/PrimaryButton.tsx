import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import { colors } from '../../theme/colors'
import { spacing } from '../../theme/spacing'

export const PrimaryButton: React.FC<{ title: string; onPress?: () => void; style?: any }> = ({ title, onPress, style }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={style}>
      <LinearGradient
        colors={[colors.gradientStart, colors.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.btn}
      >
        <Text style={styles.label}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    // pill width controlled by parent; we limit maxWidth for desktop
    marginTop: spacing.lg,
    width: '100%',
    maxWidth: 580,
    alignSelf: 'center',
  },
  label: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
})
