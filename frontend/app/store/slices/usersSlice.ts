import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  idProofType: string;
  kycCompleted: boolean;
  balance: number;
  assignedAgentId: string | null;
  createdAt: string;
}

interface UsersState {
  users: User[];
}

const initialUsers: User[] = [
  {
    id: 'user1',
    email: 'john@example.com',
    password: 'password123',
    name: 'John Doe',
    phone: '+91 9876543210',
    address: '123 Main St, Village A',
    idProofType: 'Aadhar Card',
    kycCompleted: true,
    balance: 5000,
    assignedAgentId: 'agent1',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user2',
    email: 'mary@example.com',
    password: 'password123',
    name: 'Mary Smith',
    phone: '+91 9876543211',
    address: '456 Oak St, Village B',
    idProofType: 'Voter ID',
    kycCompleted: true,
    balance: 3200,
    assignedAgentId: 'agent1',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user3',
    email: 'raj@example.com',
    password: 'password123',
    name: 'Raj Kumar',
    phone: '+91 9876543212',
    address: '789 Pine St, Village A',
    idProofType: 'PAN Card',
    kycCompleted: true,
    balance: 7800,
    assignedAgentId: 'agent2',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user4',
    email: 'priya@example.com',
    password: 'password123',
    name: 'Priya Sharma',
    phone: '+91 9876543213',
    address: '321 Elm St, Village C',
    idProofType: 'Aadhar Card',
    kycCompleted: true,
    balance: 4500,
    assignedAgentId: 'agent2',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user5',
    email: 'amit@example.com',
    password: 'password123',
    name: 'Amit Patel',
    phone: '+91 9876543214',
    address: '654 Birch St, Village B',
    idProofType: 'Driving License',
    kycCompleted: true,
    balance: 6300,
    assignedAgentId: 'agent1',
    createdAt: new Date().toISOString(),
  },
];

const initialState: UsersState = {
  users: initialUsers,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },
    updateUser: (state, action: PayloadAction<User>) => {
      const index = state.users.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
    },
    updateUserBalance: (state, action: PayloadAction<{ userId: string; amount: number }>) => {
      const user = state.users.find((u) => u.id === action.payload.userId);
      if (user) {
        user.balance += action.payload.amount;
      }
    },
    assignAgent: (state, action: PayloadAction<{ userId: string; agentId: string }>) => {
      const user = state.users.find((u) => u.id === action.payload.userId);
      if (user) {
        user.assignedAgentId = action.payload.agentId;
      }
    },
  },
});

export const { addUser, updateUser, updateUserBalance, assignAgent } = usersSlice.actions;
export default usersSlice.reducer;
