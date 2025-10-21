import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { assignAgent } from '../../store/slices/usersSlice';
import { colors } from '../../constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';

export default function AdminUsers() {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.users.users);
  const agents = useAppSelector((state) => state.agents.agents);
  const collections = useAppSelector((state) => state.collections.collections);

  const handleAssignAgent = (userId: string, agentId: string) => {
    dispatch(assignAgent({ userId, agentId }));
  };

  const getUserCollectionCount = (userId: string) => {
    return collections.filter((c) => c.userId === userId).length;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Manage Users</Text>
        <Text style={styles.headerSubtitle}>{users.length} registered users</Text>
      </View>

      <ScrollView style={styles.listContainer}>
        {users.map((user) => {
          const assignedAgent = agents.find((a) => a.id === user.assignedAgentId);
          const collectionCount = getUserCollectionCount(user.id);

          return (
            <View key={user.id} style={styles.userCard}>
              <View style={styles.userHeader}>
                <View style={styles.userAvatar}>
                  <Ionicons name="person" size={32} color={colors.surface} />
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userEmail}>{user.email}</Text>
                  <Text style={styles.userPhone}>{user.phone}</Text>
                </View>
              </View>

              <View style={styles.userStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Balance</Text>
                  <Text style={styles.statValue}>₹ {user.balance.toLocaleString('en-IN')}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Collections</Text>
                  <Text style={styles.statValue}>{collectionCount}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>KYC</Text>
                  <View style={[styles.kycBadge, { backgroundColor: user.kycCompleted ? colors.success + '20' : colors.warning + '20' }]}>
                    <Text style={[styles.kycText, { color: user.kycCompleted ? colors.success : colors.warning }]}>
                      {user.kycCompleted ? 'Verified' : 'Pending'}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.agentSection}>
                <Text style={styles.agentLabel}>Assigned Agent</Text>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={user.assignedAgentId || ''}
                    onValueChange={(value) => value && handleAssignAgent(user.id, value)}
                    style={styles.picker}
                  >
                    <Picker.Item label="-- Select Agent --" value="" />
                    {agents.map((agent) => (
                      <Picker.Item key={agent.id} label={agent.name} value={agent.id} />
                    ))}
                  </Picker>
                </View>
              </View>
            </View>
          );
        })}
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
    fontSize: 20,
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
  userHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  userAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  userStats: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  kycBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  kycText: {
    fontSize: 12,
    fontWeight: '600',
  },
  agentSection: {
    marginTop: 8,
  },
  agentLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: colors.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  picker: {
    height: 48,
  },
});
