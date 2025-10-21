import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { colors } from '../../constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';

export default function UserDashboard() {
  const { currentUser } = useAppSelector((state) => state.auth);
  const users = useAppSelector((state) => state.users.users);
  const agents = useAppSelector((state) => state.agents.agents);
  const collections = useAppSelector((state) => state.collections.collections);

  const user = users.find((u) => u.id === currentUser?.id);
  const assignedAgent = user?.assignedAgentId ? agents.find((a) => a.id === user.assignedAgentId) : null;
  const userCollections = collections.filter((c) => c.userId === currentUser?.id);
  const recentCollections = userCollections.slice(0, 5);

  const approvedCollections = userCollections.filter((c) => c.status === 'approved');
  const totalDeposited = approvedCollections.reduce((sum, c) => sum + c.amount, 0);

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
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Current Balance</Text>
        <Text style={styles.balanceAmount}>₹ {user?.balance.toLocaleString('en-IN')}</Text>
        <Text style={styles.balanceSubtext}>Total Deposited: ₹ {totalDeposited.toLocaleString('en-IN')}</Text>
      </View>

      {assignedAgent ? (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="person-circle" size={24} color={colors.primary} />
            <Text style={styles.cardTitle}>Assigned Agent</Text>
          </View>
          <View style={styles.agentInfo}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Name:</Text>
              <Text style={styles.infoValue}>{assignedAgent.name}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Phone:</Text>
              <Text style={styles.infoValue}>{assignedAgent.phone}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Area:</Text>
              <Text style={styles.infoValue}>{assignedAgent.assignedArea}</Text>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="information-circle" size={24} color={colors.warning} />
            <Text style={styles.cardTitle}>No Agent Assigned</Text>
          </View>
          <Text style={styles.noAgentText}>Please contact admin to assign an agent</Text>
        </View>
      )}

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="time" size={24} color={colors.primary} />
          <Text style={styles.cardTitle}>Recent Collections</Text>
        </View>
        {recentCollections.length > 0 ? (
          recentCollections.map((collection) => (
            <View key={collection.id} style={styles.collectionItem}>
              <View style={styles.collectionLeft}>
                <Text style={styles.collectionDate}>{format(new Date(collection.date), 'dd MMM yyyy')}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(collection.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(collection.status) }]}>
                    {collection.status.toUpperCase()}
                  </Text>
                </View>
              </View>
              <Text style={styles.collectionAmount}>₹ {collection.amount}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.noDataText}>No collections yet</Text>
        )}
      </View>

      <View style={styles.servicesCard}>
        <Text style={styles.cardTitle}>Available Services</Text>
        <View style={styles.servicesGrid}>
          <TouchableOpacity style={styles.serviceItem}>
            <Ionicons name="wallet" size={32} color={colors.primary} />
            <Text style={styles.serviceText}>Daily Pigmy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceItem}>
            <Ionicons name="card" size={32} color={colors.secondary} />
            <Text style={styles.serviceText}>Savings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceItem}>
            <Ionicons name="trending-up" size={32} color={colors.info} />
            <Text style={styles.serviceText}>Loans</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceItem}>
            <Ionicons name="document-text" size={32} color={colors.warning} />
            <Text style={styles.serviceText}>Statements</Text>
          </TouchableOpacity>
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
  balanceCard: {
    backgroundColor: colors.primary,
    margin: 16,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  balanceLabel: {
    color: colors.surface,
    fontSize: 14,
    opacity: 0.9,
  },
  balanceAmount: {
    color: colors.surface,
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 8,
  },
  balanceSubtext: {
    color: colors.surface,
    fontSize: 12,
    opacity: 0.8,
    marginTop: 8,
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
  agentInfo: {
    marginTop: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  noAgentText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 16,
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
  collectionDate: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 4,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  collectionAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  noDataText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 24,
  },
  servicesCard: {
    backgroundColor: colors.surface,
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 32,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    justifyContent: 'space-between',
  },
  serviceItem: {
    width: '48%',
    aspectRatio: 1.5,
    backgroundColor: colors.background,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  serviceText: {
    fontSize: 12,
    color: colors.text,
    marginTop: 8,
    fontWeight: '500',
  },
});
