import { Injectable } from '@angular/core';
import { Origin } from '../models/origin';

@Injectable({ providedIn: 'root' })
export class OriginsService {
  private origins: Origin[] = [
    {
      id: 'acolyte',
      name: 'Acólito',
      description: 'Cresceu em um templo, aprendendo rituais e deveres religiosos.',
      skills: ['Religião', 'Vontade'],
      benefits: ['Acesso a um pequeno santuário', 'Conhece rituais simples']
    },
    {
      id: 'mercenary',
      name: 'Mercenário',
      description: 'Viveu de contratos e batalhas, acostumado a perigos constantes.',
      skills: ['Iniciativa', 'Luta'],
      benefits: ['Reputação entre companhias de armas', 'Contato com fornecedores de armas']
    },
    {
      id: 'scholar',
      name: 'Estudioso',
      description: 'Passou anos em bibliotecas e universidades.',
      skills: ['Conhecimento', 'Investigação'],
      benefits: ['Acesso a tomos raros', 'Amizade com professores e mages']
    }
  ];

  getAll(): Origin[] {
    return this.origins;
  }

  getById(id: string): Origin | undefined {
    return this.origins.find((origin) => origin.id === id);
  }
}
