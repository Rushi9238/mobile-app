import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addCollection } from '../../store/slices/collectionsSlice';
import { colors } from '../../constants/colors';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { Picker } from '@react-native-picker/picker';

export default function AgentCollect() {
  const dispatch = useAppDispatch();
  const { currentUser } = useAppSelector((state) => state.auth);
  const users = useAppSelector((state) => state.users.users);
  
  const assignedUsers = users.filter((u) => u.assignedAgentId === currentUser?.id);
  
  const [selectedUserId, setSelectedUserId] = useState(assignedUsers[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');

  const handleSubmit = () => {
    if (!selectedUserId) {
      Alert.alert('Error', 'Please select a user');
      return;
    }

    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum) || amountNum < 100 || amountNum > 1000) {
      Alert.alert('Error', 'Please enter a valid amount between 100 and 1000');
      return;
    }

    const newCollection = {
      id: `col${Date.now()}`,
      userId: selectedUserId,
      agentId: currentUser?.id || '',
      amount: amountNum,
      date: format(new Date(), 'yyyy-MM-dd'),
      status: 'collected' as const,
      remarks: remarks || 'Collection done',
      createdAt: new Date().toISOString(),
    };

    dispatch(addCollection(newCollection));
    
    Alert.alert(
      'Success',
      'Collection recorded successfully!',
      [{ text: 'OK', onPress: () => {
        setAmount('');
        setRemarks('');
      }}]
    );
  };

  const quickAmounts = [100, 200, 300, 500, 1000];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.header}>
          <Ionicons name="add-circle" size={48} color={colors.secondary} />
          <Text style={styles.title}>New Collection</Text>
          <Text style={styles.subtitle}>Record a Pigmy collection</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Select User</Text>
          <View style={styles.pickerContainer}>
            <Ionicons name="person" size={20} color={colors.textSecondary} style={styles.inputIcon} />
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={selectedUserId}
                onValueChange={setSelectedUserId}
                style={styles.picker}
              >
                {assignedUsers.map((user) => (
                  <Picker.Item key={user.id} label={user.name} value={user.id} />
                ))}
              </Picker>
            </View>
          </View>

          <Text style={styles.label}>Amount (₹)</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="cash" size={20} color={colors.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter amount (100-1000)"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <Text style={styles.quickAmountLabel}>Quick Amount</Text>
          <View style={styles.quickAmountContainer}>
            {quickAmounts.map((quickAmount) => (
              <TouchableOpacity
                key={quickAmount}
                style={[
                  styles.quickAmountButton,
                  amount === quickAmount.toString() && styles.quickAmountButtonActive,
                ]}
                onPress={() => setAmount(quickAmount.toString())}
              >
                <Text
                  style={[
                    styles.quickAmountText,
                    amount === quickAmount.toString() && styles.quickAmountTextActive,
                  ]}
                >
                  ₹ {quickAmount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Remarks (Optional)</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="chatbox" size={20} color={colors.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Add any remarks"
              value={remarks}
              onChangeText={setRemarks}
              multiline
              numberOfLines={3}
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Ionicons name="checkmark-circle" size={24} color={colors.surface} />
            <Text style={styles.submitButtonText}>Record Collection</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={colors.info} />
          <Text style={styles.infoText}>
            Collections are marked as 'Collected' and need admin approval to be credited to user accounts.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContainer: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
  },
  form: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
    marginTop: 16,
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 48,
  },
  pickerWrapper: {
    flex: 1,
  },
  picker: {
    height: 48,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    minHeight: 48,
    fontSize: 16,
    color: colors.text,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
    paddingVertical: 12,
  },
  quickAmountLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 16,
    marginBottom: 12,
  },
  quickAmountContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickAmountButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickAmountButtonActive: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  quickAmountText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '600',
  },
  quickAmountTextActive: {
    color: colors.surface,
  },
  submitButton: {
    flexDirection: 'row',
    backgroundColor: colors.secondary,
    borderRadius: 8,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 32,
  },
  submitButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: colors.info + '20',
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.info + '40',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    marginLeft: 12,
    lineHeight: 20,
  },
});
