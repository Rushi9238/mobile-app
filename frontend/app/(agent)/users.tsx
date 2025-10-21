import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { colors } from '../../constants/colors';
import { Ionicons } from '@expo/vector-icons';

export default function AgentUsers() {
  const { currentUser } = useAppSelector((state) => state.auth);
  const users = useAppSelector((state) => state.users.users);
  const collections = useAppSelector((state) => state.collections.collections);

  const assignedUsers = users.filter((u) => u.assignedAgentId === currentUser?.id);

  const getUserCollectionStats = (userId: string) => {
    const userCollections = collections.filter((c) => c.userId === userId);
    const totalAmount = userCollections.reduce((sum, c) => sum + c.amount, 0);
    return {
      total: userCollections.length,
      amount: totalAmount,
    };
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Users</Text>
        <Text style={styles.headerSubtitle}>{assignedUsers.length} users assigned</Text>
      </View>

      <ScrollView style={styles.listContainer}>
        {assignedUsers.length > 0 ? (
          assignedUsers.map((user) => {
            const stats = getUserCollectionStats(user.id);
            return (
              <TouchableOpacity key={user.id} style={styles.userCard}>
                <View style={styles.userAvatar}>
                  <Ionicons name="person" size={32} color={colors.surface} />
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userPhone}>{user.phone}</Text>
                  <Text style={styles.userAddress}>{user.address}</Text>
                </View>
                <View style={styles.userStats}>
                  <View style={styles.statBox}>
                    <Text style={styles.statValue}>{stats.total}</Text>
                    <Text style={styles.statLabel}>Collections</Text>
                  </View>
                  <View style={styles.statBox}>
                    <Text style={styles.statValue}>₹ {user.balance}</Text>
                    <Text style={styles.statLabel}>Balance</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={64} color={colors.textSecondary} />
            <Text style={styles.emptyText}>No users assigned</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  userCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  userAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  userInfo: {
    marginBottom: 16,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  userPhone: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  userAddress: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  userStats: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 16,
  },
});
