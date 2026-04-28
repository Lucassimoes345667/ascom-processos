import React, { useState, useEffect, useMemo } from 'react';
import {
  Share2, Palette, Plus, ArrowLeft, Calendar,
  AlertTriangle, BarChart3, CheckSquare, Trash2, Clock, FolderOpen,
  Target, TrendingUp, Users, DollarSign, Activity, Loader2,
  ChevronDown, ChevronRight, X, CheckCircle2, AlertCircle, Link2,
  Check, ArrowRight, Megaphone, Camera, Sparkles, FileDown, QrCode
} from 'lucide-react';
import { supabase } from './supabase';

// ============= LOGO FAEMG SENAR (imagem original embutida) =============
const LOGO_FAEMG_SENAR = "data:image/jpeg;base64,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";

// ============= PALETA DE CORES (todas como variáveis JS, não classes Tailwind) =============
const C = {
  verdeMaisEscuro: '#0F4A2E',
  verdeEscuro: '#1B5E20',
  verde: '#2E7D32',
  verdeMedio: '#43A047',
  verdeClaro: '#7CB342',
  verdePastelEscuro: '#A5D6A7',
  verdePastel: '#C8E6C9',
  verdePastelClaro: '#DCEDC8',
  verdeFundo: '#E8F5E9',
  verdeBgClaro: '#F1F8F4',
  branco: '#FFFFFF',
  vermelho: '#DC2626',
  vermelhoEscuro: '#B91C1C',
  amarelo: '#CA8A04',
  laranja: '#EA580C',
  verdeSucesso: '#16A34A',
};

// ============= CONSTANTES =============
const STORAGE_KEY = 'ascom-v2';

const SETORES = [
  {
    id: 'imprensa',
    nome: 'Núcleo de Imprensa',
    icon: Megaphone,
    descricao: 'Assessoria, releases e relacionamento com a mídia',
    gradiente: `linear-gradient(135deg, ${C.verdeMaisEscuro}, #2E8B57)`,
    simbolo: '📰'
  },
  {
    id: 'redesocial',
    nome: 'Rede Social',
    icon: Share2,
    descricao: 'Conteúdo, engajamento e gestão de plataformas digitais',
    gradiente: `linear-gradient(135deg, ${C.verdeEscuro}, ${C.verdeMedio})`,
    simbolo: '📱'
  },
  {
    id: 'audiovisual',
    nome: 'Áudio Visual',
    icon: Camera,
    descricao: 'Produção de vídeos, podcasts e materiais audiovisuais',
    gradiente: `linear-gradient(135deg, ${C.verde}, ${C.verdeClaro})`,
    simbolo: '🎥'
  },
  {
    id: 'design',
    nome: 'Criação e Design',
    icon: Palette,
    descricao: 'Identidade visual, peças gráficas e direção de arte',
    gradiente: 'linear-gradient(135deg, #33691E, #9CCC65)',
    simbolo: '🎨'
  },
];

const PALETAS_PROJETOS = [
  { nome: 'Mata', primary: '#0F4A2E', secondary: '#2E8B57', accent: '#7CB342' },
  { nome: 'Bosque', primary: '#1B5E20', secondary: '#43A047', accent: '#AED581' },
  { nome: 'Pasto', primary: '#2E7D32', secondary: '#66BB6A', accent: '#C5E1A5' },
  { nome: 'Floresta', primary: '#33691E', secondary: '#7CB342', accent: '#DCE775' },
  { nome: 'Pinheiro', primary: '#1B4D3E', secondary: '#4CAF50', accent: '#A5D6A7' },
  { nome: 'Trevo', primary: '#2D5016', secondary: '#558B2F', accent: '#9CCC65' },
  { nome: 'Eucalipto', primary: '#0D5C3F', secondary: '#26A69A', accent: '#80CBC4' },
  { nome: 'Limão', primary: '#33691E', secondary: '#8BC34A', accent: '#C5E1A5' },
];

const TIPOS_METRICA = [
  {
    id: 'financeira', nome: 'Financeira', icon: DollarSign, cor: '#0F4A2E',
    opcoes: [
      { id: 'lucro', nome: 'Lucro', formato: 'moeda' },
      { id: 'roi', nome: 'ROI (Retorno sobre Investimento)', formato: 'percentual' },
      { id: 'cac', nome: 'Custo por Aquisição', formato: 'moeda' },
      { id: 'margem', nome: 'Margem de Contribuição', formato: 'percentual' },
      { id: 'faturamento', nome: 'Faturamento', formato: 'moeda' },
    ]
  },
  {
    id: 'operacional', nome: 'Operacional', icon: Activity, cor: '#1B5E20',
    opcoes: [
      { id: 'eficiencia', nome: 'Eficiência operacional', formato: 'percentual' },
      { id: 'tempo', nome: 'Tempo de execução', formato: 'horas' },
      { id: 'produtividade', nome: 'Produtividade', formato: 'percentual' },
      { id: 'erro', nome: 'Taxa de erro', formato: 'percentual' },
      { id: 'capacidade', nome: 'Capacidade utilizada', formato: 'percentual' },
    ]
  },
  {
    id: 'cliente', nome: 'Clientes', icon: Users, cor: '#2E7D32',
    opcoes: [
      { id: 'nps', nome: 'NPS (Satisfação)', formato: 'pontos' },
      { id: 'retencao', nome: 'Taxa de retenção', formato: 'percentual' },
      { id: 'churn', nome: 'Churn rate', formato: 'percentual' },
      { id: 'resposta', nome: 'Tempo de resposta', formato: 'horas' },
      { id: 'csat', nome: 'CSAT', formato: 'percentual' },
    ]
  },
  {
    id: 'vendas', nome: 'Vendas', icon: TrendingUp, cor: '#33691E',
    opcoes: [
      { id: 'conversao', nome: 'Taxa de conversão', formato: 'percentual' },
      { id: 'aquisicao', nome: 'Aquisição de novos clientes', formato: 'numero' },
      { id: 'ticket', nome: 'Ticket médio', formato: 'moeda' },
      { id: 'pipeline', nome: 'Pipeline de vendas', formato: 'numero' },
      { id: 'leadtime', nome: 'Lead time de venda', formato: 'dias' },
    ]
  },
  {
    id: 'engajamento', nome: 'Engajamento', icon: Target, cor: '#558B2F',
    opcoes: [
      { id: 'alcance', nome: 'Alcance', formato: 'numero' },
      { id: 'impressoes', nome: 'Impressões', formato: 'numero' },
      { id: 'engaj', nome: 'Taxa de engajamento', formato: 'percentual' },
      { id: 'inscricoes', nome: 'Inscrições', formato: 'numero' },
      { id: 'compart', nome: 'Compartilhamentos', formato: 'numero' },
    ]
  },
];

const NIVEIS_IMPACTO_LABELS = ['Baixo', 'Moderado', 'Médio', 'Alto', 'Crítico'];
const NIVEIS_RISCO_LABELS = { baixo: 'Baixo', medio: 'Médio', alto: 'Alto' };

const estruturaInicial = () => ({
  setores: SETORES.reduce((acc, s) => ({ ...acc, [s.id]: { projetos: [] } }), {})
});

const projetoVazio = (id, indicePaleta) => ({
  id,
  titulo: '',
  resumo: '',
  paletaIdx: indicePaleta,
  criadoEm: new Date().toISOString(),
  widgets: {
    resultadoEsperado: { descricao: '', impacto: 0, dataMeta: '' },
    riscoNaoAtingir: { descricao: '', probabilidade: 0, nivel: '' },
    indicador: { tipoMetrica: '', metricaEscolhida: '', detalhes: '', valorAtual: '', meta: '' },
    procedimento: { temProcedimento: null, etapasConcluidas: [], adicionais: [] }
  },
  etapas: []
});

const carregarDados = async () => {
  try {
    const { data, error } = await supabase
      .from('ascom_dados')
      .select('valor')
      .eq('chave', STORAGE_KEY)
      .maybeSingle();

    if (error) {
      console.error('Erro ao carregar do Supabase:', error);
      return estruturaInicial();
    }

    return data?.valor ? data.valor : estruturaInicial();
  } catch (e) {
    console.error('Falha ao carregar:', e);
    return estruturaInicial();
  }
};

const salvarDados = async (dados) => {
  try {
    const { error } = await supabase
      .from('ascom_dados')
      .upsert({
        chave: STORAGE_KEY,
        valor: dados,
        atualizado_em: new Date().toISOString()
      }, { onConflict: 'chave' });

    if (error) {
      console.error('Erro ao salvar no Supabase:', error);
      return false;
    }
    return true;
  } catch (e) {
    console.error('Falha ao salvar:', e);
    return false;
  }
};

const formatarValor = (valor, formato) => {
  if (valor === null || valor === undefined || valor === '') return '—';
  const n = Number(valor);
  if (isNaN(n)) return '—';
  switch (formato) {
    case 'moeda': return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
    case 'percentual': return `${n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`;
    case 'horas': return `${n}h`;
    case 'dias': return `${n} ${n === 1 ? 'dia' : 'dias'}`;
    case 'pontos': return `${n} pts`;
    default: return n.toLocaleString('pt-BR');
  }
};

const calcularProgresso = (projeto) => {
  if (!projeto.etapas || projeto.etapas.length === 0) return 0;
  const concluidas = projeto.widgets.procedimento.etapasConcluidas?.length || 0;
  return Math.round((concluidas / projeto.etapas.length) * 100);
};

const verificarAtraso = (projeto) => {
  if (!projeto.widgets.resultadoEsperado.dataMeta) return false;
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const meta = new Date(projeto.widgets.resultadoEsperado.dataMeta);
  return meta < hoje && calcularProgresso(projeto) < 100;
};

