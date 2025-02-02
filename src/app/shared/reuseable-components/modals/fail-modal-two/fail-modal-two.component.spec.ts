import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FailModalTwoComponent } from './fail-modal-two.component';

describe('FailModalTwoComponent', () => {
  let component: FailModalTwoComponent;
  let fixture: ComponentFixture<FailModalTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FailModalTwoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FailModalTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
