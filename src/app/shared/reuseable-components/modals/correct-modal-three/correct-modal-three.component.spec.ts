import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorrectModalThreeComponent } from './correct-modal-three.component';

describe('CorrectModalThreeComponent', () => {
  let component: CorrectModalThreeComponent;
  let fixture: ComponentFixture<CorrectModalThreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CorrectModalThreeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CorrectModalThreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
