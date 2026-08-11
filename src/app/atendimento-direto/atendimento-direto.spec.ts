import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtendimentoDireto } from './atendimento-direto';

describe('AtendimentoDireto', () => {
  let component: AtendimentoDireto;
  let fixture: ComponentFixture<AtendimentoDireto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtendimentoDireto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtendimentoDireto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
