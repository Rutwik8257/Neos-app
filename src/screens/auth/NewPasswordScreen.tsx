import React, { useState } from 'react';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { TextInputField } from '../../components/common/TextInputField';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
export const NewPasswordScreen = () => {
  const [pass, setPass] = useState('');
  return (
    <ScreenContainer>
      <TextInputField placeholder="New Password" secure value={pass} onChangeText={setPass} />
      <PrimaryButton title="Set Password" onPress={() => {/* call API */}} />
    </ScreenContainer>
  );
};
