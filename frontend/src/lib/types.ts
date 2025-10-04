export type ReactionCategory = 'fusion' | 'fission' | 'decay' | 'capture';

export interface ReactionSummary {
  id: string;
  name: string;
  category: ReactionCategory;
}

export interface Reaction {
  id: string;
  name: string;
  category: ReactionCategory;
  reactants: string[];
  products: string[];
  explanation: string;
  energyDescriptor: string;
  qValueMeV?: number;
  sourceReference: string;
}

export interface ApiError {
  error: string;
  code: string;
}
