import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spells',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="placeholder">
      <h2>Magias</h2>
      <p>Catálogo básico de magias será adicionado aqui.</p>
    </section>
  `,
  styles: [
    `
      .placeholder {
        background: #fff;
        padding: 1.5rem;
        border-radius: 10px;
        border: 1px solid #e7e7e7;
      }
    `
  ]
})
export class SpellsComponent {}
