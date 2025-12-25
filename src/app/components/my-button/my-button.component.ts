import { Component } from '@angular/core';
import { Personne } from '../../classes/personne';

@Component({
  selector: 'app-my-button',
  templateUrl: './my-button.component.html',
  styleUrls: ['./my-button.component.css']
})
export class MyButtonComponent {
  Personne: Personne=new Personne('Youssef','Mohamed',25,'Masculin');

}
