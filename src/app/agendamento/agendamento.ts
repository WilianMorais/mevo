import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-agendamento',
  imports: [CommonModule, DatePipe, FormsModule, RouterLink],
  templateUrl: './agendamento.html',
  styleUrl: './agendamento.scss',
})
export class Agendamento {
  dataAtual = new Date();
  dataCalendario = new Date();

  diasSemana: string[] = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
  diasCalendario: { numero: number; mesAtual: boolean; dataObj: Date }[] = [];
  mesAnoTexto: string = '';

  consultores = [
    { nome: 'Consultor 1' },
    { nome: 'Consultor 2' },
  ];

  indiceAtual = 0;
  itensPorPagina = 3;

  horariosLista: string[] = [
    '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00',
    '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00',
    '21:30', '22:00', '22:30', '23:00'
  ];

  agendamentos: { 
    [key: string]: { 
      texto: string; 
      proprietario?: string; 
      modelo?: string; 
      chassi?: string; 
      cor?: string; 
      descricao?: string; 
      primeiraPassagem?: boolean;
      km?: string;
      horasMotor?: string;
    } 
  } = {};

  mostrarModal = false;
  horarioSelecionado = '';
  consultorSelecionado: { nome: string } | null = null;
  
  formPlaca = '';
  formProprietario = '';
  formModelo = '';
  formChassi = '';
  formCor = '';
  formDescricao = '';
  formKm = '';
  formHorasMotor = '';
  primeiraPassagem = false;

  constructor() {
    this.gerarCalendario();
  }

  mesSeguinte() {
    this.dataCalendario.setMonth(this.dataCalendario.getMonth() + 1);
    this.dataCalendario = new Date(this.dataCalendario);
    this.gerarCalendario();
  }

  mesAnterior() {
    this.dataCalendario.setMonth(this.dataCalendario.getMonth() - 1);
    this.dataCalendario = new Date(this.dataCalendario);
    this.gerarCalendario();
  }

  selecionarData(data: Date) {
    this.dataAtual = new Date(data);
  }

  gerarCalendario() {
    const ano = this.dataCalendario.getFullYear();
    const mes = this.dataCalendario.getMonth();

    const nomeMeses = [
      'JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO',
      'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'
    ];
    this.mesAnoTexto = `${nomeMeses[mes]} DE ${ano}`;

    this.diasCalendario = [];

    const primeiroDiaDoMes = new Date(ano, mes, 1);
    const diaSemanaInicio = primeiroDiaDoMes.getDay();

    const ultimoDiaDoMes = new Date(ano, mes + 1, 0);
    const totalDiasMes = ultimoDiaDoMes.getDate();

    const ultimoDiaMesAnterior = new Date(ano, mes, 0).getDate();

    for (let i = diaSemanaInicio - 1; i >= 0; i--) {
      const diaNum = ultimoDiaMesAnterior - i;
      const dataObj = new Date(ano, mes - 1, diaNum);
      this.diasCalendario.push({ numero: diaNum, mesAtual: false, dataObj });
    }

    for (let dia = 1; dia <= totalDiasMes; dia++) {
      const dataObj = new Date(ano, mes, dia);
      this.diasCalendario.push({ numero: dia, mesAtual: true, dataObj });
    }

    const totalCelulasDesejadas = 42;
    let diaProximoMes = 1;

    while (this.diasCalendario.length < totalCelulasDesejadas) {
      const dataObj = new Date(ano, mes + 1, diaProximoMes);
      this.diasCalendario.push({ numero: diaProximoMes, mesAtual: false, dataObj });
      diaProximoMes++;
    }
  }

  isDiaSelecionado(data: Date): boolean {
    return data.getDate() === this.dataAtual.getDate() &&
      data.getMonth() === this.dataAtual.getMonth() &&
      data.getFullYear() === this.dataAtual.getFullYear();
  }

  formatarData(data: Date): string {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
  }

  chaveAgendamento(horario: string, nomeConsultor: string): string {
    return `${this.formatarData(this.dataAtual)}_${horario}_${nomeConsultor}`;
  }

  temAgendamento(horario: string, nomeConsultor: string): boolean {
    return !!this.agendamentos[this.chaveAgendamento(horario, nomeConsultor)];
  }

  getAgendamento(horario: string, nomeConsultor: string) {
    return this.agendamentos[this.chaveAgendamento(horario, nomeConsultor)];
  }

  buscarDadosVeiculo() {
    if (!this.formPlaca || this.primeiraPassagem) return;
    const placaLimpa = this.formPlaca.trim().toUpperCase();
    if (placaLimpa.length >= 7) {
      this.formProprietario = 'João da Silva';
      this.formModelo = 'Fiat Pulse Audace';
      this.formChassi = '9BG123456789ABCDE';
      this.formCor = 'Prata';
    }
  }

  abrirModal(horario: string, consultor: { nome: string }) {
    this.horarioSelecionado = horario;
    this.consultorSelecionado = consultor;
    const existente = this.getAgendamento(horario, consultor.nome);
    
    if (existente) {
      this.formPlaca = existente.texto || '';
      this.formProprietario = existente.proprietario || '';
      this.formModelo = existente.modelo || '';
      this.formChassi = existente.chassi || '';
      this.formCor = existente.cor || '';
      this.formDescricao = existente.descricao || '';
      this.formKm = existente.km || '';
      this.formHorasMotor = existente.horasMotor || '';
      this.primeiraPassagem = existente.primeiraPassagem || false;
    } else {
      this.formPlaca = '';
      this.formProprietario = '';
      this.formModelo = '';
      this.formChassi = '';
      this.formCor = '';
      this.formDescricao = '';
      this.formKm = '';
      this.formHorasMotor = '';
      this.primeiraPassagem = false;
    }
    
    this.mostrarModal = true;
  }

  fecharModal() {
    this.mostrarModal = false;
    this.formPlaca = '';
    this.formProprietario = '';
    this.formModelo = '';
    this.formChassi = '';
    this.formCor = '';
    this.formDescricao = '';
    this.formKm = '';
    this.formHorasMotor = '';
    this.primeiraPassagem = false;
    this.consultorSelecionado = null;
  }

  confirmarAgendamento() {
    if (!this.formPlaca.trim() || !this.consultorSelecionado) return;
    
    const chave = this.chaveAgendamento(this.horarioSelecionado, this.consultorSelecionado.nome);
    this.agendamentos[chave] = { 
      texto: this.formPlaca, 
      proprietario: this.formProprietario,
      modelo: this.formModelo,
      chassi: this.formChassi,
      cor: this.formCor,
      descricao: this.formDescricao,
      primeiraPassagem: this.primeiraPassagem,
      km: this.formKm,
      horasMotor: this.formHorasMotor
    };
    
    this.fecharModal();
  }

  removerAgendamento() {
    if (!this.consultorSelecionado) return;
    const chave = this.chaveAgendamento(this.horarioSelecionado, this.consultorSelecionado.nome);
    delete this.agendamentos[chave];
    this.fecharModal();
  }

  editarInformacoes() {
    console.log('Editar informações clicado');
  }

  abrirOS() {
    console.log('Abrir OS clicado');
  }

  preOS() {
    console.log('Pré-OS clicado');
  }
}