import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayerConfirmVoiceComponent } from './player-confirm-voice.component';

describe('PlayerConfirmVoiceComponent', () => {
  let component: PlayerConfirmVoiceComponent;
  let fixture: ComponentFixture<PlayerConfirmVoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlayerConfirmVoiceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlayerConfirmVoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
