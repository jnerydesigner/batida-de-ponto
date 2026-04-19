# Plano de Execução

## Objetivo

Construir um sistema de batidas de ponto por atividades com:

- frontend em React + Vite
- navegação com React Router
- cache, listagem e mutações com React Query
- componentes base com shadcn/ui
- estilização com Tailwind CSS
- backend em NestJS
- persistência com Prisma + SQLite

O MVP deve permitir:

- registrar atividades com data, hora inicial, hora final e descrição
- consolidar os registros por dia
- calcular o total diário automaticamente
- destacar hoje, sábado, domingo e feriados cadastrados
- abrir a visão detalhada de um dia
- cadastrar, listar e excluir feriados

---

## Escopo do MVP

### Incluído

- cadastro de atividades
- edição e exclusão de atividade
- tela principal com resumo diário
- tela de detalhes por dia
- tela de feriados
- regras de validação de negócio
- API local REST
- banco SQLite com Prisma
- feedback visual de carregamento, sucesso e erro

### Fora do MVP

- autenticação
- multiempresa
- fechamento mensal
- exportação PDF/Excel
- controle de aprovação
- sincronização remota

---

## Arquitetura Proposta

## Frontend

Responsabilidades:

- renderizar layout principal
- gerenciar rotas da aplicação
- exibir formulários e tabelas
- consumir a API local
- invalidar e refazer queries após mutações
- refletir status visuais do dia

Stack:

- React
- Vite
- TypeScript
- React Router
- TanStack Query
- Tailwind CSS
- shadcn/ui
- opcional: Zod + React Hook Form para formulários

## Backend

Responsabilidades:

- expor API REST
- validar regras de negócio
- consultar e persistir dados via Prisma
- consolidar relatórios diários
- impedir sobreposição de horários

Stack:

- NestJS
- Prisma ORM
- SQLite
- class-validator ou Zod no boundary da API

## Banco

Persistência local com SQLite para:

- atividades
- feriados
- estrutura pronta para evolução futura

---

## Estrutura de Pastas Sugerida

```text
/
  frontend/
    src/
      app/
      components/
      features/
        time-tracking/
        holidays/
      hooks/
      layouts/
      lib/
      pages/
      router/
      services/
      types/
  backend/
    prisma/
      schema.prisma
      migrations/
    src/
      app.module.ts
      main.ts
      modules/
        activities/
        holidays/
        reports/
      database/
      shared/
```

---

## Modelagem de Dados

## Tabela `activities`

- `id`
- `date` no formato ISO `YYYY-MM-DD`
- `startTime` no formato `HH:mm`
- `endTime` no formato `HH:mm`
- `description`
- `durationMinutes`
- `createdAt`
- `updatedAt`

## Tabela `holidays`

- `id`
- `name`
- `date` no formato ISO `YYYY-MM-DD`
- `type` com valores `national | local | company`
- `description` opcional
- `createdAt`
- `updatedAt`

## Observações de modelagem

- `durationMinutes` pode ser persistido por conveniência e também recalculado no backend antes de salvar
- o dia deve ser sempre derivado de `date`, sem permitir atividade cruzando meia-noite
- `daily_summary` não é necessária no MVP; o resumo pode ser calculado sob demanda

---

## Regras de Negócio

## Atividades

- `description` obrigatória
- `startTime` obrigatória
- `endTime` obrigatória
- `endTime` deve ser maior que `startTime`
- a atividade deve pertencer a um único dia
- não permitir sobreposição de horários na mesma data
- permitir lançamento retroativo editando a data

## Totalização diária

- somar todas as atividades do dia
- meta padrão do MVP: `8h`
- status:
  - `INCOMPLETE` quando total < 480 minutos
  - `COMPLETE` quando total = 480 minutos
  - `EXCEEDED` quando total > 480 minutos

## Feriados

- não permitir dois registros com mesma data e mesmo nome
- destacar o dia na tela principal e na tela de detalhes
- diferenciar visualmente feriado de sábado e domingo

---

## API Prevista

## Atividades

- `POST /activities`
- `GET /activities/day/:date`
- `PUT /activities/:id`
- `DELETE /activities/:id`

## Relatórios

- `GET /reports/daily-summary`
- `GET /reports/day-details/:date`

## Feriados

