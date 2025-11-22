import { Injectable } from '@angular/core';
import { Power } from '../models/power';

@Injectable({ providedIn: 'root' })
export class PowersService {
  private powers: Power[] = [
    {
      id: 'vontade-de-ferro',
      name: 'Vontade de Ferro',
      description: 'Você é treinado para resistir a encantamentos e efeitos mentais.',
      type: 'general'
    },
    {
      id: 'golpe-poderoso',
      name: 'Golpe Poderoso',
      description: 'Você sacrifica precisão por força bruta em seus ataques.',
      type: 'class',
      source: 'Guerreiro'
    },
    {
      id: 'magia-instintiva',
      name: 'Magia Instintiva',
      description: 'Seu talento inato facilita manipular magias simples.',
      type: 'racial',
      source: 'Qareen'
    }
  ];

  getAll(): Power[] {
    return this.powers;
  }

  getById(id: string): Power | undefined {
    return this.powers.find((power) => power.id === id);
  }
}
