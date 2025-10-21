import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { format } from 'date-fns';

export interface Collection {
  id: string;
  userId: string;
  agentId: string;
  amount: number;
  date: string;
  status: 'collected' | 'pending' | 'verified' | 'approved';
  remarks: string;
  createdAt: string;
}

interface CollectionsState {
  collections: Collection[];
}

// Generate some dummy collections for the past few days
const generateDummyCollections = (): Collection[] => {
  const collections: Collection[] = [];
  const userIds = ['user1', 'user2', 'user3', 'user4', 'user5'];
  const agentIds = ['agent1', 'agent2'];
  const statuses: Array<'collected' | 'pending' | 'verified' | 'approved'> = ['collected', 'pending', 'verified', 'approved'];
  
  let id = 1;
  
  // Generate collections for the past 7 days
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    
    // Each user gets 1-2 collections per day
    userIds.forEach((userId, index) => {
      const numCollections = Math.random() > 0.5 ? 2 : 1;
      for (let j = 0; j < numCollections; j++) {
        const amount = Math.floor(Math.random() * 9) * 100 + 100; // 100-1000 in increments of 100
        const agentId = index < 3 ? 'agent1' : 'agent2';
        const status = i === 0 ? (Math.random() > 0.5 ? 'collected' : 'pending') : statuses[Math.min(Math.floor(Math.random() * 4), 3)];
        
        collections.push({
          id: `col${id++}`,
          userId,
          agentId,
          amount,
          date: dateStr,
          status,
          remarks: status === 'pending' ? 'Awaiting verification' : '',
          createdAt: date.toISOString(),
        });
      }
    });
  }
  
  return collections;
};

const initialState: CollectionsState = {
  collections: generateDummyCollections(),
};

const collectionsSlice = createSlice({
  name: 'collections',
  initialState,
  reducers: {
    addCollection: (state, action: PayloadAction<Collection>) => {
      state.collections.push(action.payload);
    },
    updateCollectionStatus: (state, action: PayloadAction<{ id: string; status: 'collected' | 'pending' | 'verified' | 'approved'; remarks?: string }>) => {
      const collection = state.collections.find((c) => c.id === action.payload.id);
      if (collection) {
        collection.status = action.payload.status;
        if (action.payload.remarks !== undefined) {
          collection.remarks = action.payload.remarks;
        }
      }
    },
    deleteCollection: (state, action: PayloadAction<string>) => {
      state.collections = state.collections.filter((c) => c.id !== action.payload);
    },
  },
});

export const { addCollection, updateCollectionStatus, deleteCollection } = collectionsSlice.actions;
export default collectionsSlice.reducer;
