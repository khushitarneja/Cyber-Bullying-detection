
export enum BullyingClass {
  HATE_SPEECH = 'Hate Speech',
  THREAT = 'Threat',
  INSULT = 'Insult / Harassment',
  IDENTITY_ABUSE = 'Identity-based Abuse',
  SARCASM = 'Sarcasm / Implicit Bullying',
  NON_BULLYING = 'Non-Bullying'
}

export type CyberbullyingStatus = 'CYBERBULLYING DETECTED' | 'NON-CYBERBULLYING';

export interface TraditionalModelResult {
  label: string;
  confidence: number;
  is_toxic: boolean;
}

export type ModerationLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface PredictionResult {
  label: BullyingClass;
  cyberbullyingStatus: CyberbullyingStatus;
  confidence: number;
  scores: Record<BullyingClass, number>;
  reasoning: string;
  detectedLanguage: string;
  warningLabel: string;
  impactContext: string;
  safetyRecommendation: string;
  suggestedActions: string[];
  safetyFlag: boolean;
  traditionalModels?: Record<string, TraditionalModelResult>;
  interventionNudge?: string;
  interventionType?: 'EDUCATIONAL' | 'RESTRICTIVE' | 'NONE';
  moderationLevel: ModerationLevel;
  politeAlternative?: string;
  toxicKeywords: string[];
  sentimentScore: number; // -1 to 1
}

export interface UserSessionStats {
  totalMessages: number;
  toxicMessages: number;
  toxicityScore: number; // 0 to 100
}

export interface SocialMediaPost {
  id: string;
  username: string;
  text: string;
  platform: 'twitter' | 'reddit' | 'youtube' | 'instagram';
  timestamp: string;
  prediction?: PredictionResult;
  isFlagged?: boolean;
}

export interface TrainingMetric {
  epoch: number;
  accuracy: number;
  loss: number;
  val_accuracy: number;
  val_loss: number;
}

export interface ConfusionMatrixItem {
  actual: string;
  predicted: string;
  count: number;
}
