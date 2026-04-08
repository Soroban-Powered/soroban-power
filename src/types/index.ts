export interface Milestone {
  id: number;
  title: string;
  description: string;
  amount: number;
  completed: boolean;
  evidenceUrl: string;
  votingDeadline: number;
  votesYes: number;
  votesNo: number;
}

export interface Campaign {
  ngoAddress: string;
  title: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  milestones: Milestone[];
  donors: Record<string, number>;
  createdAt: number;
  isActive: boolean;
}

export interface Vote {
  voter: string;
  milestoneId: number;
  vote: boolean; // true for yes, false for no
  weight: number;
  timestamp: number;
}

export interface WalletInfo {
  publicKey: string;
  isConnected: boolean;
  network: 'testnet' | 'mainnet' | 'public' | 'future';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  ngoAddress: string;
  targetAmount: number;
  currentAmount: number;
  milestones: Milestone[];
  donors: Record<string, number>;
  createdAt: number;
  status: 'active' | 'completed' | 'pending';
  category: string;
  location?: string;
}

export interface Donation {
  id: string;
  donorAddress: string;
  amount: number;
  timestamp: number;
  projectId: string;
  transactionHash: string;
}

export interface TransparencyEvent {
  id: string;
  type: 'donation' | 'milestone_submitted' | 'milestone_approved' | 'funds_released';
  timestamp: number;
  description: string;
  amount?: number;
  actor: string;
  transactionHash?: string;
}
