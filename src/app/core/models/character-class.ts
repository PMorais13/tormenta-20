import { AttributeKey } from './race';

export interface CharacterClass {
  id: string;
  name: string;
  description: string;
  hitDie: number;
  primaryAttributes: AttributeKey[];
  classFeatures: string[];
}