- `POST /holidays`
- `GET /holidays`
- `DELETE /holidays/:id`
- opcional no MVP: `PUT /holidays/:id`

---

## Contratos de Resposta Sugeridos

## `GET /reports/daily-summary`

Cada item do array:

```json
{
  "date": "2026-04-02",
  "weekdayLabel": "quinta-feira",
  "firstEntry": "08:00",
  "firstExit": "12:00",
  "secondEntry": "13:00",
  "secondExit": "17:00",
  "morningMinutes": 240,
  "afternoonMinutes": 240,
  "totalMinutes": 480,
  "status": "COMPLETE",
  "isToday": true,
  "isSaturday": false,
  "isSunday": false,
  "isHoliday": false,
  "holidayName": null
}
```

## `GET /reports/day-details/:date`

```json
{
  "date": "2026-04-02",
  "weekdayLabel": "quinta-feira",
  "totalMinutes": 510,
  "goalMinutes": 480,
  "differenceMinutes": 30,
  "status": "EXCEEDED",
  "isToday": true,
  "isSaturday": false,
  "isSunday": false,
  "isHoliday": false,
  "holidayName": null,
  "activities": [
    {
      "id": 1,
      "startTime": "08:00",
      "endTime": "12:00",
      "durationMinutes": 240,
      "description": "Atendimento de demandas"
    }
  ]
}
```

---

## Estratégia React Query

## Queries

- `useDailySummary()`
- `useDayDetails(date)`
- `useHolidays()`

## Mutations

- `useCreateActivity()`
- `useUpdateActivity()`
- `useDeleteActivity()`
- `useCreateHoliday()`
- `useDeleteHoliday()`

## Invalidações

Após criar, editar ou excluir atividade:

- invalidar `daily-summary`
- invalidar `day-details`, chave do dia afetado

Após criar ou excluir feriado:

- invalidar `holidays`
- invalidar `daily-summary`
- invalidar `day-details` do dia afetado, se estiver em cache

---

## Backlog em Tarefas Menores

## Épico 1. Fundação do monorepo

### Objetivo

Preparar as bases técnicas para frontend e backend evoluírem em paralelo.

### Tarefas

1. criar estrutura raiz com pastas `frontend/` e `backend/`
2. iniciar projeto frontend com Vite + React + TypeScript
3. iniciar projeto backend com NestJS
4. configurar scripts raiz para subir frontend e backend
5. padronizar `.editorconfig`, `.gitignore` e variáveis de ambiente
6. documentar setup local inicial no `README.md`

### Critério de pronto

- ambos os projetos iniciam localmente sem erro
- existe organização mínima de pastas

---

## Épico 2. Base visual do frontend

### Objetivo

Preparar o shell visual e os blocos reutilizáveis.

### Tarefas

1. instalar e configurar Tailwind CSS
2. instalar e configurar shadcn/ui
3. instalar React Router
4. instalar TanStack Query
5. configurar provider do Query Client
6. criar layout `AppLayout` com `Header`, `MainContent` e `Footer`
7. criar rotas:
   - `/`
   - `/dia/:date`
   - `/feriados`
8. criar sistema base de tokens visuais:
   - cores
   - badges
   - estados de tabela
9. criar utilitários compartilhados:
   - formatadores de data
   - formatadores de hora
   - conversão de minutos para `HH:mm`

### Critério de pronto

- navegação funcional
- layout base renderizado
- providers e libs configurados

---

## Épico 3. Banco e Prisma

### Objetivo

Estruturar persistência local e camada de acesso a dados.

### Tarefas

1. instalar Prisma no backend
2. configurar datasource SQLite
3. criar `schema.prisma`
4. modelar `Activity`
5. modelar `Holiday`
6. gerar primeira migration
7. gerar Prisma Client
8. criar módulo compartilhado de acesso ao Prisma no NestJS
9. criar seed opcional para desenvolvimento

### Critério de pronto

- banco criado
- migration aplicada
- Prisma Client funcionando dentro do NestJS

---

## Épico 4. Módulo de atividades no backend

### Objetivo

Permitir cadastro, edição, remoção e listagem de atividades por dia.

### Tarefas

