import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rules',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="placeholder">
      <h2>Regras & Ajuda</h2>
      <p>Resumo das regras básicas e referências rápidas ficarão aqui.</p>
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
export class RulesComponent {}
