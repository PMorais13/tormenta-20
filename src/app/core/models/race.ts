export interface Race {
  id: string;
  name: string;
  description: string;
  attributeModifiers?: Partial<Record<AttributeKey, number>>;
  traits: string[];
}

export type AttributeKey =
  | 'strength'
  | 'dexterity'
  | 'constitution'
  | 'intelligence'
  | 'wisdom'
  | 'charisma';
