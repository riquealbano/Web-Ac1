import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdutosSobre } from './produtos-sobre';

describe('ProdutosSobre', () => {
  let component: ProdutosSobre;
  let fixture: ComponentFixture<ProdutosSobre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProdutosSobre]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdutosSobre);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
