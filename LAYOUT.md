# Layout e Direção Visual

## Objetivo

Este documento descreve a interface do sistema de batida de ponto para servir como:

- guia de implementação no frontend
- briefing visual para o Stitch
- referência de comportamento entre telas

O objetivo visual é transmitir:

- clareza operacional
- leitura rápida de horas e totais
- destaque imediato para exceções
- sensação de sistema interno moderno e confiável

---

## Direção de Design

### Conceito

Um painel de controle operacional com cara de sistema corporativo moderno, leve e organizado, sem aparência genérica de CRUD cru.

### Princípios visuais

- foco na legibilidade dos dados
- contraste claro entre entrada de dados e leitura de relatório
- destaques sem poluição visual
- tabela como elemento central da experiência
- cards com função clara e pouca ornamentação

### Linguagem estética

- base clara
- superfícies com leve profundidade
- bordas suaves
- tipografia firme, com títulos de personalidade discreta
- uso estratégico de badges e cores sem exagero

---

## Estrutura Geral do App

## Layout principal

Estrutura:

- `Header`
- `MainContent`
- `Footer`

Comportamento:

- header e footer fixos conceitualmente, mas não precisam ser sticky no MVP
- conteúdo central com largura máxima controlada
- espaçamento vertical consistente entre blocos

### Largura sugerida

- container principal: `max-w-7xl`
- padding horizontal:
  - desktop: `px-6` ou `px-8`
  - mobile: `px-4`

---

## Header

## Objetivo

Dar contexto, navegação e status geral do dia atual.

## Conteúdo

- nome da aplicação
- navegação principal
- data atual
- badge opcional com total do dia atual

## Estrutura sugerida

### Esquerda

- nome do sistema
- subtítulo curto, opcional

### Centro ou direita

- link `Início`
- link `Feriados`

### Extremo direito

- data atual formatada
- badge com algo como `Hoje: 06:35`

## Estilo

- fundo claro com borda inferior sutil
- título com peso forte
- navegação em botões ghost ou tabs simples
- destaque visual claro para rota ativa

---

## Footer

## Objetivo

Fechar a interface com informações institucionais leves.

## Conteúdo

- nome do sistema
- versão
- empresa ou ambiente
- ano atual

## Estilo

- discreto
- tipografia pequena
- borda superior suave

---

## Página Inicial `/`

## Objetivo

Misturar entrada de dados e visão consolidada sem confundir o usuário.

## Hierarquia da página

1. título da página
2. card de registro de atividade
3. card de resumo do dia atual
4. tabela de relatório diário

## Composição recomendada em desktop

- primeira faixa com grid de 12 colunas
- formulário ocupando 7 ou 8 colunas
- resumo do dia ocupando 4 ou 5 colunas
- tabela ocupando largura total abaixo

## Composição recomendada em mobile

- empilhamento vertical
- formulário primeiro
- resumo do dia depois
- tabela por último com scroll horizontal, se necessário

---

## Bloco 1. Card de Registro de Atividade

## Objetivo

Ser o ponto principal de ação do sistema.

## Conteúdo

- campo `Data`
- campo `Hora de entrada`
- campo `Hora de saída`
- campo `Descrição`
- botão `Salvar atividade`
- botão `Limpar`

## Regras de UX

- data preenchida com hoje por padrão
- data deve continuar editável
- descrição com placeholder orientado por contexto real
- mensagens de validação próximas aos campos
- feedback de erro do backend visível em linguagem clara

## Layout interno

- título do card
- breve texto de apoio
- grid dos campos
- ações alinhadas ao final

## Distribuição sugerida dos campos

- linha 1:
  - data
  - hora de entrada
  - hora de saída
- linha 2:
  - descrição em largura maior

## Estilo

- card com fundo branco
- borda suave
- sombra muito leve
- botão principal forte e confiável

---

## Bloco 2. Card de Resumo do Dia Atual

## Objetivo

Mostrar imediatamente como está a jornada do dia.

## Conteúdo

- total trabalhado
- quanto falta para 8h ou quanto excedeu
- status do dia
- indicadores auxiliares

## Estrutura sugerida

- cabeçalho com `Hoje`
- número principal grande para o total
- linha secundária com diferença para a meta
- badge de status

## Estados

- `Incompleto`
- `Completo`
- `Excedido`

## Tratamento visual

- incompleto: âmbar
- completo: verde
- excedido: azul ou verde intenso

## Observação

Esse card deve ser mais expressivo que os demais, porque representa o estado operacional do dia em aberto.

---

## Bloco 3. Tabela de Relatório Diário

## Objetivo

Ser o centro de leitura do sistema.

## Colunas sugeridas

- dia da semana
- data
- entrada 1
- saída 1
- entrada 2
- saída 2
- horas manhã
- horas tarde
- total
- status

## Comportamento

- uma linha por dia
- clique na data ou no total leva ao detalhe do dia
- ordenação padrão por data decrescente

## Regras de leitura

- colunas de horário centralizadas
- total com maior peso visual
- status com badge
- data com affordance de link

## Tratamento para mais de dois blocos no dia

- a tabela principal mostra apenas os dois períodos principais definidos pelo backend
- a visão detalhada exibe todos os intervalos

## Estados de linha

### Hoje

- fundo verde ou azul muito suave
- borda lateral destacada
- badge `Hoje`

### Sábado

- fundo amarelo suave
- badge opcional `Sábado`

### Domingo

- fundo vermelho suave
- badge opcional `Domingo`

### Feriado

- fundo laranja suave ou lilás suave
- badge `Feriado`
- nome do feriado pode aparecer em tooltip ou texto auxiliar

