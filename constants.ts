
import { BullyingClass, TrainingMetric, ConfusionMatrixItem } from './types';

export const TRAINING_METRICS: TrainingMetric[] = [
  { epoch: 1, accuracy: 0.65, loss: 1.20, val_accuracy: 0.72, val_loss: 1.10 },
  { epoch: 2, accuracy: 0.78, loss: 0.85, val_accuracy: 0.81, val_loss: 0.75 },
  { epoch: 3, accuracy: 0.84, loss: 0.62, val_accuracy: 0.85, val_loss: 0.58 },
  { epoch: 4, accuracy: 0.89, loss: 0.45, val_accuracy: 0.88, val_loss: 0.48 },
  { epoch: 5, accuracy: 0.92, loss: 0.35, val_accuracy: 0.91, val_loss: 0.40 },
  { epoch: 6, accuracy: 0.94, loss: 0.28, val_accuracy: 0.93, val_loss: 0.35 },
  { epoch: 7, accuracy: 0.96, loss: 0.22, val_accuracy: 0.94, val_loss: 0.32 },
  { epoch: 8, accuracy: 0.97, loss: 0.18, val_accuracy: 0.95, val_loss: 0.29 },
];

export const CLASSES_ORDER = [
  BullyingClass.HATE_SPEECH,
  BullyingClass.THREAT,
  BullyingClass.INSULT,
  BullyingClass.IDENTITY_ABUSE,
  BullyingClass.SARCASM,
  BullyingClass.NON_BULLYING
];

export const MOCK_CONFUSION_MATRIX: ConfusionMatrixItem[] = [
  { actual: "Hate Speech", predicted: "Hate Speech", count: 92 },
  { actual: "Hate Speech", predicted: "Insult", count: 5 },
  { actual: "Threat", predicted: "Threat", count: 88 },
  { actual: "Threat", predicted: "Hate Speech", count: 4 },
  { actual: "Insult", predicted: "Insult", count: 95 },
  { actual: "Identity Abuse", predicted: "Identity Abuse", count: 91 },
  { actual: "Sarcasm", predicted: "Sarcasm", count: 72 },
  { actual: "Sarcasm", predicted: "Non-Bullying", count: 18 },
  { actual: "Non-Bullying", predicted: "Non-Bullying", count: 98 },
];

export const CLASS_COLORS: Record<string, string> = {
  [BullyingClass.HATE_SPEECH]: '#ef4444',
  [BullyingClass.THREAT]: '#f97316',
  [BullyingClass.INSULT]: '#f59e0b',
  [BullyingClass.IDENTITY_ABUSE]: '#8b5cf6',
  [BullyingClass.SARCASM]: '#3b82f6',
  [BullyingClass.NON_BULLYING]: '#10b981',
};
