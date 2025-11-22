import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Character } from '../../core/models/character';
import { CharacterClass } from '../../core/models/character-class';
import { Origin } from '../../core/models/origin';
import { Power } from '../../core/models/power';
import { AttributeKey, Race } from '../../core/models/race';
import { ClassesService } from '../../core/services/classes.service';
import { OriginsService } from '../../core/services/origins.service';
import { PowersService } from '../../core/services/powers.service';
import { RacesService } from '../../core/services/races.service';

@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './builder.component.html',
  styleUrls: ['./builder.component.scss']
})
export class BuilderComponent {
  steps = [
    'Dados básicos',
    'Raça',
    'Classe',
    'Origem',
    'Atributos',
    'Perícias & Poderes',
    'Equipamentos',
    'Resumo'
  ];
  currentStep = 0;
  attributeBudget = 72;
  attributeKeys: AttributeKey[] = [
    'strength',
    'dexterity',
    'constitution',
    'intelligence',
    'wisdom',
    'charisma'
  ];
  skillsOptions = [
    'Acrobacia',
    'Arcanismo',
    'Atletismo',
    'Fortitude',
    'Furtividade',
    'Intuição',
    'Percepção',
    'Sobrevivência',
    'Vontade'
  ];

  races: Race[] = [];
  classes: CharacterClass[] = [];
  origins: Origin[] = [];
  powers: Power[] = [];
  generatedCharacter?: Character;
  builderForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private racesService: RacesService,
    private classesService: ClassesService,
    private originsService: OriginsService,
    private powersService: PowersService
  ) {
    this.builderForm = this.fb.group({
      basics: this.fb.group({
        name: ['', Validators.required],
        level: [1, [Validators.required, Validators.min(1), Validators.max(20)]],
        alignment: ['Neutro']
      }),
      raceId: ['', Validators.required],
      classId: ['', Validators.required],
      originId: [''],
      attributes: this.fb.group({
        strength: [12, [Validators.required, Validators.min(1)]],
        dexterity: [12, [Validators.required, Validators.min(1)]],
        constitution: [12, [Validators.required, Validators.min(1)]],
        intelligence: [10, [Validators.required, Validators.min(1)]],
        wisdom: [10, [Validators.required, Validators.min(1)]],
        charisma: [10, [Validators.required, Validators.min(1)]]
      }),
      skills: this.fb.control<string[]>([]),
      powers: this.fb.control<string[]>([]),
      equipment: this.fb.control('Kit de aventureiro, armas simples')
    });

    this.races = this.racesService.getAll();
    this.classes = this.classesService.getAll();
    this.origins = this.originsService.getAll();
    this.powers = this.powersService.getAll();
  }

  get attributesGroup(): FormGroup {
    return this.builderForm.get('attributes') as FormGroup;
  }

  get skillsControl() {
    return this.builderForm.get('skills');
  }

  get powersControl() {
    return this.builderForm.get('powers');
  }

  get remainingAttributePoints(): number {
    const values = this.attributesGroup.value as Record<AttributeKey, number>;
    const total = Object.values(values).reduce((sum: number, value) => sum + Number(value ?? 0), 0);
    return this.attributeBudget - total;
  }

  get skillsList(): string {
    return (this.generatedCharacter?.skills ?? []).join(', ');
  }

  get powersList(): string {
    const powers = this.generatedCharacter?.powers ?? [];
    const list = powers.map((power) => power.name).join(', ');
    return list || '—';
  }

  get equipmentList(): string {
    return (this.generatedCharacter?.equipment ?? []).join(', ');
  }

  get selectedRace(): Race | undefined {
    const id = this.builderForm.get('raceId')?.value;
    return this.racesService.getById(id as string);
  }

  get selectedClass(): CharacterClass | undefined {
    const id = this.builderForm.get('classId')?.value;
    return this.classesService.getById(id as string);
  }

  get selectedOrigin(): Origin | undefined {
    const id = this.builderForm.get('originId')?.value;
    return this.originsService.getById(id as string);
  }

  previousStep(): void {
    this.currentStep = Math.max(0, this.currentStep - 1);
  }

  nextStep(): void {
    if (this.isStepValid(this.currentStep)) {
      this.currentStep = Math.min(this.steps.length - 1, this.currentStep + 1);
    } else {
      this.touchCurrentControls();
    }
  }

  isStepValid(step: number): boolean {
    switch (step) {
      case 0:
        return (this.builderForm.get('basics') as FormGroup).valid;
      case 1:
        return !!this.selectedRace;
      case 2:
        return !!this.selectedClass;
      case 3:
        return true;
      case 4:
        return this.remainingAttributePoints >= 0;
      case 5:
        return (this.skillsControl?.value as string[]).length > 0;
      default:
        return true;
    }
  }

  touchCurrentControls(): void {
    if (this.currentStep === 0) {
      (this.builderForm.get('basics') as FormGroup).markAllAsTouched();
    }
  }

  toggleMultiSelect(controlName: 'skills' | 'powers', value: string, event: Event): void {
    const control = this.builderForm.get(controlName);
    if (!control) return;
    const target = event.target as HTMLInputElement | null;
    const checked = !!target?.checked;
    const current = new Set(control.value as string[]);
    if (checked) {
      current.add(value);
    } else {
      current.delete(value);
    }
    control.setValue(Array.from(current));
  }

  calculateHitPoints(): number {
    const clazz = this.selectedClass;
    const constitution = this.attributesGroup.value['constitution'] ?? 10;
    const modifier = Math.floor((constitution - 10) / 2);
    const base = clazz ? clazz.hitDie : 8;
    const level = (this.builderForm.get('basics') as FormGroup).get('level')?.value ?? 1;
    return base + modifier * level;
  }

  generateCharacter(): void {
    if (!this.builderForm.valid || this.remainingAttributePoints < 0) {
      this.builderForm.markAllAsTouched();
      return;
    }

    this.generatedCharacter = {
      name: (this.builderForm.get('basics') as FormGroup).get('name')?.value,
      level: (this.builderForm.get('basics') as FormGroup).get('level')?.value,
      alignment: (this.builderForm.get('basics') as FormGroup).get('alignment')?.value,
      race: this.selectedRace,
      class: this.selectedClass,
      origin: this.selectedOrigin,
      attributes: this.attributesGroup.value as Record<AttributeKey, number>,
      skills: this.skillsControl?.value as string[],
      powers: (this.powersControl?.value as string[]).map((id) => this.powersService.getById(id)!).filter(Boolean) as Power[],
      hitPoints: this.calculateHitPoints(),
      equipment: (this.builderForm.get('equipment')?.value as string).split(',').map((item) => item.trim())
    };

    this.currentStep = this.steps.length - 1;
  }
}
