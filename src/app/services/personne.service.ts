import { Injectable } from '@angular/core';
import { Personne } from '../classes/personne';

@Injectable({
  providedIn: 'root'
})
export class PersonneService {

  constructor() { }

  getPersonnes(): Personne[] {
    return [
      new Personne('Ahmed', 'Ben Salah', 25, 'Masculin'),
      new Personne('Sarra', 'Trabelsi', 22, 'Féminin'),
      new Personne('Mohamed', 'Gharbi', 30, 'Masculin')
    ];
  }
}
