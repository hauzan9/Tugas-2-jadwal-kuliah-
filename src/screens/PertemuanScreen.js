import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { pertemuan, semesterInfo } from '../data/scheduleData';
import { colors, fonts, spacing, radius, shadow } from '../theme/theme';
import ScreenHeader from '../components/ScreenHeader';
import EmptyState from '../components/EmptyState';

// Ganti ke [] untuk melihat tampilan ListEmptyComponent.
const DATA = pertemuan;

function PertemuanCard({ item }) {
  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeNumber}>{item.pertemuanKe}</Text>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.matkulName} numberOfLines={1}>{item.matkul}</Text>
        <Text style={styles.pertemuanLabel}>Pertemuan {item.pertemuanKe}</Text>
        <Text style={styles.topik} numberOfLines={2}>{item.topik}</Text>
        <View style={styles.cardDivider} />
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={13} color={colors.slate} />
          <Text style={styles.dateText}>{item.tanggal}</Text>
        </View>
      </View>
    </View>
  );
}

function ListHeader() {
  return (
    <View>
      <ScreenHeader
        eyebrow={semesterInfo.label}
        title="Daftar Pertemuan"
        subtitle="Seluruh pertemuan dari semua mata kuliah"
      />
      <View style={styles.headerBanner}>
        <Ionicons name="layers-outline" size={16} color={colors.indigo} />
        <Text style={styles.headerBannerText}>
          Total {DATA.length} pertemuan · {semesterInfo.label}
        </Text>
      </View>
    </View>
  );
}

export default function PertemuanScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PertemuanCard item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={
          <EmptyState
            icon="file-tray-outline"
            title="Belum ada pertemuan"
            message="Data pertemuan untuk semester ini belum tersedia."
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  listContent: { paddingBottom: spacing.xxxl, flexGrow: 1 },

  headerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: spacing.xl,
    backgroundColor: colors.amberSoft,
    borderRadius: radius.sm,
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  headerBannerText: {
    fontFamily: fonts.bodySemi,
    fontSize: 12.5,
    color: '#7A5000',
  },

  separator: { height: spacing.lg },

  card: {
    flexDirection: 'row',
    marginHorizontal: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    ...shadow.soft,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.indigo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeNumber: {
    fontFamily: fonts.displayXBold,
    fontSize: 16,
    color: colors.white,
  },
  cardBody: { flex: 1 },
  matkulName: {
    fontFamily: fonts.displayMedium,
    fontSize: 14.5,
    color: colors.ink,
  },
  pertemuanLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.indigoSoft,
    marginTop: 3,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  topik: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkSoft,
    marginTop: 6,
    lineHeight: 18,
  },
  cardDivider: {
    height: 1,
    backgroundColor: colors.lineSoft,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dateText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.slate,
  },
});