### Menos de 8h

- total com cor de alerta

### 8h completas

- total e status com destaque positivo

### Acima de 8h

- total com destaque de excedente

## Responsividade

- desktop: tabela completa
- tablet: reduzir espaçamentos e permitir scroll horizontal
- mobile: manter tabela horizontal com boa legibilidade, sem colapsar em cartões no MVP

---

## Página de Detalhes `/dia/:date`

## Objetivo

Explicar a composição do total diário e permitir manutenção pontual.

## Hierarquia

1. cabeçalho do dia
2. card de indicadores
3. tabela de atividades
4. ações de retorno

## Cabeçalho do dia

Conteúdo:

- data
- dia da semana
- total do dia
- status
- contexto especial:
  - hoje
  - sábado
  - domingo
  - feriado

## Card de indicadores

Pode conter:

- meta do dia: `08:00`
- diferença para a meta
- quantidade de atividades lançadas

## Tabela de atividades

Colunas:

- início
- fim
- duração
- descrição
- ações

## Ações por linha

- editar
- excluir

## Estilo

- descrição com largura maior
- colunas de hora compactas
- ação destrutiva com confirmação em dialog

---

## Página de Feriados `/feriados`

## Objetivo

Gerenciar os feriados que afetam o destaque visual do sistema.

## Hierarquia

1. título da página
2. card de cadastro
3. tabela de feriados cadastrados

## Card de cadastro

Campos:

- nome do feriado
- data
- tipo
- observação opcional

## Tipos

- nacional
- local
- interno da empresa

## Tabela de listagem

Colunas:

- nome
- data
- tipo
- observação
- ações

## Comportamento

- exclusão com confirmação
- mensagens claras em caso de duplicidade

---

## Componentes Reutilizáveis

## `StatusBadge`

Usado para:

- `Incompleto`
- `Completo`
- `Excedido`

## `DayTypeBadge`

Usado para:

- `Hoje`
- `Sábado`
- `Domingo`
- `Feriado`

## `HourDisplay`

Responsável por padronizar:

- `HH:mm`
- minutos convertidos para horas

## `PageTitle`

Responsável por:

- título
- subtítulo opcional
- ações secundárias

## `EmptyState`

Usado quando:

- não houver dias registrados
- não houver atividades no dia
- não houver feriados cadastrados

---

## Estados Visuais

## Loading

- usar skeleton em cards
- usar linhas skeleton na tabela
- evitar spinner como elemento principal de página inteira

## Empty

Mensagens sugeridas:

- home sem dados: "Nenhuma atividade lançada ainda."
- detalhe vazio: "Esse dia ainda não possui atividades."
- feriados vazio: "Nenhum feriado cadastrado."

## Error

Mensagens devem ser:

- diretas
- não técnicas
- acionáveis quando possível

Exemplo:

- "Não foi possível salvar a atividade. Verifique os horários informados."

---

## Sistema de Cores Sugerido

## Base

- fundo principal: cinza muito claro ou off-white
- superfícies: branco
- bordas: cinza neutro suave
- texto principal: cinza escuro
- texto secundário: cinza médio

## Destaques

- hoje: verde suave
- sábado: amarelo suave
- domingo: vermelho suave
- feriado: laranja suave ou lilás suave
- completo: verde
- incompleto: âmbar
- excedido: azul petróleo ou verde forte

## Observação

Evitar aparência chamativa demais. O sistema é operacional; a cor deve orientar, não competir com o conteúdo.

---

## Tipografia

## Direção

Evitar aparência genérica demais. A tipografia deve ser limpa e funcional, com um pouco de personalidade.

## Sugestão

- títulos: uma fonte com presença sutil
- corpo: fonte altamente legível
- números de horas e totais: peso visual maior e alinhamento consistente

## Tratamento numérico

- usar `tabular-nums` onde possível
- alinhar horários e totais para facilitar comparação visual

---

## Espaçamento e Ritmo

- espaçamento vertical generoso entre seções
- cards com padding confortável
- tabela com altura de linha suficiente para leitura rápida
- evitar compactação excessiva de horários e badges

---

## Comportamento Responsivo

## Desktop

- explorar bem a tabela completa
- formulário e resumo lado a lado

## Tablet

- manter composição com pequenas adaptações
- reduzir colunas secundárias se necessário

## Mobile

- empilhar cards
- manter tabela com scroll horizontal
- preservar ordem de importância:
  - formulário
  - resumo
  - tabela

---

## Briefing Curto Para Stitch

Criar uma interface web para sistema de batida de ponto por atividades com estilo corporativo moderno, claro e organizado. A página inicial deve ter um header com nome do sistema, navegação e data atual; um card principal para registrar atividade com campos de data, hora inicial, hora final e descrição; um card lateral ou abaixo com resumo do dia atual mostrando total trabalhado, diferença para 8 horas e status; e uma tabela central com resumo diário contendo data, horários principais, horas da manhã, horas da tarde, total e status. Destacar visualmente hoje, sábado, domingo e feriados com cores suaves e badges. Criar também uma tela de detalhes do dia com tabela de atividades e uma tela de cadastro de feriados com formulário e listagem. Usar visual limpo, com cards, bordas suaves, boa hierarquia tipográfica, tabela legível e responsividade real para desktop e mobile.

---

## Resultado Esperado

O usuário deve bater o olho e entender:

- onde lançar uma atividade
- quanto já trabalhou hoje
- quais dias estão incompletos ou completos
- quais dias são especiais
- como abrir o detalhe de um dia e gerenciar feriados
