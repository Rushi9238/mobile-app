import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { updateCollectionStatus } from '../../store/slices/collectionsSlice';
import { updateUserBalance } from '../../store/slices/usersSlice';
import { colors } from '../../constants/colors';
import { format } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';

export default function AdminCollections() {
  const dispatch = useAppDispatch();
  const collections = useAppSelector((state) => state.collections.collections);
  const users = useAppSelector((state) => state.users.users);
  const agents = useAppSelector((state) => state.agents.agents);
  const [filter, setFilter] = useState<'all' | 'collected' | 'pending' | 'verified' | 'approved'>('all');

  const filteredCollections = collections
    .filter((c) => filter === 'all' || c.status === filter)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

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

  const handleStatusChange = (collectionId: string, newStatus: 'collected' | 'pending' | 'verified' | 'approved', collection: any) => {
    dispatch(updateCollectionStatus({ id: collectionId, status: newStatus }));
    
    // If approving, update user balance
    if (newStatus === 'approved' && collection.status !== 'approved') {
      dispatch(updateUserBalance({ userId: collection.userId, amount: collection.amount }));
      Alert.alert('Success', 'Collection approved and balance updated');
    } else {
      Alert.alert('Success', `Status updated to ${newStatus}`);
    }
  };

  const filterOptions: Array<{ key: 'all' | 'collected' | 'pending' | 'verified' | 'approved'; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 'collected', label: 'Collected' },
    { key: 'pending', label: 'Pending' },
    { key: 'verified', label: 'Verified' },
    { key: 'approved', label: 'Approved' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {filterOptions.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.filterButton,
              filter === option.key && styles.filterButtonActive,
            ]}
            onPress={() => setFilter(option.key)}
          >
            <Text
              style={[
                styles.filterButtonText,
                filter === option.key && styles.filterButtonTextActive,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.listContainer}>
        {filteredCollections.length > 0 ? (
          filteredCollections.map((collection) => {
            const user = users.find((u) => u.id === collection.userId);
            const agent = agents.find((a) => a.id === collection.agentId);
            return (
              <View key={collection.id} style={styles.collectionCard}>
                <View style={styles.collectionHeader}>
                  <View style={styles.collectionInfo}>
                    <Text style={styles.userName}>{user?.name}</Text>
                    <Text style={styles.agentName}>Agent: {agent?.name}</Text>
                    <Text style={styles.collectionDate}>
                      {format(new Date(collection.date), 'dd MMM yyyy, hh:mm a')}
                    </Text>
                  </View>
                  <View style={styles.collectionRight}>
                    <Text style={styles.collectionAmount}>₹ {collection.amount}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(collection.status) + '20' }]}>
                      <Text style={[styles.statusText, { color: getStatusColor(collection.status) }]}>
                        {collection.status.toUpperCase()}
                      </Text>
                    </View>
                  </View>
                </View>

                {collection.remarks && (
                  <View style={styles.remarksContainer}>
                    <Ionicons name="chatbox-ellipses" size={16} color={colors.textSecondary} />
                    <Text style={styles.remarksText}>{collection.remarks}</Text>
                  </View>
                )}

                {collection.status !== 'approved' && (
                  <View style={styles.actionsContainer}>
                    {collection.status === 'collected' && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: colors.pending + '20' }]}
                        onPress={() => handleStatusChange(collection.id, 'pending', collection)}
                      >
                        <Text style={[styles.actionButtonText, { color: colors.pending }]}>Mark Pending</Text>
                      </TouchableOpacity>
                    )}
                    {(collection.status === 'collected' || collection.status === 'pending') && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: colors.verified + '20' }]}
                        onPress={() => handleStatusChange(collection.id, 'verified', collection)}
                      >
                        <Text style={[styles.actionButtonText, { color: colors.verified }]}>Verify</Text>
                      </TouchableOpacity>
                    )}
                    {collection.status === 'verified' && (
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: colors.approved + '20' }]}
                        onPress={() => handleStatusChange(collection.id, 'approved', collection)}
                      >
                        <Text style={[styles.actionButtonText, { color: colors.approved }]}>Approve</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
            );
          })
        ) : (
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={64} color={colors.textSecondary} />
            <Text style={styles.emptyText}>No collections found</Text>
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
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterButtonText: {
    fontSize: 14,
    color: colors.text,
  },
  filterButtonTextActive: {
    color: colors.surface,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  collectionCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  collectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  collectionInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  agentName: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  collectionDate: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  collectionRight: {
    alignItems: 'flex-end',
  },
  collectionAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  remarksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  remarksText: {
    fontSize: 14,
    color: colors.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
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
