import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GradeService {

  constructor() { }

  getNotes(): number[] {
    return [8, 12, 15, 18, 5, 20];
  }
}
