import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-atendimento-direto',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './atendimento-direto.html',
  styleUrl: './atendimento-direto.scss',
})
export class AtendimentoDireto {
  isFormularioHabilitado: boolean = false;

  toggleFormulario(event: any) {
    this.isFormularioHabilitado = event.target.checked;
  }

  isVeiculoHabilitado: boolean = false;

  toggleVeiculo(event: any) {
    this.isVeiculoHabilitado = event.target.checked;
    if (!this.isVeiculoHabilitado) {
      this.cancelarEdicaoVeiculo();
    }
  }

  veiculo = {
    modelo: '',
    anoModelo: '',
    dataVenda: '',
    chassi: '',
    numMotor: '',
    numCaixa: ''
  };

  veiculoTemp = {
    modelo: '',
    anoModelo: '',
    dataVenda: '',
    chassi: '',
    numMotor: '',
    numCaixa: ''
  };

  salvarVeiculo() {
    this.veiculo = { ...this.veiculoTemp };
  }

  cancelarEdicaoVeiculo() {
    this.veiculoTemp = { ...this.veiculo };
  }

  // ---- Lógica de busca / botão Abrir OS ----
  termoPesquisa: string = '';
  veiculoEncontrado: boolean = false;

  pesquisarVeiculo() {
    // Substitua pela sua chamada real de serviço/API
    const resultado = this.buscarVeiculoNoSistema(this.termoPesquisa);

    if (resultado) {
      this.veiculo = { ...resultado };
      this.veiculoEncontrado = true;
    } else {
      this.veiculoEncontrado = false;
    }
  }

  private buscarVeiculoNoSistema(termo: string): any | null {
    if (!termo) return null;

    // Exemplo de retorno simulado
    return termo === 'ABC1234'
      ? {
          modelo: 'Fusca',
          anoModelo: '1980',
          dataVenda: '2024-01-01',
          chassi: '12345',
          numMotor: '6789',
          numCaixa: '0011'
        }
      : null;
  }
}
