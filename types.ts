export enum MBTIGroup {
  ANALYSTS = 'Analysts',
  DIPLOMATS = 'Diplomats',
  SENTINELS = 'Sentinels',
  EXPLORERS = 'Explorers',
}

export interface MBTITypeData {
  code: string;
  name: string;
  group: MBTIGroup;
  description: string;
  color: string;
}

export interface MBTIResponse {
  mbtiCode: string;
  content: string;
  keyword: string;
}

export interface ChatState {
  question: string;
  responses: MBTIResponse[];
  loading: boolean;
  error: string | null;
}