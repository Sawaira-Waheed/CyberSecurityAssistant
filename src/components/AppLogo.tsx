import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

type Props = { size?: number };

export default function AppLogo({ size = 110 }: Props) {
  return (
    <View
      style={[
        styles.outer,
        { width: size, height: size, borderRadius: size * 0.28 },
      ]}
    >
      <View
        style={[
          styles.inner,
          { width: size * 0.78, height: size * 0.78, borderRadius: size * 0.22 },
        ]}
      >
        <Text style={{ fontSize: size * 0.38 }}>🛡️</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    backgroundColor: colors.primary + '26',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  inner: {
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
});