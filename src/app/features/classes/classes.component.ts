import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClassesService } from '../../core/services/classes.service';
import { CharacterClass } from '../../core/models/character-class';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-header">
      <h2>Classes</h2>
      <p>Escolha o caminho heróico do seu personagem.</p>
    </section>

    <div class="grid">
      <article class="card" *ngFor="let clazz of classes">
        <header>
          <h3>{{ clazz.name }}</h3>
          <p class="muted">{{ clazz.description }}</p>
        </header>
        <p><strong>Dado de Vida:</strong> d{{ clazz.hitDie }}</p>
        <div>
          <strong>Atributos chave:</strong>
          <ul class="inline">
            <li *ngFor="let attr of clazz.primaryAttributes">{{ attr | titlecase }}</li>
          </ul>
        </div>
        <div>
          <strong>Características:</strong>
          <ul>
            <li *ngFor="let feature of clazz.classFeatures">{{ feature }}</li>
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
export class ClassesComponent {
  classes: CharacterClass[] = [];

  constructor(private classesService: ClassesService) {
    this.classes = this.classesService.getAll();
  }
}