1. criar módulo `activities`
2. criar DTO de criação
3. criar DTO de edição
4. validar `description`, `date`, `startTime`, `endTime`
5. implementar cálculo de `durationMinutes`
6. implementar regra `endTime > startTime`
7. implementar verificação de sobreposição no mesmo dia
8. implementar `POST /activities`
9. implementar `GET /activities/day/:date`
10. implementar `PUT /activities/:id`
11. implementar `DELETE /activities/:id`
12. criar testes de serviço cobrindo conflitos de horário

### Critério de pronto

- API rejeita horários inválidos e sobrepostos
- CRUD mínimo de atividades funcional

---

## Épico 5. Módulo de feriados no backend

### Objetivo

Persistir e expor os feriados usados no destaque visual.

### Tarefas

1. criar módulo `holidays`
2. criar DTO de criação
3. validar `name`, `date` e `type`
4. criar enum de tipos de feriado
5. implementar unicidade adequada
6. implementar `POST /holidays`
7. implementar `GET /holidays`
8. implementar `DELETE /holidays/:id`
9. criar testes para duplicidade

### Critério de pronto

- cadastro e exclusão de feriados funcionam
- duplicidade inválida é bloqueada

---

## Épico 6. Módulo de relatórios no backend

### Objetivo

Consolidar dados diários para a home e fornecer detalhe por data.

### Tarefas

1. criar módulo `reports`
2. implementar agregação diária a partir de `activities`
3. calcular:
   - `firstEntry`
   - `firstExit`
   - `secondEntry`
   - `secondExit`
   - `morningMinutes`
   - `afternoonMinutes`
   - `totalMinutes`
4. classificar `INCOMPLETE`, `COMPLETE`, `EXCEEDED`
5. enriquecer resposta com flags:
   - `isToday`
   - `isSaturday`
   - `isSunday`
   - `isHoliday`
6. integrar feriados no resumo
7. implementar `GET /reports/daily-summary`
8. implementar `GET /reports/day-details/:date`
9. criar testes cobrindo múltiplas atividades no mesmo dia

### Critério de pronto

- home recebe dados já consolidados
- tela de detalhes recebe atividades e total do dia

---

## Épico 7. Serviços HTTP do frontend

### Objetivo

Centralizar chamadas da API local.

### Tarefas

1. definir cliente HTTP base
2. criar serviço de atividades
3. criar serviço de relatórios
4. criar serviço de feriados
5. tipar requests e responses
6. criar chaves padronizadas do React Query

### Critério de pronto

- frontend consome backend por serviços tipados

---

## Épico 8. Tela principal

### Objetivo

Entregar a página `/` com formulário, resumo do dia e tabela diária.

### Tarefas

1. criar página `HomePage`
2. criar `ActivityFormCard`
3. preencher data atual por padrão
4. permitir edição da data
5. validar campos no formulário
6. integrar `useCreateActivity`
7. exibir toast de sucesso e erro
8. criar `TodaySummaryCard`
9. consumir resumo do dia atual
10. exibir total trabalhado, diferença para 8h e status
11. criar `DailySummaryTable`
12. listar dias via `useDailySummary`
13. destacar hoje, sábado, domingo e feriado
14. criar link da linha para `/dia/:date`
15. tratar estados:
   - carregando
   - vazio
   - erro

### Critério de pronto

- é possível cadastrar uma atividade e vê-la refletida na tela principal

---

## Épico 9. Tela de detalhes do dia

### Objetivo

Exibir composição completa de um dia e permitir manutenção das atividades.

### Tarefas

1. criar página `DayDetailsPage`
2. capturar `date` da rota
3. integrar `useDayDetails(date)`
4. criar cabeçalho do dia com:
   - data
   - dia da semana
   - total
   - status
5. criar tabela de atividades do dia
6. exibir início, fim, duração e descrição
7. adicionar ação de excluir atividade
8. adicionar ação de editar atividade
9. criar dialog de edição
10. recalcular e invalidar queries após alteração
11. criar botão de voltar ao resumo

### Critério de pronto

- usuário entende claramente como o total diário foi composto

---

## Épico 10. Tela de feriados

### Objetivo

Permitir cadastro e manutenção dos feriados próprios.

### Tarefas

1. criar página `HolidaysPage`
2. criar `HolidayFormCard`
3. criar select de tipo:
   - nacional
   - local
   - interno da empresa
