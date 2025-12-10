import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Platform, StyleSheet, TextInput, View } from 'react-native'
import { colors } from '../../theme/colors'
import { spacing } from '../../theme/spacing'

export const TextInputField: React.FC<{
  icon?: string
  placeholder?: string
  secure?: boolean
  value?: string
  onChangeText?: (t: string) => void
}> = ({ icon = 'person-outline', placeholder, secure = false, value, onChangeText }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon as any} size={20} color={colors.border} />
      </View>

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        secureTextEntry={secure}
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground, // semi-transparent
    paddingHorizontal: spacing.md,
    paddingVertical: 14, // taller input
    borderRadius: 12, // bigger radius
    marginBottom: spacing.md,
  },
  iconWrap: {
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  input: {
    flex: 1,
    marginLeft: 4,
    color: colors.textPrimary,
    fontSize: 16,
    // remove default web border if present
    ...Platform.select({
      default: { outlineWidth: 0 },
    }) as any,
  },
})
