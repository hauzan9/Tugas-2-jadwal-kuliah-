import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, radius, shadow } from '../theme/theme';

export default function Pill({ label, tone = 'amber' }) {
  const palette = tone === 'indigo'
    ? { bg: colors.indigo, fg: colors.onIndigo }
    : { bg: colors.amberSoft, fg: '#8A5A00' };

  return (
    <View style={[styles.pill, { backgroundColor: palette.bg }]}>
      <Text style={[styles.label, { color: palette.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
    ...shadow.chip,
  },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 11.5,
  },
});
