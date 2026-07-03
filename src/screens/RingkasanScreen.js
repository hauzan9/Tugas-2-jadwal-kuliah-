import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { mataKuliah, semesterInfo, matkulStyle } from '../data/scheduleData';
import { colors, fonts, spacing, radius, shadow } from '../theme/theme';
import ScreenHeader from '../components/ScreenHeader';
import Pill from '../components/Pill';

export default function RingkasanScreen() {
  const totalSks = mataKuliah.reduce((sum, mk) => sum + mk.sks, 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow={semesterInfo.label}
          title="Ringkasan Mata Kuliah"
          subtitle="Daftar mata kuliah yang diambil semester ini"
        />

        {/* Hero summary card */}
        <View style={styles.hero}>
          <View style={styles.heroStat}>
            <Text style={styles.heroNumber}>{mataKuliah.length}</Text>
            <Text style={styles.heroLabel}>Mata Kuliah</Text>
          </View>
          <View style={styles.heroDivider} />
          <View style={styles.heroStat}>
            <Text style={styles.heroNumber}>{totalSks}</Text>
            <Text style={styles.heroLabel}>Total SKS</Text>
          </View>
        </View>

        {/* Rendered with Array.prototype.map() */}
        <View style={styles.list}>
          {mataKuliah.map((mk) => {
            const { icon, color } = matkulStyle(mk.nama);
            return (
              <View key={mk.id} style={styles.card}>
                <View style={styles.cardTopRow}>
                  <View style={[styles.avatar, { backgroundColor: `${color}1A` }]}>
                    <Ionicons name={icon} size={22} color={color} />
                  </View>
                  <View style={styles.cardTitleBlock}>
                    <Text style={styles.matkulName} numberOfLines={2}>{mk.nama}</Text>
                    <Text style={styles.kodeText}>{mk.kode}</Text>
                  </View>
                  <Pill label={`${mk.sks} SKS`} tone="amber" />
                </View>

                <View style={styles.cardDivider} />

                <View style={styles.metaRow}>
                  <Ionicons name="person-circle-outline" size={16} color={colors.slate} />
                  <Text style={styles.metaText}>{mk.dosen}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { flex: 1 },
  content: { paddingBottom: spacing.xxxl },

  hero: {
    flexDirection: 'row',
    marginHorizontal: spacing.xl,
    backgroundColor: colors.indigo,
    borderRadius: radius.lg,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
    ...shadow.card,
  },
  heroStat: { flex: 1, alignItems: 'center' },
  heroDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.18)' },
  heroNumber: {
    fontFamily: fonts.displayXBold,
    fontSize: 30,
    color: colors.white,
  },
  heroLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12.5,
    color: colors.onIndigoSoft,
    marginTop: 4,
  },

  list: {
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    ...shadow.soft,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitleBlock: { flex: 1 },
  matkulName: {
    fontFamily: fonts.displayMedium,
    fontSize: 15.5,
    color: colors.ink,
    lineHeight: 20,
  },
  kodeText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.slateLight,
    marginTop: 2,
  },
  cardDivider: {
    height: 1,
    backgroundColor: colors.lineSoft,
    marginVertical: spacing.md,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.inkSoft,
  },
});

