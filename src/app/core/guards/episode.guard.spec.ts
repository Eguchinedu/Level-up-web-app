import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { episodeGuard } from './episode.guard';

describe('episodeGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => episodeGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
