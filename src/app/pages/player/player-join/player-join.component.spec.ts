import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayerJoinComponent } from './player-join.component';

describe('PlayerJoinComponent', () => {
  let component: PlayerJoinComponent;
  let fixture: ComponentFixture<PlayerJoinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlayerJoinComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlayerJoinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
