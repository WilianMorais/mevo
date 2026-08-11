import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastroTempo } from './cadastro-tempo';

describe('CadastroTempo', () => {
  let component: CadastroTempo;
  let fixture: ComponentFixture<CadastroTempo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroTempo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroTempo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
