import { Component, OnInit } from '@angular/core';
import { GradeService } from '../../services/grade.service';

@Component({
  selector: 'app-grade-list',
  templateUrl: './grade-list.component.html',
  styleUrls: ['./grade-list.component.css']
})
export class GradeListComponent implements OnInit {
  notes: number[] = [];

  constructor(private gradeService: GradeService) { }

  ngOnInit(): void {
    this.notes = this.gradeService.getNotes();
  }
}
