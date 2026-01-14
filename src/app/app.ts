import { Component } from '@angular/core';
import { LunarConverterComponent } from './components/lunar-converter/lunar-converter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LunarConverterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
