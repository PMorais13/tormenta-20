import { Routes } from '@angular/router';
import { BuilderComponent } from './features/builder/builder.component';
import { ClassesComponent } from './features/classes/classes.component';
import { HomeComponent } from './features/home/home.component';
import { RacesComponent } from './features/races/races.component';
import { ItemsComponent } from './features/placeholders/items.component';
import { RulesComponent } from './features/placeholders/rules.component';
import { SpellsComponent } from './features/placeholders/spells.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'builder', component: BuilderComponent },
  { path: 'races', component: RacesComponent },
  { path: 'classes', component: ClassesComponent },
  { path: 'spells', component: SpellsComponent },
  { path: 'items', component: ItemsComponent },
  { path: 'rules', component: RulesComponent },
  { path: '**', redirectTo: '' }
];
