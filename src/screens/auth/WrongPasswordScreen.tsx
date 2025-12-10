import React from 'react';
import { AppText } from '../../components/common/AppText';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
export const WrongPasswordScreen = ({ navigation }: any) => (
  <ScreenContainer>
    <AppText variant="title">Wrong Password</AppText>
    <AppText>Please check your credentials</AppText>
    <PrimaryButton title="Try Again" onPress={() => navigation.goBack()} />
    <PrimaryButton title="Reset Password" onPress={() => navigation.navigate('NewPassword')} />
  </ScreenContainer>
);
