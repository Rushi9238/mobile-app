import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Agent {
  id: string;
  email: string;
  password: string;
  name: string;
  phone: string;
  assignedArea: string;
  createdAt: string;
}

interface AgentsState {
  agents: Agent[];
}

const initialAgents: Agent[] = [
  {
    id: 'agent1',
    email: 'agent1@pigmy.com',
    password: 'agent123',
    name: 'Ramesh Kumar',
    phone: '+91 9876543220',
    assignedArea: 'Village A & B',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'agent2',
    email: 'agent2@pigmy.com',
    password: 'agent123',
    name: 'Sunita Devi',
    phone: '+91 9876543221',
    assignedArea: 'Village C & D',
    createdAt: new Date().toISOString(),
  },
];

const initialState: AgentsState = {
  agents: initialAgents,
};

const agentsSlice = createSlice({
  name: 'agents',
  initialState,
  reducers: {
    addAgent: (state, action: PayloadAction<Agent>) => {
      state.agents.push(action.payload);
    },
    updateAgent: (state, action: PayloadAction<Agent>) => {
      const index = state.agents.findIndex((a) => a.id === action.payload.id);
      if (index !== -1) {
        state.agents[index] = action.payload;
      }
    },
    deleteAgent: (state, action: PayloadAction<string>) => {
      state.agents = state.agents.filter((a) => a.id !== action.payload);
    },
  },
});

export const { addAgent, updateAgent, deleteAgent } = agentsSlice.actions;
export default agentsSlice.reducer;
