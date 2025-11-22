import { CharacterClass } from './character-class';
import { Origin } from './origin';
import { Power } from './power';
import { AttributeKey, Race } from './race';

export interface Character {
  name: string;
  level: number;
  alignment?: string;
  race?: Race;
  class?: CharacterClass;
  origin?: Origin;
  attributes: Record<AttributeKey, number>;
  skills: string[];
  powers: Power[];
  hitPoints: number;
  equipment: string[];
}
