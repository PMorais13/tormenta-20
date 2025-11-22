import { Injectable } from '@angular/core';
import { CharacterClass } from '../models/character-class';

@Injectable({ providedIn: 'root' })
export class ClassesService {
  private classes: CharacterClass[] = [
    {
      id: 'guerreiro',
      name: 'Guerreiro',
      description: 'Especialista em combate corpo a corpo, resistente e versátil.',
      hitDie: 10,
      primaryAttributes: ['strength', 'constitution'],
      classFeatures: ['Ataque Extra', 'Manobras de Combate']
    },
    {
      id: 'mago',
      name: 'Mago',
      description: 'Mestre das artes arcanas, manipula magia para atacar e controlar.',
      hitDie: 6,
      primaryAttributes: ['intelligence'],
      classFeatures: ['Tradição Arcana', 'Magias Preparadas']
    },
    {
      id: 'ladino',
      name: 'Ladino',
      description: 'Ágil e astuto, especialista em furtividade e golpes precisos.',
      hitDie: 8,
      primaryAttributes: ['dexterity', 'intelligence'],
      classFeatures: ['Ataque Furtivo', 'Evasão']
    },
    {
      id: 'clerigo',
      name: 'Clérigo',
      description: 'Servo de uma divindade, combina milagres e combate.',
      hitDie: 8,
      primaryAttributes: ['wisdom', 'charisma'],
      classFeatures: ['Canalizar Energia', 'Domínios Divinos']
    }
  ];

  getAll(): CharacterClass[] {
    return this.classes;
  }

  getById(id: string): CharacterClass | undefined {
    return this.classes.find((clazz) => clazz.id === id);
  }
}
