import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrcamentosNovos } from './orcamentos-novos';

describe('OrcamentosNovos', () => {
  let component: OrcamentosNovos;
  let fixture: ComponentFixture<OrcamentosNovos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrcamentosNovos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrcamentosNovos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
