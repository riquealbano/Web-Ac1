import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdutosPagina } from './produtos-pagina';

describe('ProdutosPagina', () => {
  let component: ProdutosPagina;
  let fixture: ComponentFixture<ProdutosPagina>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProdutosPagina]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdutosPagina);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
