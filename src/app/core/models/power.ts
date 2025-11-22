export type PowerType = 'racial' | 'class' | 'general';

export interface Power {
  id: string;
  name: string;
  description: string;
  type: PowerType;
  source?: string;
}
