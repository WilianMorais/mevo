import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoricoServico } from './historico-servico';

describe('HistoricoServico', () => {
  let component: HistoricoServico;
  let fixture: ComponentFixture<HistoricoServico>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoricoServico]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoricoServico);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
