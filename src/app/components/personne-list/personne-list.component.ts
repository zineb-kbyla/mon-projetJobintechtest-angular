import { Component, OnInit } from '@angular/core';
import { Personne } from '../../classes/personne';
import { PersonneService } from '../../services/personne.service';

@Component({
  selector: 'app-personne-list',
  templateUrl: './personne-list.component.html',
  styleUrls: ['./personne-list.component.css']
})
export class PersonneListComponent implements OnInit {
  personnes: Personne[] = [];

  constructor(private personneService: PersonneService) { }

  ngOnInit(): void {
    this.personnes = this.personneService.getPersonnes();
  }
}
