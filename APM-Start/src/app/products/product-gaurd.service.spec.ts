import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { ProductGaurdService } from './product-gaurd.service';

describe('ProductGaurdService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProductGaurdService]
    });
  });

  it('should be created', () => {
    expect(TestBed.inject(ProductGaurdService)).toBeTruthy();
  });
});
