import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TesteVeiculo } from './teste-veiculo';

describe('TesteVeiculo', () => {
  let component: TesteVeiculo;
  let fixture: ComponentFixture<TesteVeiculo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TesteVeiculo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TesteVeiculo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
