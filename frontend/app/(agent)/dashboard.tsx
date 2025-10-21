import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { colors } from '../../constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';

export default function AgentDashboard() {
  const { currentUser } = useAppSelector((state) => state.auth);
  const users = useAppSelector((state) => state.users.users);
  const collections = useAppSelector((state) => state.collections.collections);

  const assignedUsers = users.filter((u) => u.assignedAgentId === currentUser?.id);
  const agentCollections = collections.filter((c) => c.agentId === currentUser?.id);
  
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayCollections = agentCollections.filter((c) => c.date === today);
  const todayAmount = todayCollections.reduce((sum, c) => sum + c.amount, 0);
  
  const pendingCollections = agentCollections.filter((c) => c.status === 'pending' || c.status === 'collected');
  const verifiedCollections = agentCollections.filter((c) => c.status === 'verified' || c.status === 'approved');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'collected':
        return colors.collected;
      case 'pending':
        return colors.pending;
      case 'verified':
        return colors.verified;
      case 'approved':
        return colors.approved;
      default:
        return colors.textSecondary;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.secondary }]}>
          <Ionicons name="wallet" size={32} color={colors.surface} />
          <Text style={styles.statValue}>₹ {todayAmount.toLocaleString('en-IN')}</Text>
          <Text style={styles.statLabel}>Today's Collection</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.info }]}>
          <Ionicons name="people" size={32} color={colors.surface} />
          <Text style={styles.statValue}>{assignedUsers.length}</Text>
          <Text style={styles.statLabel}>Assigned Users</Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.warning }]}>
          <Ionicons name="time" size={32} color={colors.surface} />
          <Text style={styles.statValue}>{pendingCollections.length}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.success }]}>
          <Ionicons name="checkmark-circle" size={32} color={colors.surface} />
          <Text style={styles.statValue}>{verifiedCollections.length}</Text>
          <Text style={styles.statLabel}>Verified</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="calendar" size={24} color={colors.secondary} />
          <Text style={styles.cardTitle}>Today's Collections</Text>
        </View>
        {todayCollections.length > 0 ? (
          todayCollections.map((collection) => {
            const user = users.find((u) => u.id === collection.userId);
            return (
              <View key={collection.id} style={styles.collectionItem}>
                <View style={styles.collectionLeft}>
                  <Text style={styles.userName}>{user?.name}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(collection.status) + '20' }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(collection.status) }]}>
                      {collection.status.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <Text style={styles.collectionAmount}>₹ {collection.amount}</Text>
              </View>
            );
          })
        ) : (
          <Text style={styles.noDataText}>No collections today</Text>
        )}
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="alert-circle" size={24} color={colors.warning} />
          <Text style={styles.cardTitle}>Pending Submissions</Text>
        </View>
        {pendingCollections.slice(0, 5).length > 0 ? (
          pendingCollections.slice(0, 5).map((collection) => {
            const user = users.find((u) => u.id === collection.userId);
            return (
              <View key={collection.id} style={styles.collectionItem}>
                <View style={styles.collectionLeft}>
                  <Text style={styles.userName}>{user?.name}</Text>
                  <Text style={styles.collectionDate}>{format(new Date(collection.date), 'dd MMM yyyy')}</Text>
                </View>
                <Text style={styles.collectionAmount}>₹ {collection.amount}</Text>
              </View>
            );
          })
        ) : (
          <Text style={styles.noDataText}>All collections verified</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 0,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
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
  card: {
    backgroundColor: colors.surface,
    margin: 16,
    marginTop: 16,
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
  collectionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  collectionLeft: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 4,
  },
  collectionDate: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  collectionAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
  noDataText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 24,
  },
});
