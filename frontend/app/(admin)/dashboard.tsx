import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { colors } from '../../constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';

export default function AdminDashboard() {
  const users = useAppSelector((state) => state.users.users);
  const agents = useAppSelector((state) => state.agents.agents);
  const collections = useAppSelector((state) => state.collections.collections);

  const today = format(new Date(), 'yyyy-MM-dd');
  const todayCollections = collections.filter((c) => c.date === today);
  const todayAmount = todayCollections.reduce((sum, c) => sum + c.amount, 0);

  const pendingCollections = collections.filter(
    (c) => c.status === 'pending' || c.status === 'collected'
  );
  const verifiedCollections = collections.filter((c) => c.status === 'verified');
  const approvedCollections = collections.filter((c) => c.status === 'approved');

  const totalApprovedAmount = approvedCollections.reduce((sum, c) => sum + c.amount, 0);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
        <Text style={styles.headerSubtitle}>System Overview</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={[styles.statCard, { backgroundColor: colors.primary }]}>
          <Ionicons name="people" size={32} color={colors.surface} />
          <Text style={styles.statValue}>{users.length}</Text>
          <Text style={styles.statLabel}>Total Users</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.secondary }]}>
          <Ionicons name="briefcase" size={32} color={colors.surface} />
          <Text style={styles.statValue}>{agents.length}</Text>
          <Text style={styles.statLabel}>Active Agents</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.info }]}>
          <Ionicons name="wallet" size={32} color={colors.surface} />
          <Text style={styles.statValue}>₹ {todayAmount.toLocaleString('en-IN')}</Text>
          <Text style={styles.statLabel}>Today's Collection</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.success }]}>
          <Ionicons name="cash" size={32} color={colors.surface} />
          <Text style={styles.statValue}>₹ {totalApprovedAmount.toLocaleString('en-IN')}</Text>
          <Text style={styles.statLabel}>Total Approved</Text>
        </View>
      </View>

      <View style={styles.statusSection}>
        <Text style={styles.sectionTitle}>Collection Status</Text>
        
        <View style={styles.statusGrid}>
          <View style={styles.statusCard}>
            <View style={[styles.statusIcon, { backgroundColor: colors.pending + '20' }]}>
              <Ionicons name="time" size={24} color={colors.pending} />
            </View>
            <Text style={styles.statusValue}>{pendingCollections.length}</Text>
            <Text style={styles.statusLabel}>Pending</Text>
          </View>

          <View style={styles.statusCard}>
            <View style={[styles.statusIcon, { backgroundColor: colors.verified + '20' }]}>
              <Ionicons name="checkmark" size={24} color={colors.verified} />
            </View>
            <Text style={styles.statusValue}>{verifiedCollections.length}</Text>
            <Text style={styles.statusLabel}>Verified</Text>
          </View>

          <View style={styles.statusCard}>
            <View style={[styles.statusIcon, { backgroundColor: colors.approved + '20' }]}>
              <Ionicons name="checkmark-circle" size={24} color={colors.approved} />
            </View>
            <Text style={styles.statusValue}>{approvedCollections.length}</Text>
            <Text style={styles.statusLabel}>Approved</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="trending-up" size={24} color={colors.primary} />
          <Text style={styles.cardTitle}>Recent Activity</Text>
        </View>
        <View style={styles.activityList}>
          <View style={styles.activityItem}>
            <View style={[styles.activityDot, { backgroundColor: colors.success }]} />
            <Text style={styles.activityText}>
              {approvedCollections.length} collections approved this week
            </Text>
          </View>
          <View style={styles.activityItem}>
            <View style={[styles.activityDot, { backgroundColor: colors.warning }]} />
            <Text style={styles.activityText}>
              {pendingCollections.length} collections awaiting approval
            </Text>
          </View>
          <View style={styles.activityItem}>
            <View style={[styles.activityDot, { backgroundColor: colors.info }]} />
            <Text style={styles.activityText}>
              {agents.length} agents actively collecting
            </Text>
          </View>
          <View style={styles.activityItem}>
            <View style={[styles.activityDot, { backgroundColor: colors.primary }]} />
            <Text style={styles.activityText}>
              {users.length} registered users in the system
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primaryDark,
    padding: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.surface,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statCard: {
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.surface,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: colors.surface,
    marginTop: 4,
    opacity: 0.9,
  },
  statusSection: {
    padding: 16,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  statusGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statusCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  statusLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  card: {
    backgroundColor: colors.surface,
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginLeft: 8,
  },
  activityList: {
    gap: 12,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  activityText: {
    fontSize: 14,
    color: colors.text,
    flex: 1,
  },
});
