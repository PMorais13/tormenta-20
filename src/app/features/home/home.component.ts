import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="hero">
      <h1>Tormenta 20 – Character Builder</h1>
      <p>
        Monte sua ficha de personagem com um fluxo guiado, edite atributos, selecione raça, classe
        e poderes inspirados no cenário de Arton.
      </p>
      <a class="primary" routerLink="/builder">Ir para o Builder</a>
    </section>
  `,
  styles: [
    `
      .hero {
        text-align: center;
        padding: 3rem 1rem;
        max-width: 900px;
        margin: 0 auto;
      }
      h1 {
        font-size: 2.5rem;
        margin-bottom: 1rem;
      }
      p {
        color: #444;
        margin-bottom: 1.5rem;
      }
      .primary {
        display: inline-block;
        background: linear-gradient(135deg, #7c1717, #c92a2a);
        color: #fff;
        padding: 0.9rem 1.4rem;
        border-radius: 8px;
        text-decoration: none;
        font-weight: 600;
        transition: transform 150ms ease, box-shadow 150ms ease;
      }
      .primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
      }
    `
  ]
})
export class HomeComponent {}
