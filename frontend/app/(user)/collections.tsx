import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { colors } from '../../constants/colors';
import { format } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';

export default function UserCollections() {
  const { currentUser } = useAppSelector((state) => state.auth);
  const collections = useAppSelector((state) => state.collections.collections);
  const [filter, setFilter] = useState<'all' | 'collected' | 'pending' | 'verified' | 'approved'>('all');

  const userCollections = collections
    .filter((c) => c.userId === currentUser?.id)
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
        {userCollections.length > 0 ? (
          userCollections.map((collection) => (
            <View key={collection.id} style={styles.collectionCard}>
              <View style={styles.collectionHeader}>
                <View style={styles.collectionLeft}>
                  <Text style={styles.collectionDate}>
                    {format(new Date(collection.date), 'dd MMM yyyy')}
                  </Text>
                  <Text style={styles.collectionTime}>
                    {format(new Date(collection.createdAt), 'hh:mm a')}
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
            </View>
          ))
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
  },
  collectionLeft: {
    flex: 1,
  },
  collectionRight: {
    alignItems: 'flex-end',
  },
  collectionDate: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  collectionTime: {
    fontSize: 12,
    color: colors.textSecondary,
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
    marginTop: 12,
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
