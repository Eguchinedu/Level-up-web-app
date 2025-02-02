import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorrectModalTwoComponent } from './correct-modal-two.component';

describe('CorrectModalTwoComponent', () => {
  let component: CorrectModalTwoComponent;
  let fixture: ComponentFixture<CorrectModalTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CorrectModalTwoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CorrectModalTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
