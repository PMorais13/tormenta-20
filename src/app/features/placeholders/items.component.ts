import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="placeholder">
      <h2>Itens & Equipamentos</h2>
      <p>Catálogo de itens e kit inicial será exibido nesta seção.</p>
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
export class ItemsComponent {}