// ============= GERADOR DE RELATÓRIO HTML AUTOCONTIDO (BAIXÁVEL) =============
const gerarRelatorioHTML = (setor, projetos) => {
  const hoje = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  const total = projetos.length;
  const concluidos = projetos.filter(p => calcularProgresso(p) === 100).length;
  const atrasados = projetos.filter(p => verificarAtraso(p)).length;
  const emAndamento = total - concluidos - atrasados;

  const formatarData = (iso) => iso ? new Date(iso).toLocaleDateString('pt-BR') : '—';

  const projetosHTML = projetos.map((p, idx) => {
    const paleta = PALETAS_PROJETOS[p.paletaIdx % PALETAS_PROJETOS.length];
    const progresso = calcularProgresso(p);
    const atrasado = verificarAtraso(p);
    const status = progresso === 100 ? 'CONCLUÍDO' : atrasado ? 'ATRASADO' : 'EM ANDAMENTO';
    const corStatus = progresso === 100 ? '#16A34A' : atrasado ? '#DC2626' : '#2E7D32';

    const r = p.widgets.resultadoEsperado;
    const ri = p.widgets.riscoNaoAtingir;
    const ind = p.widgets.indicador;
    const proc = p.widgets.procedimento;

    const tipoM = TIPOS_METRICA.find(t => t.id === ind.tipoMetrica);
    const metricaEsc = tipoM?.opcoes.find(o => o.id === ind.metricaEscolhida);
    const valorN = Number(ind.valorAtual) || 0;
    const metaN = Number(ind.meta) || 0;
    const pctMeta = metaN > 0 ? Math.min(100, Math.round((valorN / metaN) * 100)) : 0;

    const etapasHTML = p.etapas.length > 0 ? p.etapas.map((e, i) => {
      const concluida = proc.etapasConcluidas.includes(e.id);
      return `
        <div class="etapa ${concluida ? 'etapa-concluida' : ''}">
          <div class="etapa-num">${i + 1}</div>
          <div class="etapa-conteudo">
            <div class="etapa-titulo">${e.titulo || '<em>Sem título</em>'} ${concluida ? '<span class="check">✓ Concluída</span>' : ''}</div>
            ${e.descricao ? `<div class="etapa-desc">${e.descricao}</div>` : ''}
          </div>
        </div>`;
    }).join('') : '<p class="vazio">Nenhuma etapa cadastrada.</p>';

    return `
      <section class="projeto" ${idx > 0 ? 'style="page-break-before: always;"' : ''}>
        <div class="proj-capa" style="background: linear-gradient(135deg, ${paleta.primary}, ${paleta.secondary}, ${paleta.accent});">
          <div class="proj-numero">PROJETO ${idx + 1} DE ${projetos.length}</div>
          <h2 class="proj-titulo">${p.titulo || 'Projeto sem título'}</h2>
          <div class="proj-status" style="color: ${corStatus};">
            <span class="proj-status-bola" style="background:${corStatus};"></span>
            ${status} · ${progresso}% concluído
          </div>
        </div>
        <div class="proj-corpo">
          ${p.resumo ? `<div class="proj-resumo"><strong>Resumo:</strong> ${p.resumo}</div>` : ''}
          <div class="proj-info">
            <div><strong>Tema visual:</strong> ${paleta.nome}</div>
            <div><strong>Criado em:</strong> ${formatarData(p.criadoEm)}</div>
          </div>
          <div class="widget">
            <h3 class="widget-titulo" style="background:#0F4A2E;">🎯 Resultado Esperado</h3>
            <div class="widget-corpo">
              <p><strong>Descrição:</strong> ${r.descricao || '<em class="vazio">Não informado</em>'}</p>
              <p><strong>Nível de impacto:</strong> ${r.impacto > 0 ? NIVEIS_IMPACTO_LABELS[r.impacto - 1] : '<em class="vazio">Não definido</em>'}</p>
              <p><strong>Meta temporal:</strong> ${formatarData(r.dataMeta)}</p>
            </div>
          </div>
          <div class="widget">
            <h3 class="widget-titulo" style="background:#EA580C;">⚠️ Risco de Não Atingir o Resultado</h3>
            <div class="widget-corpo">
              <p><strong>Descrição:</strong> ${ri.descricao || '<em class="vazio">Não informado</em>'}</p>
              <p><strong>Probabilidade de não conclusão:</strong> ${ri.probabilidade}/10</p>
              <p><strong>Classificação do risco:</strong> ${ri.nivel ? NIVEIS_RISCO_LABELS[ri.nivel] : '<em class="vazio">Não classificado</em>'}</p>
            </div>
          </div>
          <div class="widget">
            <h3 class="widget-titulo" style="background:#2E7D32;">📊 Indicador de Acompanhamento (KPI)</h3>
            <div class="widget-corpo">
              ${tipoM ? `<p><strong>Categoria:</strong> ${tipoM.nome}</p>` : '<p><em class="vazio">Categoria não selecionada</em></p>'}
              ${metricaEsc ? `<p><strong>Métrica escolhida:</strong> ${metricaEsc.nome}</p>` : ''}
              ${metaN > 0 ? `
                <p><strong>Valor atual:</strong> ${formatarValor(valorN, metricaEsc?.formato)}</p>
                <p><strong>Meta:</strong> ${formatarValor(metaN, metricaEsc?.formato)}</p>
                <p><strong>Atingimento:</strong> ${pctMeta}% da meta</p>
                <div class="barra-pct"><div class="barra-pct-fill" style="width:${pctMeta}%; background:${pctMeta >= 100 ? '#16A34A' : pctMeta >= 70 ? '#CA8A04' : '#DC2626'};"></div></div>
              ` : ''}
              ${ind.detalhes ? `<p><strong>Detalhes:</strong> ${ind.detalhes}</p>` : ''}
            </div>
          </div>
          <div class="widget">
            <h3 class="widget-titulo" style="background:#33691E;">✅ Procedimento Elaborado</h3>
            <div class="widget-corpo">
              <p><strong>Possui procedimento documentado:</strong> ${proc.temProcedimento === true ? 'Sim' : proc.temProcedimento === false ? 'Não' : '<em class="vazio">Não informado</em>'}</p>
              ${proc.temProcedimento === true && p.etapas.length > 0 ? `<p><strong>Etapas concluídas:</strong> ${proc.etapasConcluidas.length} de ${p.etapas.length}</p>` : ''}
              ${proc.adicionais.length > 0 ? `<p><strong>Procedimentos adicionais:</strong></p><ul>${proc.adicionais.map(a => `<li>${a.texto}</li>`).join('')}</ul>` : ''}
            </div>
          </div>
          <div class="widget">
            <h3 class="widget-titulo" style="background:#1B5E20;">📅 Linha do Tempo · Etapas</h3>
            <div class="widget-corpo">${etapasHTML}</div>
          </div>
        </div>
      </section>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Relatório ${setor.nome} - ASCOM FAEMG SENAR</title>
<style>
  @page { size: A4; margin: 18mm 15mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif; color: #1B5E20; line-height: 1.45; font-size: 11pt; background: #F1F8F4; padding: 20px; }
  .container { max-width: 900px; margin: 0 auto; background: white; box-shadow: 0 2px 12px rgba(0,0,0,0.1); padding: 40px; border-radius: 8px; }
  .capa { text-align: center; padding: 30px 0 50px; border-bottom: 3px solid #1B5E20; margin-bottom: 30px; }
  .capa-logo { width: 200px; margin: 0 auto 25px; display: block; }
  .capa h1 { font-size: 28pt; color: #1B5E20; margin-bottom: 8px; font-weight: 900; }
  .capa-subtitulo { font-size: 13pt; color: #2E7D32; margin-bottom: 25px; font-weight: 600; }
  .capa-setor { display: inline-block; padding: 18px 36px; background: linear-gradient(135deg, #1B5E20, #2E7D32); color: white; border-radius: 12px; box-shadow: 0 4px 12px rgba(27,94,32,0.25); }
  .capa-setor-simbolo { font-size: 28pt; margin-bottom: 6px; }
  .capa-setor-nome { font-size: 14pt; font-weight: 800; letter-spacing: 1pt; }
  .capa-data { margin-top: 20px; font-size: 9pt; color: #1B5E20; opacity: 0.7; }
  h2 { font-size: 18pt; color: #1B5E20; margin-bottom: 15px; font-weight: 900; }
  .descricao-setor { background: #F1F8F4; border-left: 4px solid #2E7D32; padding: 12px 18px; border-radius: 4px; margin-bottom: 25px; font-size: 11pt; }
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 25px; }
  .stat-card { padding: 14px; border-radius: 8px; text-align: center; border: 2px solid; }
  .stat-card .num { font-size: 24pt; font-weight: 900; line-height: 1; }
  .stat-card .label { font-size: 8pt; text-transform: uppercase; letter-spacing: 1pt; margin-top: 6px; font-weight: 700; }
  .stat-total { background: #E8F5E9; border-color: #1B5E20; }
  .stat-total .num { color: #1B5E20; }
  .stat-concluidos { background: #DCEDC8; border-color: #2E7D32; }
  .stat-concluidos .num { color: #16A34A; }
  .stat-andamento { background: #FFF9C4; border-color: #F9A825; }
  .stat-andamento .num { color: #F57C00; }
  .stat-atrasados { background: #FFCDD2; border-color: #C62828; }
  .stat-atrasados .num { color: #C62828; }
  .indice { background: white; border: 2px solid #1B5E20; border-radius: 8px; padding: 18px; margin-bottom: 30px; }
  .indice h3 { color: #1B5E20; font-size: 12pt; margin-bottom: 10px; font-weight: 800; }
  .indice ol { padding-left: 20px; }
  .indice li { padding: 5px 0; border-bottom: 1px dashed #1B5E20; font-size: 10pt; }
  .indice li:last-child { border-bottom: none; }
  .projeto { padding: 0; margin-top: 30px; }
  .proj-capa { color: white; padding: 22px; border-radius: 10px; margin-bottom: 20px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); }
  .proj-numero { font-size: 8pt; text-transform: uppercase; letter-spacing: 2pt; opacity: 0.9; margin-bottom: 5px; }
  .proj-titulo { font-size: 18pt; font-weight: 900; margin-bottom: 8px; }
  .proj-status { display: inline-block; background: white; padding: 5px 12px; border-radius: 20px; font-size: 9pt; font-weight: 800; letter-spacing: 1pt; }
  .proj-status-bola { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 6px; vertical-align: middle; }
  .proj-resumo { background: #F1F8F4; border-left: 3px solid #2E7D32; padding: 10px 16px; margin-bottom: 15px; border-radius: 3px; font-size: 10pt; }
  .proj-info { display: flex; gap: 20px; margin-bottom: 18px; font-size: 9pt; color: #1B5E20; padding-bottom: 10px; border-bottom: 1px solid #1B5E20; }
  .widget { margin-bottom: 14px; border-radius: 6px; overflow: hidden; border: 1px solid #1B5E20; page-break-inside: avoid; }
  .widget-titulo { color: white; padding: 8px 14px; font-size: 11pt; font-weight: 700; }
  .widget-corpo { padding: 12px 16px; background: #F8FBF9; }
  .widget-corpo p { margin-bottom: 6px; font-size: 10pt; }
  .widget-corpo strong { color: #0F4A2E; }
  .widget-corpo ul { padding-left: 20px; margin-top: 4px; }
  .widget-corpo ul li { margin-bottom: 4px; font-size: 10pt; }
  .vazio { color: #999; font-style: italic; }
  .barra-pct { height: 10px; background: #E8F5E9; border-radius: 5px; overflow: hidden; margin-top: 5px; }
  .barra-pct-fill { height: 100%; }
  .etapa { display: flex; gap: 12px; padding: 8px 0; border-bottom: 1px solid #E8F5E9; }
  .etapa:last-child { border-bottom: none; }
  .etapa-concluida { background: #F1F8F4; padding-left: 8px; padding-right: 8px; border-radius: 4px; }
  .etapa-num { width: 24px; height: 24px; border-radius: 50%; background: #1B5E20; color: white; text-align: center; line-height: 24px; font-weight: 800; font-size: 10pt; flex-shrink: 0; }
  .etapa-conteudo { flex: 1; }
  .etapa-titulo { font-weight: 700; font-size: 10pt; color: #1B5E20; }
  .etapa-desc { font-size: 9pt; color: #555; margin-top: 3px; }
  .check { color: #16A34A; font-weight: 700; margin-left: 8px; font-size: 9pt; }
  .acoes { position: fixed; top: 20px; right: 20px; display: flex; gap: 10px; z-index: 1000; }
  .btn { background: #1B5E20; color: white; border: none; padding: 12px 22px; font-size: 12pt; font-weight: 700; border-radius: 8px; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.2); transition: all 0.2s; }
  .btn:hover { background: #2E7D32; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(0,0,0,0.25); }
  @media print { .acoes { display: none; } body { background: white; padding: 0; } .container { box-shadow: none; padding: 0; } }
</style>
</head>
<body>
  <div class="acoes">
    <button class="btn" onclick="window.print()">🖨️ Imprimir / Salvar PDF</button>
  </div>
  <div class="container">
    <div class="capa">
      <img class="capa-logo" src="${LOGO_FAEMG_SENAR}" alt="FAEMG SENAR">
      <h1>Relatório de Processos</h1>
      <div class="capa-subtitulo">ASCOM · Assessoria de Comunicação</div>
      <div class="capa-setor">
        <div class="capa-setor-simbolo">${setor.simbolo}</div>
        <div class="capa-setor-nome">${setor.nome.toUpperCase()}</div>
      </div>
      <div class="capa-data">Documento gerado em ${hoje}<br>Sistema FAEMG SENAR · 74 anos representando o produtor rural mineiro</div>
    </div>
    <h2>Resumo executivo</h2>
    <div class="descricao-setor"><strong>Setor ${setor.simbolo}:</strong> ${setor.descricao}</div>
    <div class="stats-grid">
      <div class="stat-card stat-total"><div class="num">${total}</div><div class="label">Total de projetos</div></div>
      <div class="stat-card stat-concluidos"><div class="num">${concluidos}</div><div class="label">Concluídos</div></div>
      <div class="stat-card stat-andamento"><div class="num">${emAndamento}</div><div class="label">Em andamento</div></div>
      <div class="stat-card stat-atrasados"><div class="num">${atrasados}</div><div class="label">Atrasados</div></div>
    </div>
    ${projetos.length > 0 ? `
      <div class="indice">
        <h3>Índice de projetos</h3>
        <ol>${projetos.map(p => `<li><strong>${p.titulo || 'Projeto sem título'}</strong> — ${calcularProgresso(p)}% concluído</li>`).join('')}</ol>
      </div>
    ` : '<p class="vazio" style="text-align:center; padding: 60px 0;">Nenhum projeto cadastrado neste setor.</p>'}
    ${projetosHTML}
  </div>
</body>
</html>`;
};

// FUNÇÃO QUE BAIXA O ARQUIVO HTML (DOWNLOAD DIRETO PARA O DISCO)
const baixarRelatorio = (setor, projetos) => {
  const html = gerarRelatorioHTML(setor, projetos);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dataStr = new Date().toISOString().split('T')[0];
  const nomeArquivo = `Relatorio_${setor.id}_${dataStr}.html`;

  const a = document.createElement('a');
  a.href = url;
  a.download = nomeArquivo;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 100);
};

// ============= GERADOR DE QR CODE (SVG sem biblioteca externa) =============
// Usa serviço público de geração de QR via URL (renderizado em img)
const QRCodeView = ({ url, tamanho = 200 }) => {
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${tamanho}x${tamanho}&data=${encodeURIComponent(url)}&color=1B5E20&bgcolor=FFFFFF&margin=10`;
  return (
    <img
      src={qrUrl}
      alt="QR Code para acessar o app"
      style={{ width: tamanho, height: tamanho, borderRadius: 8, border: `3px solid ${C.verdeEscuro}` }}
    />
  );
};

// ============= LOGO COMPONENTE =============
const LogoFAEMG = ({ onClick }) => (
  <button
    onClick={onClick}
    title="Voltar à página inicial"
    style={{
      cursor: 'pointer',
      background: 'transparent',
      border: 'none',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      transition: 'transform 0.2s'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
  >
    <img src={LOGO_FAEMG_SENAR} alt="FAEMG SENAR" style={{ height: 48, width: 'auto', display: 'block' }} />
  </button>
);

// ============= BOTÃO PRIMÁRIO REUTILIZÁVEL (com inline styles - SEMPRE visível) =============
const BotaoVerde = ({ onClick, children, icon: Icon, size = 'md', full = false, variant = 'primary', title }) => {
  const [hover, setHover] = useState(false);

  const sizeStyles = {
    sm: { padding: '8px 14px', fontSize: 13, gap: 6 },
    md: { padding: '12px 22px', fontSize: 15, gap: 8 },
    lg: { padding: '14px 26px', fontSize: 16, gap: 8 },
  };

  const variantColors = {
    primary: { base: C.verdeEscuro, hover: C.verde },
    secondary: { base: C.verdeMaisEscuro, hover: C.verdeEscuro },
    outline: { base: C.branco, hover: C.verdePastel },
  };

  const colors = variantColors[variant];
  const isOutline = variant === 'outline';
  const bgColor = hover ? colors.hover : colors.base;
  const textColor = isOutline ? C.verdeEscuro : C.branco;

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      title={title}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...sizeStyles[size],
        backgroundColor: bgColor,
        color: textColor,
        border: `2px solid ${isOutline ? C.verdeEscuro : bgColor}`,
        borderRadius: 12,
        fontWeight: 800,
        cursor: 'pointer',
        boxShadow: hover ? `0 6px 16px rgba(27, 94, 32, 0.35)` : `0 3px 8px rgba(27, 94, 32, 0.25)`,
        transition: 'all 0.2s ease',
        transform: hover ? 'translateY(-2px)' : 'translateY(0)',
        width: full ? '100%' : 'auto',
        whiteSpace: 'nowrap',
      }}
    >
      {Icon && <Icon size={18} strokeWidth={2.5} />}
      <span>{children}</span>
    </button>
  );
};

// ============= MODAL DE COMPARTILHAMENTO (QR Code + link) =============
const ModalCompartilhar = ({ aberto, onFechar }) => {
  const [copiado, setCopiado] = useState(false);
  const url = typeof window !== 'undefined' ? window.location.href : '';

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {}
  };

  if (!aberto) return null;

  return (
    <div
      onClick={onFechar}
      style={{
        position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 74, 46, 0.7)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'white', borderRadius: 20, padding: 32, maxWidth: 420, width: '100%',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)', border: `3px solid ${C.verdeEscuro}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h3 style={{ fontSize: 22, fontWeight: 900, color: C.verdeMaisEscuro, margin: 0 }}>
            Compartilhar app
          </h3>
          <button
            onClick={onFechar}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: C.verdeEscuro, padding: 4 }}
          >
            <X size={24} />
          </button>
        </div>

        <p style={{ color: C.verdeEscuro, fontSize: 14, marginBottom: 18, fontWeight: 600 }}>
          Aponte a câmera do celular para o QR Code ou copie o link abaixo:
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <QRCodeView url={url} tamanho={220} />
        </div>

        <div style={{
          backgroundColor: C.verdeBgClaro, border: `2px solid ${C.verdeEscuro}`, borderRadius: 10,
          padding: 12, marginBottom: 14, fontSize: 11, color: C.verdeMaisEscuro,
          wordBreak: 'break-all', fontFamily: 'monospace',
        }}>
          {url}
        </div>

        <BotaoVerde onClick={copiar} icon={copiado ? Check : Link2} full size="lg">
          {copiado ? 'Link copiado!' : 'Copiar link'}
        </BotaoVerde>

        <p style={{ marginTop: 14, fontSize: 11, color: C.verdeEscuro, textAlign: 'center', opacity: 0.7 }}>
          💡 Dica: para encurtar o link, use bit.ly ou encurtador.com.br
        </p>
      </div>
    </div>
  );
};

