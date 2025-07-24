import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndShowConfirmModalComponent } from './end-show-confirm-modal.component';

describe('EndShowConfirmModalComponent', () => {
  let component: EndShowConfirmModalComponent;
  let fixture: ComponentFixture<EndShowConfirmModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EndShowConfirmModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EndShowConfirmModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