4. validar nome e data
5. integrar `useCreateHoliday`
6. criar `HolidayListTable`
7. integrar `useHolidays`
8. adicionar exclusão com confirmação
9. invalidar dados que dependem de feriado

### Critério de pronto

- feriados podem ser cadastrados e passam a influenciar a home

---

## Épico 11. Refinamento visual e UX

### Objetivo

Dar legibilidade, consistência e boa experiência de uso.

### Tarefas

1. criar badges de status
2. criar badges de tipo de dia
3. ajustar cores de destaque
4. melhorar hierarquia visual da home
5. garantir responsividade mobile e desktop
6. criar skeletons para carregamento
7. criar estados vazios amigáveis
8. revisar contraste e acessibilidade
9. revisar textos de erro e sucesso

### Critério de pronto

- fluxo fica claro mesmo sem treinamento
- tabela e cards ficam legíveis em telas menores

---

## Épico 12. Qualidade e entrega

### Objetivo

Fechar o MVP com segurança mínima para uso local.

### Tarefas

1. revisar tipagem compartilhada entre frontend e backend
2. revisar tratamento de erros da API
3. adicionar testes críticos no backend
4. validar fluxo manual completo:
   - criar atividade
   - editar atividade
   - excluir atividade
   - abrir detalhes
   - cadastrar feriado
   - refletir destaque visual
5. revisar scripts de build
6. documentar setup e execução local

### Critério de pronto

- build frontend e backend passam
- fluxo principal do MVP foi validado manualmente

---

## Ordem de Execução Recomendada

1. fundação do projeto
2. base visual do frontend
3. Prisma + SQLite
4. módulo de atividades no backend
5. módulo de feriados no backend
6. módulo de relatórios no backend
7. serviços HTTP do frontend
8. tela principal
9. tela de detalhes
10. tela de feriados
11. refinamento visual e UX
12. testes, documentação e fechamento

---

## Dependências Entre Etapas

- frontend depende da definição mínima da API para avançar com segurança
- tela principal depende de `reports/daily-summary`
- tela de detalhes depende de `reports/day-details/:date`
- destaques de feriado dependem de integração entre `reports` e `holidays`
- edição de atividade depende de endpoint `PUT /activities/:id`

---

## Definição de Pronto por Tela

## Home `/`

- formulário salva atividade válida
- horário inválido é bloqueado
- sobreposição é bloqueada
- resumo diário é atualizado após mutation
- tabela lista os dias corretamente
- linha navega para o detalhe

## Detalhe `/dia/:date`

- lista completa das atividades do dia
- total do dia bate com o consolidado
- edição e exclusão refletem no resumo

## Feriados `/feriados`

- cadastro funciona
- duplicidade inválida é rejeitada
- exclusão funciona
- home reflete o feriado cadastrado

---

## Critérios de Aceitação do MVP

O MVP estará pronto quando:

- o usuário conseguir registrar uma atividade com início, fim e descrição
- a data vier preenchida automaticamente
- o sistema somar corretamente todas as atividades do dia
- a tela principal exibir o resumo diário em formato tabular
- cada linha do resumo abrir uma tela de detalhes
- sábado, domingo, hoje e feriado estiverem destacados visualmente
- existir uma tela de cadastro de feriados próprios
- os dados estiverem persistidos em SQLite via Prisma
- a listagem principal usar React Query
- o backend estiver implementado em NestJS

---

## Riscos e Pontos de Atenção

- resumir apenas dois períodos na tabela principal exige regra clara quando houver mais de duas atividades
- SQLite local é simples e suficiente para MVP, mas não cobre concorrência real
- destacar feriados corretamente depende de padronização de timezone e formato de data
- edição de atividade precisa reaplicar a verificação de conflito ignorando o próprio registro editado

---

## Decisões Técnicas Recomendadas

- usar `YYYY-MM-DD` como formato padrão de data em API e banco
- usar `HH:mm` como formato de hora na borda da API
- centralizar regras de cálculo de duração e conflito no backend
- manter o frontend sem lógica crítica de negócio, apenas com validações de usabilidade
- calcular relatório diário no backend, não no cliente

---

## Próximo Passo Sugerido

Começar pela fase de fundação e já criar o esqueleto completo de `frontend` e `backend`, porque isso destrava desenvolvimento paralelo entre interface, API e banco.