// ============= HEADER =============
const Header = ({ onLogoClick, breadcrumb, acoes }) => {
  const [modalAberto, setModalAberto] = useState(false);

  return (
    <>
      <header style={{
        position: 'sticky', top: 0, zIndex: 40,
        backgroundColor: 'rgba(241, 248, 244, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: `2px solid ${C.verdeEscuro}40`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}>
        <div style={{
          height: 6,
          background: `linear-gradient(to right, ${C.verdeMaisEscuro}, ${C.verdeEscuro}, ${C.verde}, ${C.verdeMedio}, ${C.verdeClaro})`,
        }} />
        <div style={{
          maxWidth: 1280, margin: '0 auto', padding: '12px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 0 }}>
            <LogoFAEMG onClick={onLogoClick} />
            {breadcrumb && (
              <div className="hidden md:flex" style={{
                alignItems: 'center', gap: 8, fontSize: 13, color: C.verdeEscuro,
                marginLeft: 12, paddingLeft: 16, borderLeft: `2px solid ${C.verdeEscuro}40`,
                minWidth: 0,
              }}>
                {breadcrumb}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            {acoes}
            <BotaoVerde onClick={() => setModalAberto(true)} icon={QrCode} size="md" title="Compartilhar app">
              Compartilhar
            </BotaoVerde>
          </div>
        </div>
      </header>
      <ModalCompartilhar aberto={modalAberto} onFechar={() => setModalAberto(false)} />
    </>
  );
};

// ============= PÁGINA INICIAL =============
const PaginaInicial = ({ dados, onSelecionarSetor }) => {
  const estatisticas = (id) => {
    const projetos = dados.setores[id]?.projetos || [];
    return {
      total: projetos.length,
      concluidos: projetos.filter(p => calcularProgresso(p) === 100).length,
      atrasados: projetos.filter(p => verificarAtraso(p)).length,
    };
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${C.verdePastel}, ${C.verdeFundo}, ${C.verdePastelClaro})`,
    }}>
      <Header onLogoClick={() => {}} />

      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 24px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, justifyContent: 'center' }}>
          <div style={{ height: 1, flex: 1, maxWidth: 120, background: `linear-gradient(to right, transparent, ${C.verdeEscuro})` }} />
          <Sparkles size={16} color={C.verdeEscuro} />
          <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.3em', color: C.verdeMaisEscuro, textTransform: 'uppercase' }}>
            Sistema FAEMG SENAR
          </span>
          <Sparkles size={16} color={C.verdeEscuro} />
          <div style={{ height: 1, flex: 1, maxWidth: 120, background: `linear-gradient(to left, transparent, ${C.verdeEscuro})` }} />
        </div>
        <h1 style={{
          textAlign: 'center', fontWeight: 900, color: C.verdeMaisEscuro,
          fontSize: 'clamp(36px, 6vw, 64px)', letterSpacing: '-0.02em', lineHeight: 0.95, marginBottom: 12,
        }}>
          Principais processos
          <span style={{
            display: 'block', marginTop: 8,
            background: `linear-gradient(to right, ${C.verdeMaisEscuro}, ${C.verdeEscuro}, ${C.verde})`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            ASCOM
          </span>
        </h1>
        <p style={{ textAlign: 'center', color: C.verdeEscuro, maxWidth: 640, margin: '0 auto', fontSize: 16, fontWeight: 600 }}>
          Mapeamento dos processos da Assessoria de Comunicação. Selecione um setor para visualizar e gerenciar seus projetos.
        </p>
      </section>

      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px 64px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {SETORES.map((setor) => {
            const Icon = setor.icon;
            const stats = estatisticas(setor.id);
            return (
              <CardSetor key={setor.id} setor={setor} stats={stats} Icon={Icon} onClick={() => onSelecionarSetor(setor.id)} />
            );
          })}
        </div>
      </section>

      <footer style={{
        borderTop: `2px solid ${C.verdeEscuro}40`, padding: '20px 0', textAlign: 'center',
        fontSize: 12, color: C.verdeEscuro, backgroundColor: C.verdePastel, fontWeight: 700,
      }}>
        Sistema FAEMG SENAR · ASCOM · 74 anos representando o produtor rural mineiro
      </footer>
    </div>
  );
};

const CardSetor = ({ setor, stats, Icon, onClick }) => {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative', backgroundColor: C.verdeBgClaro, borderRadius: 16, padding: 28,
        textAlign: 'left', overflow: 'hidden', cursor: 'pointer',
        border: `2px solid ${hover ? C.verdeEscuro : C.verdeEscuro + '40'}`,
        transition: 'all 0.3s ease',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hover ? '0 12px 30px rgba(27, 94, 32, 0.2)' : '0 2px 8px rgba(27, 94, 32, 0.08)',
      }}
    >
      <div style={{
        position: 'absolute', right: -48, top: -48, width: 192, height: 192,
        background: setor.gradiente, opacity: hover ? 0.25 : 0.15, borderRadius: '50%',
        filter: 'blur(40px)', transition: 'all 0.7s ease',
      }} />
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 12, background: setor.gradiente,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
          }}>
            <Icon size={28} color="white" strokeWidth={2} />
          </div>
          <div style={{ fontSize: 36 }}>{setor.simbolo}</div>
        </div>

        <h2 style={{ fontWeight: 900, fontSize: 24, color: C.verdeMaisEscuro, marginBottom: 6, letterSpacing: '-0.02em' }}>
          {setor.nome}
        </h2>
        <p style={{ color: C.verdeEscuro, fontSize: 13, lineHeight: 1.5, marginBottom: 20, fontWeight: 600 }}>
          {setor.descricao}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 20 }}>
          <StatBox numero={stats.total} label="Projetos" cor={C.verdeMaisEscuro} bg={C.verdePastel} />
          <StatBox numero={stats.concluidos} label="Concluídos" cor={C.verdeSucesso} bg="#DCFCE7" />
          <StatBox numero={stats.atrasados} label="Atrasados" cor={stats.atrasados > 0 ? '#991B1B' : C.verdeEscuro + '60'} bg={stats.atrasados > 0 ? '#FEE2E2' : C.verdePastel} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, borderTop: `2px solid ${C.verdeEscuro}25` }}>
          <span style={{ fontSize: 14, fontWeight: 900, color: C.verdeMaisEscuro }}>
            Acessar setor
          </span>
          <ArrowRight size={20} color={C.verdeMaisEscuro} style={{ transform: hover ? 'translateX(4px)' : 'none', transition: 'transform 0.2s' }} />
        </div>
      </div>
    </button>
  );
};

const StatBox = ({ numero, label, cor, bg }) => (
  <div style={{
    backgroundColor: bg, borderRadius: 8, padding: 10,
    border: `2px solid ${cor}40`, textAlign: 'left',
  }}>
    <div style={{ fontSize: 22, fontWeight: 900, color: cor, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
      {numero}
    </div>
    <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 800, marginTop: 4, color: cor }}>
      {label}
    </div>
  </div>
);

// ============= PÁGINA DO SETOR =============
const PaginaSetor = ({ setorId, dados, onVoltar, onAbrirProjeto, onCriarProjeto, onExcluirProjeto }) => {
  const setor = SETORES.find(s => s.id === setorId);
  const projetos = dados.setores[setorId]?.projetos || [];
  const Icon = setor.icon;
  const [confirmando, setConfirmando] = useState(null);

  const total = projetos.length;
  const concluidos = projetos.filter(p => calcularProgresso(p) === 100).length;
  const atrasados = projetos.filter(p => verificarAtraso(p)).length;

  const handleBaixar = () => {
    if (projetos.length === 0) {
      alert('Adicione pelo menos um projeto antes de baixar o relatório.');
      return;
    }
    baixarRelatorio(setor, projetos);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${C.verdePastel}, ${C.verdeFundo}, ${C.verdePastelClaro})`,
    }}>
      <Header
        onLogoClick={onVoltar}
        breadcrumb={
          <>
            <button onClick={onVoltar} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.verdeEscuro, fontWeight: 600 }}>Setores</button>
            <ChevronRight size={14} />
            <span style={{ color: C.verdeMaisEscuro, fontWeight: 900 }}>{setor.nome}</span>
          </>
        }
      />

      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 64px' }}>
        <button
          onClick={onVoltar}
          style={{
            display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24,
            color: C.verdeMaisEscuro, fontSize: 14, fontWeight: 800, background: 'none', border: 'none', cursor: 'pointer'
          }}
        >
          <ArrowLeft size={16} />
          Voltar aos setores
        </button>

        {/* Cabeçalho do setor */}
        <div style={{
          backgroundColor: C.verdeBgClaro, borderRadius: 16, border: `2px solid ${C.verdeEscuro}40`,
          padding: 24, marginBottom: 24, position: 'relative', overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
        }}>
          <div style={{
            position: 'absolute', right: -80, top: -80, width: 256, height: 256,
            background: setor.gradiente, opacity: 0.2, borderRadius: '50%', filter: 'blur(60px)',
          }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16, background: setor.gradiente,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
            }}>
              <Icon size={32} color="white" strokeWidth={2} />
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: '0.25em', color: C.verde, textTransform: 'uppercase', marginBottom: 2 }}>
                Setor {setor.simbolo}
              </div>
              <h1 style={{ fontWeight: 900, fontSize: 36, color: C.verdeMaisEscuro, letterSpacing: '-0.02em', lineHeight: 1, margin: 0 }}>
                {setor.nome}
              </h1>
              <p style={{ color: C.verdeEscuro, marginTop: 6, fontSize: 14, fontWeight: 600 }}>
                {setor.descricao}
              </p>
            </div>
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12,
            marginTop: 24, paddingTop: 20, borderTop: `2px solid ${C.verdeEscuro}30`,
          }}>
            <StatGrande numero={total} label="Total de projetos" cor={C.verdeMaisEscuro} bg={C.verdePastel} />
            <StatGrande numero={concluidos} label="Concluídos" cor={C.verdeSucesso} bg="#DCFCE7" />
            <StatGrande numero={atrasados} label="Atrasados" cor={atrasados > 0 ? '#991B1B' : C.verdeEscuro + '60'} bg={atrasados > 0 ? '#FEE2E2' : C.verdePastel} />
          </div>
        </div>

        {/* Botões de ação */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
          <BotaoVerde onClick={() => onCriarProjeto(setorId)} icon={Plus} size="lg">
            Adicionar novo projeto
          </BotaoVerde>
          <BotaoVerde onClick={handleBaixar} icon={FileDown} size="lg" variant="secondary" title="Baixar relatório completo">
            Baixar relatório
          </BotaoVerde>
        </div>

        {projetos.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '64px 24px', backgroundColor: C.verdeBgClaro,
            borderRadius: 16, border: `2px dashed ${C.verdeEscuro}50`,
          }}>
            <FolderOpen size={64} color={C.verde + '70'} strokeWidth={1.5} style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontWeight: 900, fontSize: 20, color: C.verdeMaisEscuro, marginBottom: 8 }}>
              Nenhum projeto ainda
            </h3>
            <p style={{ color: C.verdeEscuro, maxWidth: 400, margin: '0 auto', fontWeight: 600 }}>
              Clique em "Adicionar novo projeto" acima para começar o mapeamento.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {projetos.map((p) => (
              <CardProjeto
                key={p.id}
                projeto={p}
                onAbrir={() => onAbrirProjeto(p.id)}
                onExcluir={() => setConfirmando(p.id)}
                confirmando={confirmando === p.id}
                onConfirmar={() => { onExcluirProjeto(p.id); setConfirmando(null); }}
                onCancelar={() => setConfirmando(null)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const StatGrande = ({ numero, label, cor, bg }) => (
  <div style={{
    textAlign: 'center', backgroundColor: bg, borderRadius: 12,
    padding: 12, border: `2px solid ${cor}50`,
  }}>
    <div style={{ fontSize: 32, fontWeight: 900, color: cor, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
      {numero}
    </div>
    <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', color: cor, fontWeight: 800, marginTop: 4 }}>
      {label}
    </div>
  </div>
);

const CardProjeto = ({ projeto, onAbrir, onExcluir, confirmando, onConfirmar, onCancelar }) => {
  const [hover, setHover] = useState(false);
  const paleta = PALETAS_PROJETOS[projeto.paletaIdx % PALETAS_PROJETOS.length];
  const progresso = calcularProgresso(projeto);
  const atrasado = verificarAtraso(projeto);
  const corProgresso = progresso === 100 ? C.verdeSucesso : atrasado ? C.vermelho : progresso >= 50 ? C.amarelo : C.verde;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative', backgroundColor: C.verdeBgClaro, borderRadius: 16,
        border: `2px solid ${hover ? C.verdeEscuro : C.verdeEscuro + '40'}`,
        boxShadow: hover ? '0 12px 30px rgba(27,94,32,0.2)' : '0 2px 8px rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease', overflow: 'hidden', cursor: 'pointer',
      }}
    >
      <button onClick={onAbrir} style={{ width: '100%', textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
        <div style={{
          position: 'relative', height: 128, overflow: 'hidden',
          background: `linear-gradient(135deg, ${paleta.primary} 0%, ${paleta.secondary} 60%, ${paleta.accent} 100%)`,
        }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
            <svg viewBox="0 0 200 100" style={{ width: '100%', height: '100%' }}>
              <path d="M0 70 Q50 50 100 60 T200 50" stroke="white" strokeWidth="1" fill="none"/>
              <path d="M0 80 Q60 60 120 70 T200 65" stroke="white" strokeWidth="1" fill="none" opacity="0.6"/>
            </svg>
          </div>

          <div style={{
            position: 'absolute', top: 12, left: 12,
            display: 'flex', alignItems: 'center', gap: 6,
            backgroundColor: 'white', borderRadius: 999, padding: '4px 10px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          }}>
            {progresso === 100 ? (
              <><CheckCircle2 size={14} color="#15803D" /><span style={{ fontSize: 11, fontWeight: 900, color: '#14532D' }}>Concluído</span></>
            ) : atrasado ? (
              <><AlertCircle size={14} color="#B91C1C" /><span style={{ fontSize: 11, fontWeight: 900, color: '#7F1D1D' }}>Atrasado</span></>
            ) : (
              <><Clock size={14} color={C.verdeMaisEscuro} /><span style={{ fontSize: 11, fontWeight: 900, color: C.verdeMaisEscuro }}>Em andamento</span></>
            )}
          </div>

          <div style={{ position: 'absolute', bottom: 12, right: 12, textAlign: 'right' }}>
            <div style={{
              fontSize: 30, fontWeight: 900, color: 'white', fontVariantNumeric: 'tabular-nums',
              lineHeight: 1, textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            }}>
              {progresso}%
            </div>
            <div style={{ fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.95)', marginTop: 2 }}>
              Conclusão
            </div>
          </div>

          <div style={{ position: 'absolute', bottom: 12, left: 12 }}>
            <FolderOpen size={28} color="rgba(255,255,255,0.95)" strokeWidth={1.8} />
          </div>
        </div>

        <div style={{ height: 6, backgroundColor: C.verdePastel }}>
          <div style={{ height: '100%', width: `${progresso}%`, backgroundColor: corProgresso, transition: 'width 0.5s' }} />
        </div>

        <div style={{ padding: 20 }}>
          <h3 style={{
            fontWeight: 900, color: C.verdeMaisEscuro, fontSize: 18, marginBottom: 6,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {projeto.titulo || <span style={{ color: C.verdeEscuro + '90', fontStyle: 'italic', fontWeight: 'normal' }}>Projeto sem título</span>}
          </h3>
          <p style={{
            fontSize: 13, color: C.verdeEscuro, minHeight: 40, fontWeight: 600,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {projeto.resumo || <span style={{ fontStyle: 'italic', color: C.verdeEscuro + '90', fontWeight: 'normal' }}>Sem resumo. Clique para adicionar detalhes.</span>}
          </p>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginTop: 16, paddingTop: 12, borderTop: `2px solid ${C.verdeEscuro}25`, fontSize: 12,
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.verdeEscuro, fontWeight: 600 }}>
              <Calendar size={14} />
              {new Date(projeto.criadoEm).toLocaleDateString('pt-BR')}
            </span>
            <span style={{ fontWeight: 900, color: C.verdeMaisEscuro, display: 'flex', alignItems: 'center', gap: 4 }}>
              Abrir <ChevronRight size={14} />
            </span>
          </div>
        </div>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onExcluir(); }}
        style={{
          position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: 8,
          backgroundColor: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(4px)',
          color: 'white', border: 'none', cursor: 'pointer',
          display: hover ? 'flex' : 'none', alignItems: 'center', justifyContent: 'center',
        }}
        title="Excluir projeto"
        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = C.vermelhoEscuro; }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.5)'; }}
      >
        <Trash2 size={16} />
      </button>

      {confirmando && (
        <div style={{
          position: 'absolute', inset: 0, backgroundColor: 'rgba(241,248,244,0.95)',
          backdropFilter: 'blur(4px)', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 10,
        }}>
          <AlertTriangle size={32} color={C.vermelhoEscuro} style={{ marginBottom: 8 }} />
          <p style={{ fontSize: 14, color: C.verdeMaisEscuro, fontWeight: 900, marginBottom: 16, textAlign: 'center' }}>
            Excluir este projeto?
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={onConfirmar} style={{
              padding: '8px 16px', backgroundColor: C.vermelhoEscuro, color: 'white',
              borderRadius: 8, fontSize: 13, fontWeight: 900, border: 'none', cursor: 'pointer',
            }}>
              Excluir
            </button>
            <button onClick={onCancelar} style={{
              padding: '8px 16px', backgroundColor: C.verdeEscuro, color: 'white',
              borderRadius: 8, fontSize: 13, fontWeight: 900, border: 'none', cursor: 'pointer',
            }}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============= COMPONENTES DE INPUTS =============
const inputStyle = {
  width: '100%', backgroundColor: C.verdePastel + '80', border: `2px solid ${C.verdeEscuro}40`,
  borderRadius: 8, padding: '10px 12px', color: C.verdeMaisEscuro,
  fontSize: 14, fontWeight: 600, fontFamily: 'inherit',
  transition: 'all 0.2s', outline: 'none', resize: 'none',
};

const CampoEditavel = ({ valor, onChange, placeholder, multiline = false }) => {
  const [focado, setFocado] = useState(false);
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <Tag
      value={valor || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={multiline ? 3 : undefined}
      onFocus={() => setFocado(true)}
      onBlur={() => setFocado(false)}
      style={{
        ...inputStyle,
        backgroundColor: focado ? 'white' : C.verdePastel + '80',
        borderColor: focado ? C.verdeEscuro : C.verdeEscuro + '40',
      }}
    />
  );
};

const WidgetCard = ({ titulo, icon: Icon, corIcon, children, descricao }) => (
  <div style={{
    backgroundColor: C.verdeBgClaro, borderRadius: 16, border: `2px solid ${C.verdeEscuro}40`,
    padding: 24, transition: 'box-shadow 0.2s',
  }}>
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 20,
      paddingBottom: 16, borderBottom: `2px solid ${C.verdeEscuro}30`,
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 8, background: corIcon,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, boxShadow: '0 3px 6px rgba(0,0,0,0.15)',
      }}>
        <Icon size={20} color="white" strokeWidth={2.5} />
      </div>
      <div style={{ minWidth: 0 }}>
        <h3 style={{ fontWeight: 900, color: C.verdeMaisEscuro, fontSize: 18, letterSpacing: '-0.01em', lineHeight: 1.2, margin: 0 }}>
          {titulo}
        </h3>
        {descricao && <p style={{ fontSize: 12, color: C.verdeEscuro, marginTop: 2, fontWeight: 600 }}>{descricao}</p>}
      </div>
    </div>
    {children}
  </div>
);

const Label = ({ children }) => (
  <label style={{ fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', color: C.verdeMaisEscuro, display: 'block', marginBottom: 8 }}>
    {children}
  </label>
);

// ============= WIDGET 1: RESULTADO ESPERADO =============
const WidgetResultado = ({ dados, onChange }) => {
  const diasRestantes = useMemo(() => {
    if (!dados.dataMeta) return null;
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const meta = new Date(dados.dataMeta);
    return Math.ceil((meta - hoje) / (1000 * 60 * 60 * 24));
  }, [dados.dataMeta]);

  const corDias = diasRestantes === null ? null :
    diasRestantes < 0 ? { bg: '#FEE2E2', border: '#DC2626', text: '#7F1D1D' } :
    diasRestantes <= 7 ? { bg: '#FFEDD5', border: '#EA580C', text: '#7C2D12' } :
    diasRestantes <= 30 ? { bg: '#FEF3C7', border: '#CA8A04', text: '#713F12' } :
    { bg: '#DCFCE7', border: '#16A34A', text: '#14532D' };

  const NIVEIS_IMPACTO = [
    { val: 1, label: 'Baixo', desc: 'Impacto pontual', cor: '#16A34A' },
    { val: 2, label: 'Moderado', desc: 'Afeta uma área', cor: '#84CC16' },
    { val: 3, label: 'Médio', desc: 'Múltiplas áreas', cor: '#EAB308' },
    { val: 4, label: 'Alto', desc: 'Impacto setorial', cor: '#F97316' },
    { val: 5, label: 'Crítico', desc: 'Estratégico', cor: '#EF4444' },
  ];

  return (
    <WidgetCard
      titulo="Resultado Esperado"
      icon={Target}
      corIcon={`linear-gradient(135deg, ${C.verdeMaisEscuro}, ${C.verde})`}
      descricao="Defina a meta, o impacto e o prazo de conclusão"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <Label>Descrição do resultado</Label>
          <CampoEditavel
            valor={dados.descricao}
            onChange={(v) => onChange({ ...dados, descricao: v })}
            placeholder="Descreva o resultado esperado deste processo..."
            multiline
          />
        </div>

        <div>
          <Label>Nível de impacto do resultado</Label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, marginBottom: 8 }}>
            {NIVEIS_IMPACTO.map(n => {
              const ativo = dados.impacto === n.val;
              return (
                <button
                  key={n.val}
                  onClick={() => onChange({ ...dados, impacto: n.val })}
                  title={n.desc}
                  style={{
                    padding: 8, borderRadius: 8,
                    border: `2px solid ${ativo ? C.verdeMaisEscuro : C.verdeEscuro + '30'}`,
                    backgroundColor: ativo ? C.verdePastel : 'white',
                    cursor: 'pointer',
                    transform: ativo ? 'scale(1.05)' : 'scale(1)',
                    transition: 'all 0.2s',
                    boxShadow: ativo ? '0 4px 8px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  <div style={{
                    height: 8, borderRadius: 4, marginBottom: 6,
                    backgroundColor: dados.impacto >= n.val ? n.cor : '#E5E7EB',
                  }} />
                  <div style={{ fontSize: 10, fontWeight: 900, color: ativo ? C.verdeMaisEscuro : C.verdeEscuro }}>
                    {n.label}
                  </div>
                </button>
              );
            })}
          </div>
          {dados.impacto > 0 && (
            <p style={{ fontSize: 12, color: C.verdeEscuro, fontStyle: 'italic', fontWeight: 600 }}>
              Impacto: <strong style={{ color: C.verdeMaisEscuro, fontStyle: 'normal' }}>{NIVEIS_IMPACTO[dados.impacto - 1].label}</strong> — {NIVEIS_IMPACTO[dados.impacto - 1].desc}
            </p>
          )}
        </div>

        <div>
          <Label>Meta temporal de conclusão</Label>
          <div style={{ display: 'flex', flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
            <input
              type="date"
              value={dados.dataMeta || ''}
              onChange={(e) => onChange({ ...dados, dataMeta: e.target.value })}
              style={{ ...inputStyle, width: 'auto', fontWeight: 900 }}
            />
            {corDias && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px',
                borderRadius: 8, border: `2px solid ${corDias.border}`,
                backgroundColor: corDias.bg, color: corDias.text, fontWeight: 900, fontSize: 13,
              }}>
                <Calendar size={16} />
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {diasRestantes < 0 ? `${Math.abs(diasRestantes)} ${Math.abs(diasRestantes) === 1 ? 'dia atrasado' : 'dias atrasado'}`
                    : diasRestantes === 0 ? 'A meta é hoje!'
                    : `${diasRestantes} ${diasRestantes === 1 ? 'dia restante' : 'dias restantes'}`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </WidgetCard>
  );
};

// ============= WIDGET 2: RISCO =============
const WidgetRisco = ({ dados, onChange }) => {
  const probabilidade = dados.probabilidade || 0;
  const corProb = probabilidade <= 3 ? C.verdeSucesso : probabilidade <= 6 ? C.amarelo : C.vermelho;

  const NIVEIS = [
    { val: 'baixo', label: 'Baixo', cor: C.verdeSucesso, bg: '#DCFCE7', text: '#14532D' },
    { val: 'medio', label: 'Médio', cor: C.amarelo, bg: '#FEF3C7', text: '#713F12' },
    { val: 'alto', label: 'Alto', cor: C.vermelho, bg: '#FEE2E2', text: '#7F1D1D' },
  ];

  return (
    <WidgetCard
      titulo="Risco de Não Atingir o Resultado"
      icon={AlertTriangle}
      corIcon="linear-gradient(135deg, #F97316, #EF4444)"
      descricao="Avalie a probabilidade e o nível de risco do projeto"
    >
      <style>{`
        .slider-risco-real { -webkit-appearance: none; appearance: none; }
        .slider-risco-real::-webkit-slider-thumb {
          -webkit-appearance: none; appearance: none;
          width: 24px; height: 24px; border-radius: 50%; background: white;
          border: 3px solid #0F4A2E; cursor: pointer;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
        .slider-risco-real::-moz-range-thumb {
          width: 24px; height: 24px; border-radius: 50%; background: white;
          border: 3px solid #0F4A2E; cursor: pointer;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
      `}</style>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <Label>Descrição do risco</Label>
          <CampoEditavel
            valor={dados.descricao}
            onChange={(v) => onChange({ ...dados, descricao: v })}
            placeholder="Descreva os fatores que podem impedir o alcance do resultado..."
            multiline
          />
        </div>

        <div style={{
          background: `linear-gradient(135deg, ${C.verdePastel}, ${C.verdeBgClaro})`,
          borderRadius: 12, padding: 20, border: `2px solid ${C.verdeEscuro}40`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <Label>Probabilidade de não conclusão</Label>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontSize: 30, fontWeight: 900, color: corProb, fontVariantNumeric: 'tabular-nums' }}>{probabilidade}</span>
              <span style={{ fontSize: 14, fontWeight: 900, color: corProb }}>/10</span>
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="10"
            value={probabilidade}
            onChange={(e) => onChange({ ...dados, probabilidade: parseInt(e.target.value) })}
            className="slider-risco-real"
            style={{
              width: '100%', height: 12, borderRadius: 6, cursor: 'pointer',
              background: 'linear-gradient(to right, #16A34A 0%, #CA8A04 50%, #DC2626 100%)',
              outline: 'none',
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 900, marginTop: 8 }}>
            <span style={{ color: '#14532D' }}>0 · Baixíssima</span>
            <span style={{ color: '#713F12' }}>5 · Moderada</span>
            <span style={{ color: '#7F1D1D' }}>10 · Altíssima</span>
          </div>
        </div>

        <div>
          <Label>Classificação do risco</Label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {NIVEIS.map(n => {
              const ativo = dados.nivel === n.val;
              return (
                <button
                  key={n.val}
                  onClick={() => onChange({ ...dados, nivel: n.val })}
                  style={{
                    position: 'relative', padding: 12, borderRadius: 12,
                    border: `2px solid ${ativo ? n.cor : C.verdeEscuro + '30'}`,
                    backgroundColor: ativo ? n.bg : 'white', cursor: 'pointer',
                    transform: ativo ? 'scale(1.02)' : 'scale(1)',
                    transition: 'all 0.2s',
                    boxShadow: ativo ? '0 4px 8px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  <div style={{ width: 12, height: 12, borderRadius: '50%', margin: '0 auto 8px', backgroundColor: n.cor }} />
                  <div style={{ fontSize: 14, fontWeight: 900, color: ativo ? n.text : C.verdeEscuro }}>
                    {n.label}
                  </div>
                  {ativo && <Check size={16} color={n.text} style={{ position: 'absolute', top: 8, right: 8 }} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </WidgetCard>
  );
};

// ============= WIDGET 3: INDICADOR =============
const WidgetIndicador = ({ dados, onChange }) => {
  const [aberto, setAberto] = useState(false);
  const tipoMetrica = TIPOS_METRICA.find(t => t.id === dados.tipoMetrica);
  const metrica = tipoMetrica?.opcoes.find(o => o.id === dados.metricaEscolhida);

  const valor = Number(dados.valorAtual) || 0;
  const meta = Number(dados.meta) || 0;
  const percentual = meta > 0 ? Math.min(100, (valor / meta) * 100) : 0;
  const corPercentual = percentual >= 100 ? C.verdeSucesso : percentual >= 70 ? C.amarelo : percentual >= 30 ? C.laranja : C.vermelho;

  return (
    <WidgetCard
      titulo="Indicador de Acompanhamento (KPI)"
      icon={BarChart3}
      corIcon={`linear-gradient(135deg, ${C.verde}, ${C.verdeClaro})`}
      descricao="Escolha o tipo de métrica e visualize o desempenho"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <Label>1. Tipo de métrica</Label>
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setAberto(!aberto)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 16px', backgroundColor: C.verdePastel + '80',
                border: `2px solid ${C.verdeEscuro}40`, borderRadius: 8,
                cursor: 'pointer', textAlign: 'left',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {tipoMetrica ? (
                  <>
                    <tipoMetrica.icon size={16} color={tipoMetrica.cor} />
                    <span style={{ color: C.verdeMaisEscuro, fontWeight: 900 }}>{tipoMetrica.nome}</span>
                  </>
                ) : (
                  <span style={{ color: C.verdeEscuro + '99', fontStyle: 'italic', fontWeight: 600 }}>Selecione o tipo de métrica...</span>
                )}
              </span>
              <ChevronDown size={16} color={C.verdeMaisEscuro} style={{ transform: aberto ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
            </button>

            {aberto && (
              <div style={{
                position: 'absolute', zIndex: 20, top: '100%', left: 0, right: 0, marginTop: 4,
                backgroundColor: 'white', border: `2px solid ${C.verdeEscuro}40`,
                borderRadius: 8, boxShadow: '0 10px 25px rgba(0,0,0,0.15)', overflow: 'hidden',
              }}>
                {TIPOS_METRICA.map(t => {
                  const TIcon = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        onChange({ ...dados, tipoMetrica: t.id, metricaEscolhida: '', valorAtual: '', meta: '' });
                        setAberto(false);
                      }}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: 12,
                        padding: '12px 16px', backgroundColor: 'white', textAlign: 'left',
                        border: 'none', borderBottom: `1px solid ${C.verdeEscuro}15`, cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = C.verdePastel}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                    >
                      <TIcon size={16} color={t.cor} />
                      <span style={{ color: C.verdeMaisEscuro, fontWeight: 900, fontSize: 14 }}>{t.nome}</span>
                      <span style={{ marginLeft: 'auto', fontSize: 11, color: C.verdeEscuro + '99', fontWeight: 600 }}>{t.opcoes.length} KPIs</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {tipoMetrica && (
          <div>
            <Label>2. Métrica específica</Label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tipoMetrica.opcoes.map(op => {
                const ativo = dados.metricaEscolhida === op.id;
                return (
                  <button
                    key={op.id}
                    onClick={() => onChange({ ...dados, metricaEscolhida: op.id, valorAtual: '', meta: '' })}
                    style={{
                      padding: '8px 14px', borderRadius: 8, fontSize: 13, fontWeight: 900,
                      backgroundColor: ativo ? C.verdeMaisEscuro : C.verdePastel,
                      color: ativo ? 'white' : C.verdeMaisEscuro,
                      border: `2px solid ${ativo ? C.verdeMaisEscuro : C.verdeEscuro + '30'}`,
                      cursor: 'pointer',
                      transform: ativo ? 'scale(1.05)' : 'scale(1)',
                      transition: 'all 0.2s',
                      boxShadow: ativo ? '0 3px 6px rgba(0,0,0,0.15)' : 'none',
                    }}
                  >
                    {op.nome}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {metrica && (
          <>
            <div style={{
              background: `linear-gradient(135deg, ${C.verdeMaisEscuro}, ${C.verde})`,
              borderRadius: 12, padding: 16, color: 'white',
              boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Sparkles size={16} />
                <span style={{ fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.95 }}>
                  Suas escolhas
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 13 }}>
                <div>
                  <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.8, fontWeight: 700 }}>Categoria</div>
                  <div style={{ fontWeight: 900, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <tipoMetrica.icon size={14} />{tipoMetrica.nome}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.8, fontWeight: 700 }}>Indicador</div>
                  <div style={{ fontWeight: 900 }}>{metrica.nome}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <Label>Valor atual</Label>
                <input
                  type="number"
                  value={dados.valorAtual || ''}
                  onChange={(e) => onChange({ ...dados, valorAtual: e.target.value })}
                  placeholder="0"
                  style={{ ...inputStyle, fontWeight: 900, fontSize: 18 }}
                />
                <div style={{ fontSize: 10, color: C.verdeEscuro, marginTop: 4, fontWeight: 900 }}>{formatarValor(valor, metrica.formato)}</div>
              </div>
              <div>
                <Label>Meta</Label>
                <input
                  type="number"
                  value={dados.meta || ''}
                  onChange={(e) => onChange({ ...dados, meta: e.target.value })}
                  placeholder="0"
                  style={{ ...inputStyle, fontWeight: 900, fontSize: 18 }}
                />
                <div style={{ fontSize: 10, color: C.verdeEscuro, marginTop: 4, fontWeight: 900 }}>{formatarValor(meta, metrica.formato)}</div>
              </div>
            </div>

            {meta > 0 && (
              <div style={{
                backgroundColor: 'white', borderRadius: 12, padding: 20,
                border: `2px solid ${C.verdeEscuro}40`,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <svg viewBox="0 0 120 120" style={{ width: 112, height: 112, transform: 'rotate(-90deg)' }}>
                      <circle cx="60" cy="60" r="50" stroke={C.verdePastel} strokeWidth="12" fill="none" />
                      <circle
                        cx="60" cy="60" r="50"
                        stroke={corPercentual}
                        strokeWidth="12"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${(percentual / 100) * 314} 314`}
                        style={{ transition: 'stroke-dasharray 0.7s' }}
                      />
                    </svg>
                    <div style={{
                      position: 'absolute', inset: 0, display: 'flex',
                      flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <div style={{ fontSize: 22, fontWeight: 900, color: corPercentual, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
                        {Math.round(percentual)}%
                      </div>
                      <div style={{ fontSize: 9, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', color: C.verdeEscuro, marginTop: 4 }}>Da meta</div>
                    </div>
                  </div>

                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                        <span style={{ fontSize: 11, fontWeight: 900, textTransform: 'uppercase', color: C.verdeMaisEscuro }}>Atual</span>
                        <span style={{ fontSize: 13, fontWeight: 900, color: C.verdeMaisEscuro, fontVariantNumeric: 'tabular-nums' }}>
                          {formatarValor(valor, metrica.formato)}
                        </span>
                      </div>
                      <div style={{ height: 12, backgroundColor: C.verdePastel, borderRadius: 6, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${percentual}%`, backgroundColor: corPercentual, transition: 'width 0.7s' }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                        <span style={{ fontSize: 11, fontWeight: 900, textTransform: 'uppercase', color: C.verdeMaisEscuro }}>Meta</span>
                        <span style={{ fontSize: 13, fontWeight: 900, color: C.verdeMaisEscuro, fontVariantNumeric: 'tabular-nums' }}>
                          {formatarValor(meta, metrica.formato)}
                        </span>
                      </div>
                      <div style={{ height: 12, backgroundColor: C.verdeMaisEscuro, borderRadius: 6 }} />
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 16, paddingTop: 16, borderTop: `2px solid ${C.verdeEscuro}25`, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {percentual >= 100 ? (
                    <><CheckCircle2 size={16} color={C.verdeSucesso} /><span style={{ fontSize: 13, fontWeight: 900, color: '#14532D' }}>Meta atingida! 🎉</span></>
                  ) : percentual >= 70 ? (
                    <><TrendingUp size={16} color={C.amarelo} /><span style={{ fontSize: 13, fontWeight: 900, color: '#713F12' }}>Próximo da meta</span></>
                  ) : percentual >= 30 ? (
                    <><Activity size={16} color={C.laranja} /><span style={{ fontSize: 13, fontWeight: 900, color: '#7C2D12' }}>Em andamento</span></>
                  ) : (
                    <><AlertCircle size={16} color={C.vermelho} /><span style={{ fontSize: 13, fontWeight: 900, color: '#7F1D1D' }}>Início do percurso</span></>
                  )}
                </div>
              </div>
            )}

            <div>
              <Label>3. Detalhes da métrica</Label>
              <CampoEditavel
                valor={dados.detalhes}
                onChange={(v) => onChange({ ...dados, detalhes: v })}
                placeholder={`Como "${metrica.nome}" será medida? Periodicidade, fontes, responsáveis...`}
                multiline
              />
            </div>
          </>
        )}
      </div>
    </WidgetCard>
  );
};

// ============= WIDGET 4: PROCEDIMENTO =============
const WidgetProcedimento = ({ dados, etapasProjeto, onChange }) => {
  const [novaAdicional, setNovaAdicional] = useState('');

  const togglarEtapa = (id) => {
    const concluidas = dados.etapasConcluidas.includes(id)
      ? dados.etapasConcluidas.filter(e => e !== id)
      : [...dados.etapasConcluidas, id];
    onChange({ ...dados, etapasConcluidas: concluidas });
  };

  const adicionarAdicional = () => {
    if (!novaAdicional.trim()) return;
    onChange({ ...dados, adicionais: [...dados.adicionais, { id: Date.now().toString(), texto: novaAdicional.trim() }] });
    setNovaAdicional('');
  };

  const removerAdicional = (id) => {
    onChange({ ...dados, adicionais: dados.adicionais.filter(a => a.id !== id) });
  };

  const totalEtapas = etapasProjeto.length;

  return (
    <WidgetCard
      titulo="Procedimento Elaborado"
      icon={CheckSquare}
      corIcon={`linear-gradient(135deg, #33691E, ${C.verdeClaro})`}
      descricao="Marque as etapas concluídas para acompanhar o progresso"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', gap: 12 }}>
          {[
            { val: true, label: 'Sim', icon: Check },
            { val: false, label: 'Não', icon: X }
          ].map(opt => {
            const OptIcon = opt.icon;
            const ativo = dados.temProcedimento === opt.val;
            return (
              <button
                key={opt.label}
                onClick={() => onChange({ ...dados, temProcedimento: opt.val })}
                style={{
                  flex: 1, padding: '12px 16px', borderRadius: 12,
                  fontWeight: 900, fontSize: 14, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  border: `2px solid ${ativo ? (opt.val ? C.verdeMaisEscuro : '#374151') : C.verdeEscuro + '30'}`,
                  backgroundColor: ativo ? (opt.val ? C.verdeMaisEscuro : '#374151') : C.verdePastel,
                  color: ativo ? 'white' : C.verdeMaisEscuro,
                  transform: ativo ? 'scale(1.05)' : 'scale(1)',
                  transition: 'all 0.2s',
                  boxShadow: ativo ? '0 4px 8px rgba(0,0,0,0.15)' : 'none',
                }}
              >
                <OptIcon size={16} strokeWidth={3} />
                {opt.label}
              </button>
            );
          })}
        </div>

        {dados.temProcedimento === true && (
          <>
            {totalEtapas > 0 && (
              <div style={{
                background: `linear-gradient(135deg, ${C.verdePastel}, ${C.verdePastelEscuro})`,
                borderRadius: 8, padding: 12, border: `2px solid ${C.verdeEscuro}40`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div>
                  <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 900, color: C.verdeMaisEscuro }}>
                    Progresso das etapas
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: C.verdeMaisEscuro, fontVariantNumeric: 'tabular-nums' }}>
                    {dados.etapasConcluidas?.length || 0}<span style={{ fontSize: 13, color: C.verdeEscuro }}>/{totalEtapas}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 30, fontWeight: 900, color: C.verde, fontVariantNumeric: 'tabular-nums' }}>
                    {Math.round(((dados.etapasConcluidas?.length || 0) / totalEtapas) * 100)}%
                  </div>
                  <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 900, color: C.verdeEscuro }}>
                    concluído
                  </div>
                </div>
              </div>
            )}

            <div>
              <Label>Etapas concluídas (vindas da linha do tempo)</Label>
              {etapasProjeto.length === 0 ? (
                <p style={{
                  fontSize: 13, color: C.verdeEscuro, fontStyle: 'italic',
                  padding: '12px 16px', backgroundColor: C.verdePastel, borderRadius: 8,
                  border: `2px dashed ${C.verdeEscuro}40`, fontWeight: 600,
                }}>
                  Nenhuma etapa criada ainda. Use a seção "Linha do tempo" abaixo para adicionar etapas.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {etapasProjeto.map((etapa, i) => {
                    const concluida = dados.etapasConcluidas.includes(etapa.id);
                    return (
                      <label
                        key={etapa.id}
                        style={{
                          display: 'flex', alignItems: 'flex-start', gap: 12,
                          padding: 12, borderRadius: 8, cursor: 'pointer',
                          border: `2px solid ${concluida ? '#16A34A' : C.verdeEscuro + '30'}`,
                          backgroundColor: concluida ? '#DCFCE7' : C.verdePastel,
                          transition: 'all 0.2s',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={concluida}
                          onChange={() => togglarEtapa(etapa.id)}
                          style={{ marginTop: 2, width: 20, height: 20, cursor: 'pointer', accentColor: C.verdeMaisEscuro }}
                        />
                        <span style={{ fontSize: 12, fontWeight: 900, color: C.verde, marginTop: 2 }}>{i + 1}.</span>
                        <span style={{
                          fontSize: 14, flex: 1, fontWeight: 600,
                          textDecoration: concluida ? 'line-through' : 'none',
                          color: concluida ? C.verdeEscuro + 'A0' : C.verdeMaisEscuro,
                        }}>
                          {etapa.titulo || <span style={{ fontStyle: 'italic', color: C.verdeEscuro + '99', fontWeight: 'normal' }}>Etapa sem título</span>}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <Label>Procedimentos adicionais concluídos</Label>
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <input
                  value={novaAdicional}
                  onChange={(e) => setNovaAdicional(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && adicionarAdicional()}
                  placeholder="Adicione um procedimento concluído..."
                  style={{ ...inputStyle, flex: 1 }}
                />
                <BotaoVerde onClick={adicionarAdicional} icon={Plus} size="md">
                  Adicionar
                </BotaoVerde>
              </div>

              {dados.adicionais.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {dados.adicionais.map(a => (
                    <div
                      key={a.id}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 8, padding: 10,
                        backgroundColor: '#DCFCE7', border: '2px solid #16A34A', borderRadius: 8,
                      }}
                    >
                      <CheckCircle2 size={16} color="#15803D" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: 14, color: C.verdeMaisEscuro, flex: 1, fontWeight: 900 }}>{a.texto}</span>
                      <button
                        onClick={() => removerAdicional(a.id)}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: C.verdeEscuro, padding: 2 }}
                        title="Remover"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {dados.temProcedimento === false && (
          <div style={{
            padding: 16, backgroundColor: '#FEF3C7', border: '2px solid #CA8A04', borderRadius: 8,
            display: 'flex', gap: 12,
          }}>
            <AlertCircle size={20} color="#713F12" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 13, color: '#713F12', fontWeight: 900, margin: 0 }}>
              Considere documentar os procedimentos para garantir a previsibilidade e padronização do processo.
            </p>
          </div>
        )}
      </div>
    </WidgetCard>
  );
};

// ============= LINHA DO TEMPO =============
const LinhaDoTempo = ({ etapas, onChange }) => {
  const adicionar = () => onChange([...etapas, { id: Date.now().toString(), titulo: '', descricao: '' }]);
  const atualizar = (id, campo, valor) => onChange(etapas.map(e => e.id === id ? { ...e, [campo]: valor } : e));
  const remover = (id) => onChange(etapas.filter(e => e.id !== id));

  return (
    <div style={{
      backgroundColor: C.verdeBgClaro, borderRadius: 16, border: `2px solid ${C.verdeEscuro}40`,
      padding: 24, boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
    }}>
      <div style={{
        display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        gap: 12, marginBottom: 24, paddingBottom: 16, borderBottom: `2px solid ${C.verdeEscuro}30`,
        flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 8,
            background: `linear-gradient(135deg, ${C.verdeMaisEscuro}, ${C.verdeClaro})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 3px 6px rgba(0,0,0,0.15)',
          }}>
            <Activity size={20} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <h3 style={{ fontWeight: 900, color: C.verdeMaisEscuro, fontSize: 18, margin: 0 }}>Linha do Tempo · Etapas</h3>
            <p style={{ fontSize: 12, color: C.verdeEscuro, fontWeight: 600, margin: '2px 0 0' }}>
              Adicione e organize as etapas do projeto na ordem de execução
            </p>
          </div>
        </div>
        <BotaoVerde onClick={adicionar} icon={Plus} size="md">
          Adicionar etapa
        </BotaoVerde>
      </div>

      {etapas.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '48px 16px',
          border: `2px dashed ${C.verdeEscuro}50`, borderRadius: 12,
          backgroundColor: C.verdePastel + '80',
        }}>
          <Clock size={48} color={C.verde + '70'} strokeWidth={1.5} style={{ margin: '0 auto 12px' }} />
          <p style={{ color: C.verdeMaisEscuro, marginBottom: 16, fontWeight: 900 }}>Nenhuma etapa cadastrada ainda.</p>
          <BotaoVerde onClick={adicionar} icon={Plus} size="md">
            Adicionar primeira etapa
          </BotaoVerde>
        </div>
      ) : (
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', left: 18, top: 12, bottom: 12, width: 2,
            background: `linear-gradient(to bottom, ${C.verdeMaisEscuro}, ${C.verde}, ${C.verdeClaro})`,
          }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {etapas.map((etapa, idx) => (
              <CardEtapa
                key={etapa.id}
                etapa={etapa}
                idx={idx}
                onAtualizar={atualizar}
                onRemover={remover}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const CardEtapa = ({ etapa, idx, onAtualizar, onRemover }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ position: 'relative', display: 'flex', gap: 16 }}
    >
      <div style={{ position: 'relative', zIndex: 10, flexShrink: 0 }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: `linear-gradient(135deg, ${C.verdeMaisEscuro}, ${C.verde})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white', fontWeight: 900, fontSize: 14,
          boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
          border: `4px solid ${C.verdeBgClaro}`,
        }}>
          {idx + 1}
        </div>
      </div>
      <div style={{
        flex: 1, backgroundColor: C.verdePastel,
        border: `2px solid ${hover ? C.verdeMaisEscuro : C.verdeEscuro + '40'}`,
        borderRadius: 12, padding: 16, transition: 'border-color 0.2s',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input
              value={etapa.titulo}
              onChange={(e) => onAtualizar(etapa.id, 'titulo', e.target.value)}
              placeholder={`Título da Etapa ${idx + 1} (ex: Recebimento da tarefa no Asana)`}
              style={{
                width: '100%', backgroundColor: 'transparent', border: 'none',
                padding: '4px 0', fontWeight: 900, color: C.verdeMaisEscuro,
                fontSize: 14, outline: 'none', fontFamily: 'inherit',
              }}
            />
            <textarea
              value={etapa.descricao}
              onChange={(e) => onAtualizar(etapa.id, 'descricao', e.target.value)}
              placeholder="Descrição opcional desta etapa..."
              rows={2}
              style={{
                width: '100%', backgroundColor: 'transparent', border: 'none',
                padding: '4px 0', fontSize: 13, color: C.verdeEscuro,
                outline: 'none', resize: 'none', fontWeight: 600, fontFamily: 'inherit',
              }}
            />
          </div>
          <button
            onClick={() => onRemover(etapa.id)}
            style={{
              opacity: hover ? 1 : 0,
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: C.verdeEscuro, padding: 4, transition: 'opacity 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = C.vermelhoEscuro}
            onMouseLeave={(e) => e.currentTarget.style.color = C.verdeEscuro}
            title="Remover etapa"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============= PÁGINA DO PROJETO =============
const PaginaProjeto = ({ setorId, projetoId, dados, onVoltar, onAtualizar, onVoltarHome, onAdicionarOutro }) => {
  const setor = SETORES.find(s => s.id === setorId);
  const projeto = dados.setores[setorId].projetos.find(p => p.id === projetoId);

  if (!projeto) return null;

  const paleta = PALETAS_PROJETOS[projeto.paletaIdx % PALETAS_PROJETOS.length];
  const progresso = calcularProgresso(projeto);
  const atrasado = verificarAtraso(projeto);

  const atualizarProjeto = (novosDados) => {
    onAtualizar({
      ...dados,
      setores: {
        ...dados.setores,
        [setorId]: {
          ...dados.setores[setorId],
          projetos: dados.setores[setorId].projetos.map(p =>
            p.id === projetoId ? { ...p, ...novosDados } : p
          )
        }
      }
    });
  };

  const atualizarWidget = (chave, valor) => {
    atualizarProjeto({ widgets: { ...projeto.widgets, [chave]: valor } });
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${C.verdePastel}, ${C.verdeFundo}, ${C.verdePastelClaro})`,
    }}>
      <Header
        onLogoClick={onVoltarHome}
        breadcrumb={
          <>
            <button onClick={onVoltarHome} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.verdeEscuro, fontWeight: 600 }}>Setores</button>
            <ChevronRight size={14} />
            <button onClick={onVoltar} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.verdeEscuro, fontWeight: 600 }}>{setor.nome}</button>
            <ChevronRight size={14} />
            <span style={{ color: C.verdeMaisEscuro, fontWeight: 900, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {projeto.titulo || 'Projeto sem título'}
            </span>
          </>
        }
      />

      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 64px' }}>
        <button
          onClick={onVoltar}
          style={{
            display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20,
            color: C.verdeMaisEscuro, fontSize: 14, fontWeight: 800,
            background: 'none', border: 'none', cursor: 'pointer',
          }}
        >
          <ArrowLeft size={16} />
          Voltar para {setor.nome}
        </button>

        <div style={{
          backgroundColor: C.verdeBgClaro, borderRadius: 16, border: `2px solid ${C.verdeEscuro}40`,
          marginBottom: 24, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
        }}>
          <div style={{ height: 12, background: `linear-gradient(90deg, ${paleta.primary}, ${paleta.secondary}, ${paleta.accent})` }} />
          <div style={{ padding: 28, position: 'relative' }}>
            <div style={{
              position: 'absolute', right: -80, top: -80, width: 256, height: 256,
              borderRadius: '50%', filter: 'blur(60px)', opacity: 0.2,
              background: `linear-gradient(135deg, ${paleta.primary}, ${paleta.accent})`,
            }} />
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 900, letterSpacing: '0.25em', color: C.verde, textTransform: 'uppercase' }}>
                  {setor.simbolo} {setor.nome}
                </span>
                <span style={{
                  fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em',
                  padding: '2px 8px', borderRadius: 999,
                  backgroundColor: paleta.primary + '25', color: paleta.primary,
                }}>
                  Tema {paleta.nome}
                </span>
                {progresso === 100 && (
                  <span style={{
                    fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em',
                    padding: '2px 8px', borderRadius: 999, backgroundColor: '#DCFCE7',
                    color: '#14532D', display: 'flex', alignItems: 'center', gap: 4,
                    border: '1px solid #16A34A',
                  }}>
                    <CheckCircle2 size={12} /> Concluído
                  </span>
                )}
                {atrasado && (
                  <span style={{
                    fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em',
                    padding: '2px 8px', borderRadius: 999, backgroundColor: '#FEE2E2',
                    color: '#7F1D1D', display: 'flex', alignItems: 'center', gap: 4,
                    border: '1px solid #DC2626',
                  }}>
                    <AlertCircle size={12} /> Atrasado
                  </span>
                )}
              </div>
              <input
                value={projeto.titulo}
                onChange={(e) => atualizarProjeto({ titulo: e.target.value })}
                placeholder="Digite o título do projeto..."
                style={{
                  width: '100%', backgroundColor: 'transparent', fontSize: 36,
                  fontWeight: 900, color: C.verdeMaisEscuro, letterSpacing: '-0.02em',
                  border: 'none', padding: '4px 0', outline: 'none', marginBottom: 8,
                  fontFamily: 'inherit',
                }}
              />
              <textarea
                value={projeto.resumo}
                onChange={(e) => atualizarProjeto({ resumo: e.target.value })}
                placeholder="Resumo do projeto — descreva brevemente o objetivo e contexto..."
                rows={2}
                style={{
                  width: '100%', backgroundColor: 'transparent', color: C.verdeEscuro,
                  border: 'none', padding: '4px 0', outline: 'none', resize: 'none',
                  fontWeight: 600, fontSize: 15, fontFamily: 'inherit',
                }}
              />

              <div style={{ marginTop: 16, paddingTop: 16, borderTop: `2px solid ${C.verdeEscuro}30` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.05em', color: C.verdeMaisEscuro }}>
                    Progresso geral do projeto
                  </span>
                  <span style={{ fontSize: 22, fontWeight: 900, color: C.verdeMaisEscuro, fontVariantNumeric: 'tabular-nums' }}>
                    {progresso}%
                  </span>
                </div>
                <div style={{ height: 10, backgroundColor: C.verdePastel, borderRadius: 5, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${progresso}%`,
                    backgroundColor: progresso === 100 ? C.verdeSucesso : atrasado ? C.vermelho : progresso >= 50 ? C.amarelo : paleta.secondary,
                    transition: 'width 0.7s',
                  }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 24, marginBottom: 24 }}>
          <WidgetResultado dados={projeto.widgets.resultadoEsperado} onChange={(v) => atualizarWidget('resultadoEsperado', v)} />
          <WidgetRisco dados={projeto.widgets.riscoNaoAtingir} onChange={(v) => atualizarWidget('riscoNaoAtingir', v)} />
          <WidgetIndicador dados={projeto.widgets.indicador} onChange={(v) => atualizarWidget('indicador', v)} />
          <WidgetProcedimento dados={projeto.widgets.procedimento} etapasProjeto={projeto.etapas} onChange={(v) => atualizarWidget('procedimento', v)} />
        </div>

        <div style={{ marginBottom: 24 }}>
          <LinhaDoTempo etapas={projeto.etapas} onChange={(novasEtapas) => atualizarProjeto({ etapas: novasEtapas })} />
        </div>

        <div style={{
          background: `linear-gradient(135deg, ${C.verdeMaisEscuro}, ${C.verdeEscuro}, ${C.verde})`,
          borderRadius: 16, padding: 32, textAlign: 'center', color: 'white',
          position: 'relative', overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
        }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.25 }}>
            <svg viewBox="0 0 400 100" style={{ width: '100%', height: '100%' }} preserveAspectRatio="none">
              <path d="M0 70 Q100 50 200 60 T400 50" stroke="white" strokeWidth="1" fill="none"/>
              <path d="M0 80 Q120 60 240 70 T400 65" stroke="white" strokeWidth="1" fill="none" opacity="0.6"/>
            </svg>
          </div>
          <div style={{ position: 'relative' }}>
            <FolderOpen size={40} color="white" strokeWidth={1.8} style={{ margin: '0 auto 12px', opacity: 0.95 }} />
            <h3 style={{ fontWeight: 900, fontSize: 22, marginBottom: 4, margin: 0 }}>
              Terminou de descrever este projeto?
            </h3>
            <p style={{ fontSize: 14, opacity: 0.9, margin: '6px auto 24px', maxWidth: 480, fontWeight: 600 }}>
              Volte para a lista de projetos do setor e adicione mais um.
            </p>
            <BotaoVerde onClick={onAdicionarOutro} icon={Plus} size="lg" variant="outline">
              Adicionar outro projeto
            </BotaoVerde>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============= APP PRINCIPAL =============
export default function App() {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState(null);
  const [view, setView] = useState({ tela: 'home', setorId: null, projetoId: null });

  useEffect(() => {
    (async () => {
      try {
        const d = await carregarDados();
        setDados(d);
      } catch {
        setErro('Não foi possível carregar os dados.');
      } finally {
        setCarregando(false);
      }
    })();
  }, []);

  // Sincronização em tempo real: escuta mudanças feitas por outras pessoas
  useEffect(() => {
    const canal = supabase
      .channel('ascom_dados_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'ascom_dados' },
        (payload) => {
          if (payload.new?.valor) {
            setDados(payload.new.valor);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(canal);
    };
  }, []);

  useEffect(() => {
    if (!dados || carregando) return;
    setSalvando(true);
    const timer = setTimeout(async () => {
      const ok = await salvarDados(dados);
      if (!ok) setErro('Falha ao salvar.');
      setSalvando(false);
    }, 600);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dados]);

  const irParaHome = () => setView({ tela: 'home', setorId: null, projetoId: null });
  const irParaSetor = (setorId) => setView({ tela: 'setor', setorId, projetoId: null });
  const irParaProjeto = (setorId, projetoId) => setView({ tela: 'projeto', setorId, projetoId });

  const criarProjeto = (setorId) => {
    const novoId = Date.now().toString(36) + Math.random().toString(36).substr(2, 4);
    const totalExistente = dados.setores[setorId]?.projetos?.length || 0;
    const novoProjeto = projetoVazio(novoId, totalExistente);
    setDados(prev => ({
      ...prev,
      setores: {
        ...prev.setores,
        [setorId]: {
          ...prev.setores[setorId],
          projetos: [...(prev.setores[setorId]?.projetos || []), novoProjeto]
        }
      }
    }));
    irParaProjeto(setorId, novoId);
  };

  const excluirProjeto = (setorId, projetoId) => {
    setDados(prev => ({
      ...prev,
      setores: {
        ...prev.setores,
        [setorId]: {
          ...prev.setores[setorId],
          projetos: prev.setores[setorId].projetos.filter(p => p.id !== projetoId)
        }
      }
    }));
  };

  if (carregando) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `linear-gradient(135deg, ${C.verdePastel}, ${C.verdePastelClaro})`,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <Loader2 size={40} color={C.verdeMaisEscuro} className="animate-spin" />
          <p style={{ color: C.verdeMaisEscuro, fontWeight: 900 }}>Carregando processos...</p>
        </div>
      </div>
    );
  }

  if (erro && !dados) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `linear-gradient(135deg, ${C.verdePastel}, ${C.verdePastelClaro})`, padding: 24,
      }}>
        <div style={{
          backgroundColor: 'white', borderRadius: 16, padding: 32, maxWidth: 400, textAlign: 'center',
          boxShadow: '0 12px 30px rgba(0,0,0,0.15)', border: `2px solid ${C.verdeEscuro}40`,
        }}>
          <AlertTriangle size={48} color={C.vermelhoEscuro} style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: 20, fontWeight: 900, color: C.verdeMaisEscuro, marginBottom: 8 }}>Erro</h2>
          <p style={{ color: C.verdeEscuro, fontWeight: 600 }}>{erro}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, system-ui, sans-serif" }}>
      <div style={{ position: 'fixed', bottom: 16, right: 16, zIndex: 50, pointerEvents: 'none' }}>
        {salvando && (
          <div style={{
            backgroundColor: 'white', boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
            borderRadius: 999, padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 8,
            border: `2px solid ${C.verdeEscuro}40`,
          }}>
            <Loader2 size={14} color={C.verde} className="animate-spin" />
            <span style={{ fontSize: 12, fontWeight: 900, color: C.verdeMaisEscuro }}>Salvando...</span>
          </div>
        )}
      </div>

      {view.tela === 'home' && (
        <PaginaInicial dados={dados} onSelecionarSetor={irParaSetor} />
      )}

      {view.tela === 'setor' && (
        <PaginaSetor
          setorId={view.setorId}
          dados={dados}
          onVoltar={irParaHome}
          onAbrirProjeto={(projetoId) => irParaProjeto(view.setorId, projetoId)}
          onCriarProjeto={criarProjeto}
          onExcluirProjeto={(projetoId) => excluirProjeto(view.setorId, projetoId)}
        />
      )}

      {view.tela === 'projeto' && (
        <PaginaProjeto
          setorId={view.setorId}
          projetoId={view.projetoId}
          dados={dados}
          onVoltar={() => irParaSetor(view.setorId)}
          onVoltarHome={irParaHome}
          onAtualizar={setDados}
          onAdicionarOutro={() => irParaSetor(view.setorId)}
        />
      )}
    </div>
  );
}
