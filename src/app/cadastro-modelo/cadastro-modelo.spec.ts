import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastroModelo } from './cadastro-modelo';

describe('CadastroModelo', () => {
  let component: CadastroModelo;
  let fixture: ComponentFixture<CadastroModelo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroModelo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroModelo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
