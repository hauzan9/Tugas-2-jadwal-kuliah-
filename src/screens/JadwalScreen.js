import React from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { jadwalMingguan, semesterInfo, matkulStyle } from '../data/scheduleData';
import { colors, fonts, spacing, radius, shadow, dayColor } from '../theme/theme';
import ScreenHeader from '../components/ScreenHeader';

function SectionHeader({ section }) {
  const accent = dayColor(section.title);
  return (
    <View style={[styles.sectionHeader, { backgroundColor: accent }]}>
      <View style={styles.sectionDot} />
      <Text style={styles.sectionTitle}>{section.title}</Text>
      <Text style={styles.sectionCount}>{section.data.length} kelas</Text>
    </View>
  );
}

function JadwalItem({ item }) {
  const { icon, color } = matkulStyle(item.matkul);
  return (
    <View style={styles.card}>
      <View style={[styles.avatar, { backgroundColor: `${color}1A` }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.matkulName}>{item.matkul}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={13} color={colors.slate} />
            <Text style={styles.metaText}>{item.ruang}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={13} color={colors.slate} />
            <Text style={styles.metaText}>{item.jamMulai} – {item.jamSelesai}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function JadwalScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <SectionList
        sections={jadwalMingguan}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <JadwalItem item={item} />}
        renderSectionHeader={({ section }) => <SectionHeader section={section} />}
        stickySectionHeadersEnabled
        ListHeaderComponent={
          <ScreenHeader
            eyebrow={semesterInfo.label}
            title="Jadwal Kuliah Mingguan"
            subtitle="Dikelompokkan berdasarkan hari"
          />
        }
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  listContent: { paddingBottom: spacing.xxxl },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: spacing.xl,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.sm,
    ...shadow.chip,
  },
  sectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  sectionTitle: {
    flex: 1,
    fontFamily: fonts.displayMedium,
    fontSize: 14.5,
    color: colors.white,
    letterSpacing: 0.3,
  },
  sectionCount: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11.5,
    color: 'rgba(255,255,255,0.85)',
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    ...shadow.soft,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: { flex: 1 },
  matkulName: {
    fontFamily: fonts.displayMedium,
    fontSize: 14.5,
    color: colors.ink,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12.5,
    color: colors.slate,
  },
});

