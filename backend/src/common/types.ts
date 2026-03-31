import { firestore } from "firebase-admin";

export type ScanStatus = 'pinding' | 'running' | 'done' | 'failed';
export type Sentiment = 'positive' | 'neutral' | 'negative';
export type Engine = 'chatgpt-style' | 'gemini-style' | 'perplexity-style';

export interface Brand {
  id?: string;
  name: string;
  createAt: firestore.Timestamp
}

export interface Scan {
  id?: string;
  brandId: string;
  status: ScanStatus;
  createAt: firestore.Timestamp;
  completedAt?: firestore.Timestamp;
}

export interface ScanResult {
  id?: string;
  scanId: string;
  engine: Engine;
  prompt: string;
  response: string;
  mentioned: boolean;
  position: number | null;
  sentiment: Sentiment;
  visibilityScore: number;
  createAt: firestore.Timestamp;
}
