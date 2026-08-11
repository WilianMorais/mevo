import { Routes } from '@angular/router';
import { Agendamento } from './agendamento/agendamento';
import { CadastroVeiculo } from './cadastro-veiculo/cadastro-veiculo';
import { AtendimentoDireto } from './atendimento-direto/atendimento-direto';
import { HistoricoServico } from './historico-servico/historico-servico';
import { OrcamentosNovos } from './orcamentos-novos/orcamentos-novos';
import { CadastroTempo } from './cadastro-tempo/cadastro-tempo';
import { CadastroModelo } from './cadastro-modelo/cadastro-modelo';
import { ServicosProntos } from './servicos-prontos/servicos-prontos';
import { TesteVeiculo } from './teste-veiculo/teste-veiculo';

export const routes: Routes = [
  { path: '', redirectTo: 'agendamento', pathMatch: 'full' },
  { path: 'agendamento', component: Agendamento },
  { path: 'atendimento-direto', component: AtendimentoDireto },
  { path: 'historico-servico', component: HistoricoServico },
  { path: 'orcamentos-novos', component: OrcamentosNovos },
  { path: 'cadastro-veiculo', component: CadastroVeiculo },
  { path: 'cadastro-tempo', component: CadastroTempo },
  { path: 'cadastro-modelo', component: CadastroModelo },
  { path: 'servicos-prontos', component: ServicosProntos },
  { path: 'teste-veiculo', component: TesteVeiculo }
];