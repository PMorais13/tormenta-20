import { Injectable } from '@angular/core';
import { Race } from '../models/race';

@Injectable({ providedIn: 'root' })
export class RacesService {
  private races: Race[] = [
    {
      id: 'humano',
      name: 'Humano',
      description:
        'Versáteis e determinados, humanos podem se adaptar a praticamente qualquer papel.',
      attributeModifiers: { wisdom: 1, charisma: 1 },
      traits: ['Adaptável', 'Ambição']
    },
    {
      id: 'qareen',
      name: 'Qareen',
      description: 'Seres mágicos tocados pelo Plano das Ideias, frequentemente carismáticos.',
      attributeModifiers: { charisma: 2 },
      traits: ['Tocado Pela Tormenta', 'Sopro Elemental']
    },
    {
      id: 'goblin',
      name: 'Goblin',
      description: 'Criaturas ágeis e resilientes, especialistas em sobreviver e improvisar.',
      attributeModifiers: { dexterity: 2 },
      traits: ['Visão no Escuro', 'Espírito Inventivo']
    }
  ];

  getAll(): Race[] {
    return this.races;
  }

  getById(id: string): Race | undefined {
    return this.races.find((race) => race.id === id);
  }
}
