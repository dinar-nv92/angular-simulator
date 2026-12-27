import { Component } from '@angular/core';
import './training';
import { Colors } from '../enums/Color';
import './collection';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = 'РУМТИБЕТ'

  constructor(){
    this.saveDate();
    this.countVisits()
  }

  saveDate():void {
  localStorage.setItem('lastVisit', new Date().toISOString());
}
  countVisits(): void {
    const count = Number(localStorage.getItem('visitCount')) + 1;
    localStorage.setItem('visitCount', String(count));
  }
}

function colorCheck(colorString: string): boolean {
  return Object.values(Colors).includes(colorString as Colors);
}


