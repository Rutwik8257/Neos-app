import React from 'react'
import { StyleSheet, View } from 'react-native'

export const SocialCircle: React.FC<{ size?: number }> = ({ size = 52 }) => {
  return <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]} />
}

const styles = StyleSheet.create({
  circle: {
    borderWidth: 3,
    borderColor: 'transparent',
    borderStyle: 'solid',
    // gradient border isn't straightforward; simulate with background + border radius + shadow
    backgroundColor: 'transparent',
    marginHorizontal: 12,
    // use box shadow on web for neon look, on native elevation/shadow
    shadowColor: '#00e5ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
  } as any,
})
