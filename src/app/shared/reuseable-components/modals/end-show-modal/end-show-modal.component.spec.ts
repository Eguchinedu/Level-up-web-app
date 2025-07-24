import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndShowModalComponent } from './end-show-modal.component';

describe('EndShowModalComponent', () => {
  let component: EndShowModalComponent;
  let fixture: ComponentFixture<EndShowModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EndShowModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EndShowModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
