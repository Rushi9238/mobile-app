import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { addAgent, updateAgent, deleteAgent } from '../../store/slices/agentsSlice';
import { colors } from '../../constants/colors';
import { Ionicons } from '@expo/vector-icons';

export default function AdminAgents() {
  const dispatch = useAppDispatch();
  const agents = useAppSelector((state) => state.agents.agents);
  const users = useAppSelector((state) => state.users.users);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingAgent, setEditingAgent] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    assignedArea: '',
  });

  const openModal = (agent?: any) => {
    if (agent) {
      setEditingAgent(agent);
      setFormData({
        name: agent.name,
        email: agent.email,
        password: agent.password,
        phone: agent.phone,
        assignedArea: agent.assignedArea,
      });
    } else {
      setEditingAgent(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        assignedArea: '',
      });
    }
    setModalVisible(true);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.phone || !formData.assignedArea) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (editingAgent) {
      dispatch(updateAgent({ ...editingAgent, ...formData }));
      Alert.alert('Success', 'Agent updated successfully');
    } else {
      const newAgent = {
        id: `agent${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString(),
      };
      dispatch(addAgent(newAgent));
      Alert.alert('Success', 'Agent created successfully');
    }

    setModalVisible(false);
  };

  const handleDelete = (agentId: string) => {
    Alert.alert(
      'Delete Agent',
      'Are you sure you want to delete this agent?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteAgent(agentId));
            Alert.alert('Success', 'Agent deleted successfully');
          },
        },
      ]
    );
  };

  const getAgentUserCount = (agentId: string) => {
    return users.filter((u) => u.assignedAgentId === agentId).length;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Manage Agents</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => openModal()}>
          <Ionicons name="add-circle" size={24} color={colors.surface} />
          <Text style={styles.addButtonText}>Add Agent</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.listContainer}>
        {agents.map((agent) => (
          <View key={agent.id} style={styles.agentCard}>
            <View style={styles.agentHeader}>
              <View style={styles.agentAvatar}>
                <Ionicons name="briefcase" size={32} color={colors.surface} />
              </View>
              <View style={styles.agentInfo}>
                <Text style={styles.agentName}>{agent.name}</Text>
                <Text style={styles.agentEmail}>{agent.email}</Text>
              </View>
            </View>

            <View style={styles.agentDetails}>
              <View style={styles.detailRow}>
                <Ionicons name="call" size={16} color={colors.textSecondary} />
                <Text style={styles.detailText}>{agent.phone}</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="location" size={16} color={colors.textSecondary} />
                <Text style={styles.detailText}>{agent.assignedArea}</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="people" size={16} color={colors.textSecondary} />
                <Text style={styles.detailText}>{getAgentUserCount(agent.id)} users assigned</Text>
              </View>
            </View>

            <View style={styles.agentActions}>
              <TouchableOpacity style={styles.editButton} onPress={() => openModal(agent)}>
                <Ionicons name="create" size={20} color={colors.primary} />
                <Text style={styles.editButtonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(agent.id)}>
                <Ionicons name="trash" size={20} color={colors.error} />
                <Text style={styles.deleteButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalContainer}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editingAgent ? 'Edit Agent' : 'New Agent'}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalForm}>
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholderTextColor={colors.textSecondary}
              />

              <TextInput
                style={styles.input}
                placeholder="Email"
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor={colors.textSecondary}
              />

              <TextInput
                style={styles.input}
                placeholder="Password"
                value={formData.password}
                onChangeText={(text) => setFormData({ ...formData, password: text })}
                secureTextEntry
                placeholderTextColor={colors.textSecondary}
              />

              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                value={formData.phone}
                onChangeText={(text) => setFormData({ ...formData, phone: text })}
                keyboardType="phone-pad"
                placeholderTextColor={colors.textSecondary}
              />

              <TextInput
                style={styles.input}
                placeholder="Assigned Area"
                value={formData.assignedArea}
                onChangeText={(text) => setFormData({ ...formData, assignedArea: text })}
                placeholderTextColor={colors.textSecondary}
              />

              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>
                  {editingAgent ? 'Update Agent' : 'Create Agent'}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  agentCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  agentHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  agentAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  agentInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  agentName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  agentEmail: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  agentDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: colors.text,
    marginLeft: 8,
  },
  agentActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.primary + '20',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.error + '20',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    color: colors.error,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  modalForm: {
    padding: 20,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: colors.text,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: '600',
  },
});
