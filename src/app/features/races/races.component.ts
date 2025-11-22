import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RacesService } from '../../core/services/races.service';
import { Race } from '../../core/models/race';

@Component({
  selector: 'app-races',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-header">
      <h2>Raças</h2>
      <p>Explore algumas das raças mais comuns em Arton.</p>
    </section>

    <div class="grid">
      <article class="card" *ngFor="let race of races">
        <header>
          <h3>{{ race.name }}</h3>
          <p class="muted">{{ race.description }}</p>
        </header>
        <div class="traits">
          <strong>Traços:</strong>
          <ul>
            <li *ngFor="let trait of race.traits">{{ trait }}</li>
          </ul>
        </div>
        <div *ngIf="race.attributeModifiers">
          <strong>Atributos:</strong>
          <ul class="inline">
            <li *ngFor="let mod of race.attributeModifiers | keyvalue">
              {{ mod.key | titlecase }}: +{{ mod.value }}
            </li>
          </ul>
        </div>
      </article>
    </div>
  `,
  styles: [
    `
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 1rem;
      }
      .card {
        background: #fff;
        padding: 1rem;
        border-radius: 10px;
        border: 1px solid #e7e7e7;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
      }
      .page-header {
        margin-bottom: 1.5rem;
      }
      .page-header h2 {
        margin-bottom: 0.4rem;
      }
      .muted {
        color: #666;
      }
      .inline {
        display: flex;
        gap: 0.5rem;
        padding: 0;
        list-style: none;
      }
      ul {
        margin: 0.3rem 0;
      }
    `
  ]
})
export class RacesComponent {
  races: Race[] = [];

  constructor(private racesService: RacesService) {
    this.races = this.racesService.getAll();
  }
}
