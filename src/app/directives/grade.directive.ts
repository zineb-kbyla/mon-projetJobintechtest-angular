import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appGrade]'
})
export class GradeDirective implements OnInit {
  @Input('appGrade') grade!: number;

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  ngOnInit(): void {
    let message = '';
    if (this.grade >= 0 && this.grade <= 9) {
      message = 'ECHEC';
    } else if (this.grade >= 10 && this.grade <= 13) {
      message = 'MOYEN';
    } else if (this.grade >= 14 && this.grade <= 16) {
      message = 'BIEN';
    } else {
      message = 'TRES BIEN';
    }
    this.renderer.setProperty(this.el.nativeElement, 'innerText', message);
  }
}
