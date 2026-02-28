import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSliderModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class RegisterComponent {

  // ── Reactive Form ────────────────────────────
  formdata: FormGroup = new FormGroup({
    userName:          new FormControl(''),
    email:             new FormControl('', [Validators.required, Validators.email]),
    password:          new FormControl('', [Validators.required, Validators.minLength(8)]),
    gender:            new FormControl('', [Validators.required]),
    birthDate:         new FormControl(null, [Validators.required]),
    address:           new FormControl(''),
    angularSkillLevel: new FormControl(5),
    selectedCountry:   new FormControl(''),
  });

  // ── Submitted snapshot ───────────────────────
  submitted         = false;
  userName          = '';
  email             = '';
  password          = '';
  gender            = '';
  address           = '';
  birthDate!:         Date;
  angularSkillLevel = 5;
  minSkillLevel     = 1;
  maxSkillLevel     = 10;

  // ── mat-select ───────────────────────────────
  selectedCountry   = '';
  countrySelectOpen = false;
  countries: string[] = [
    'Philippines', 'United States', 'Japan',
    'South Korea', 'Australia', 'Canada', 'Other',
  ];

  // ── mat-chip interests ───────────────────────
  allInterests: string[] = ['Web Dev', 'Mobile', 'UI / UX', 'Backend', 'DevOps', 'AI / ML'];
  activeInterests: Set<string> = new Set();

  // Getter so the template can call .join() easily
  get activeInterestsArray(): string[] {
    return Array.from(this.activeInterests);
  }

  // ── Profile completion ────────────────────────
  get profileCompletion(): number {
    let filled = 0;
    const f = this.formdata.controls;
    if (f['email'].valid   && f['email'].value)    filled++;
    if (f['password'].valid && f['password'].value) filled++;
    if (f['birthDate'].value)                       filled++;
    if (f['userName'].value)                        filled++;
    if (this.selectedCountry)                       filled++;
    if (f['gender'].value)                          filled++;
    return Math.round((filled / 6) * 100);
  }

  // ── Slider gradient ───────────────────────────
  get sliderFillPercent(): number {
    const val = this.formdata.get('angularSkillLevel')?.value ?? 5;
    return ((val - this.minSkillLevel) / (this.maxSkillLevel - this.minSkillLevel)) * 100;
  }

  // ── mat-select handlers ──────────────────────
  toggleSelect(event: Event): void {
    event.stopPropagation();
    this.countrySelectOpen = !this.countrySelectOpen;
  }

  selectCountry(event: Event, country: string): void {
    event.stopPropagation();
    this.selectedCountry = country;
    this.formdata.patchValue({ selectedCountry: country });
    this.countrySelectOpen = false;
  }

  // ── mat-chip handlers ────────────────────────
  toggleChip(interest: string): void {
    this.activeInterests.has(interest)
      ? this.activeInterests.delete(interest)
      : this.activeInterests.add(interest);
  }

  isChipActive(interest: string): boolean {
    return this.activeInterests.has(interest);
  }

  removeChip(event: Event, interest: string): void {
    event.stopPropagation();
    this.activeInterests.delete(interest);
  }

  // ── Form submit ──────────────────────────────
  onClickSubmit(data: {
    userName: string; email: string; password: string;
    gender: string; address: string; birthDate: Date;
    angularSkillLevel: number;
  }): void {
    this.submitted         = true;
    this.userName          = data.userName;
    this.email             = data.email;
    this.password          = data.password;
    this.gender            = data.gender;
    this.address           = data.address;
    this.angularSkillLevel = data.angularSkillLevel;
    this.birthDate         = data.birthDate;

    if (this.formdata.valid) {
      console.log('Form Submitted!', this.formdata.value);
    } else {
      console.log('Form is not valid!');
    }
  }
}