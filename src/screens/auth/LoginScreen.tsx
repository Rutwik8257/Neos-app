// src/screens/auth/LoginScreen.tsx
import { LinearGradient } from 'expo-linear-gradient'
import React, { useState } from 'react'
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native'
import { AppText } from '../../components/common/AppText'
import { PrimaryButton } from '../../components/common/PrimaryButton'
import { TextInputField } from '../../components/common/TextInputField'
import { AppHeader } from '../../components/layout/AppHeader'
import { ScreenContainer } from '../../components/layout/ScreenContainer'
import { AuthCard } from '../../components/ui/AuthCard'
import { DividerWithText } from '../../components/ui/DividerWithText'
import GradientRing from '../../components/ui/GradientRing'
import { colors } from '../../theme/colors'
import { spacing } from '../../theme/spacing'

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <ScreenContainer>
      {/* Header */}
      <AppHeader title="Log In" />

      {/* Auth Card with decorative inner highlight */}
      <View style={styles.cardWrapper}>
        <AuthCard style={styles.authCard}>
          {/* Decorative inner highlight - sits absolute in card */}
          <LinearGradient
            colors={['rgba(255,255,255,0.02)', 'rgba(0,0,0,0.0)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardInnerHighlight}
          />

          {/* Inputs */}
          <TextInputField
            icon="person-outline"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />
          <TextInputField
            icon="lock-closed-outline"
            placeholder="Password"
            secure
            value={password}
            onChangeText={setPassword}
          />

          {/* Forgot password aligned right inside card */}
          <TouchableOpacity style={styles.forgotWrap}>
            <AppText style={styles.forgotText}>Forgot Password?</AppText>
          </TouchableOpacity>
        </AuthCard>
      </View>

      {/* Divider with 'or' and short colored lines */}
      <DividerWithText />

      {/* Social gradient rings */}
      <View style={styles.socialRow}>
        <GradientRing size={56} strokeWidth={3} />
        <GradientRing size={56} strokeWidth={3} />
        <GradientRing size={56} strokeWidth={3} />
      </View>

      {/* Primary action button */}
      <View style={styles.buttonWrap}>
        <PrimaryButton title="Log In" onPress={() => console.log('log in')} />
      </View>

      {/* Bottom gradient glow — decorative */}
      <LinearGradient
        colors={[`${colors.gradientStart}22`, 'transparent', `${colors.gradientEnd}22`]}
        style={styles.bottomGlow}
        start={[0, 0]}
        end={[1, 1]}
      />

      {/* small spacer */}
      <View style={{ height: spacing.xxl }} />
    </ScreenContainer>
  )
}

export default LoginScreen
export { LoginScreen }

const styles = StyleSheet.create({
  cardWrapper: {
    width: '100%',
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  authCard: {
    width: '100%',
    maxWidth: 420, // narrow like Figma
    padding: spacing.xl,
    paddingTop: spacing.xl + 6,
    backgroundColor: colors.cardBackground,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 110,
    borderBottomRightRadius: 25,
    borderBottomLeftRadius: 33,
    // shadows: native vs web
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 14 },
        shadowOpacity: 0.55,
        shadowRadius: 30,
      },
      android: {
        elevation: 12,
      },
      default: {
        // react-native-web supports boxShadow via style object
        boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
      } as any,
    }),
    overflow: 'hidden',
  },
  cardInnerHighlight: {
    position: 'absolute',
    left: -60,
    top: -40,
    width: 280,
    height: 120,
    borderTopLeftRadius: 180,
    borderTopRightRadius: 160,
    opacity: 0.06,
    transform: [{ rotate: '-12deg' }],
    // this subtle gradient simulates the curved lighter edge in Figma
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: 6,
  },
  forgotText: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.md,
    gap: spacing.md, // if your RN environment doesn't support gap, replace with marginHorizontal on each ring
  },
  buttonWrap: {
    width: '100%',
    maxWidth: 580,
    alignSelf: 'center',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  bottomGlow: Platform.select({
    ios: {
      height: 160,
      width: '80%',
      position: 'absolute',
      bottom: 12,
      left: '10%',
      borderRadius: 120,
      opacity: 0.6,
      zIndex: -1,
    },
    android: {
      height: 160,
      width: '80%',
      position: 'absolute',
      bottom: 12,
      left: '10%',
      borderRadius: 120,
      opacity: 0.6,
      zIndex: -1,
    },
    default: {
      // web: CSS-style gradient + blur via filter works
      position: 'absolute',
      bottom: 24,
      left: '10%',
      width: '80%',
      height: 160,
      borderRadius: 120,
      background: `linear-gradient(90deg, ${colors.gradientStart}22, transparent, ${colors.gradientEnd}22)`,
      filter: 'blur(28px)',
      zIndex: -1,
    } as any,
  }) as any,
})
