# IFNMG • AvaliaAtitude — Sistema de Avaliação Atitudinal

Sistema web de avaliação atitudinal e socioemocional voltado ao acompanhamento formativo, preventivo e não punitivo de estudantes do Instituto Federal do Norte de Minas Gerais (IFNMG).

---

## Visão Geral e Caso de Uso do Sistema

O **AvaliaAtitude** substitui registros disciplinares isolados e punitivos por um acompanhamento contínuo do desenvolvimento socioemocional e acadêmico dos estudantes. O sistema articula quatro pilares pedagógicos:

1. **Avaliação Formativa por Competências (BNCC)**: registros docentes estruturados com escala `1–5`, natureza da observação (`formative`, `attention`, `neutral`) e chips rápidos de evidência (`EvidenceChip`) alinhados às competências da BNCC.
2. **Sistema de Alerta Precoce Multinível (MTSS)**: acompanhamento preventivo em três níveis (`tier1`, `tier2`, `tier3`) cruzando taxa de frequência, entrega de tarefas e evolução atitudinal, com prescrição de intervenções pedagógicas (`PedagogicalIntervention`).
3. **Autoavaliação Guiada do Estudante**: participação ativa do aluno por período letivo (`SelfAssessment` e `SelfAssessmentResponse` em escala `1–4`), promovendo autorregulação e protagonismo.
4. **Mediação Transparente com Famílias**: protocolo formal de contraditório ético e diálogo com responsáveis (`MediationProtocol`), com controle de prazo SLA de 48h para retificação de registros ou agendamento de reuniões.

### Perfis e Fluxo Ponta a Ponta

- **Docentes**: registram observações atitudinais rápidas por turma/período letivo e acompanham indicadores de engajamento.
- **Coordenação Pedagógica**: monitora o painel de estudantes por nível MTSS, identifica sinais precoces de evasão ou queda de rendimento e coordena intervenções e mediações.
- **Estudantes**: respondem às autoavaliações periódicas e acompanham seu próprio progresso formativo.
- **Responsáveis**: recebem transparência sobre o acompanhamento e podem acionar protocolos de mediação quando necessário.

---

## Stack Tecnológica

| Camada | Tecnologias |
| --- | --- |
| **Framework & UI** | Next.js 15 (App Router, Server & Client Components), React 19, TypeScript 5.7 (`strict: true`) |
| **Estilização & Tema** | Tailwind CSS 3.4, CSS Custom Properties semânticas (`globals.css`), modo claro/escuro com script anti-FOUC e `ThemeToggle`, componentes acessíveis (`Button`, `TextField`, `cn`) |
| **Banco de Dados & Backend** | PostgreSQL via Supabase CLI local (`supabase`), `@supabase/supabase-js`, `@supabase/ssr`, `server-only`, geração de tipos (`src/types/database.types.ts`) |
| **Testes & Qualidade** | Vitest 5, React Testing Library, `jsdom`, `@testing-library/jest-dom` |

---

## Funcionalidades Atuais e Guia de Uso

### Rotas Disponíveis

- **`/`**: redireciona automaticamente para `/students`.
- **`/students`**: Server Component que consulta o PostgreSQL (`listStudents`) e exibe a listagem de estudantes ordenada por nome, com matrícula e badge semântico de status (`Ativo`, `Inativo`, `Transferido`), além de estados dedicados de carregamento (`loading.tsx`), erro (`error.tsx`) e lista vazia.
- **`/students/[studentId]`**: ficha detalhada do estudante (`getStudent`) com identificador, matrícula, estado da matrícula, nível de acompanhamento MTSS, frequência (`%`), entregas de tarefas (`%`), turma e datas de cadastro/atualização. Parâmetros UUID inválidos ou inexistentes renderizam a página `not-found.tsx` (404).
- **`/lab/students`**: rota legada mantida com redirecionamento para `/students`.

### Níveis MTSS e Status de Matrícula

- **Níveis MTSS**:
  - `tier1` — **Nível 1 (Universal)**
  - `tier2` — **Nível 2 (Apoio Focal)**
  - `tier3` — **Nível 3 (Intensivo)**
- **Status de Matrícula**:
  - `active` — **Ativo**
  - `inactive` — **Inativo**
  - `transferred` — **Transferido**

### Tema Claro e Escuro

O cabeçalho (desktop e mobile) inclui o botão `ThemeToggle`, que alterna entre tema claro e escuro, persiste a preferência em `localStorage` (`avalia-atitude-theme`) e respeita `prefers-color-scheme` na primeira visita sem flash de conteúdo não estilizado (anti-FOUC em `src/app/layout.tsx`).

---

## Executando Localmente

### Pré-requisitos

- **Node.js**: `>= 20.x`
- **npm**: `>= 10.x`
- **Docker**: necessário para executar o PostgreSQL local via Supabase CLI

### Passo a passo

```bash
# 1. Clonar o repositório e instalar dependências
npm install

# 2. Iniciar o Supabase local (sobe o PostgreSQL, aplica migrations e carrega o seed.sql)
npx supabase start

# 3. Verificar as credenciais locais geradas pelo Supabase
npx supabase status
```

Copie o arquivo [`.env.example`](.env.example) para `.env.local` (ou `.env`) e preencha com a URL e a chave pública exibidas por `npx supabase status`:

```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<sua-publishable-key-local>
```

Em seguida, inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse `http://localhost:3000` (redireciona para `http://localhost:3000/students`).

> **Dica**: para reiniciar o banco local do zero com os 15 estudantes fictícios de [`supabase/seed.sql`](supabase/seed.sql), execute `npx supabase db reset`. Para atualizar os tipos TypeScript do banco após alterações de schema, execute `npm run types`.

### Verificação e Testes

```bash
# Executar suíte de testes unitários e de componentes (Vitest)
npm test

# Verificar tipagem TypeScript
npm run type-check

# Gerar build de produção
npm run build
```

---

## Scripts Disponíveis

| Script | Comando | Descrição |
| --- | --- | --- |
| `dev` | `next dev` | Inicia o servidor de desenvolvimento Next.js |
| `build` | `next build` | Gera o build de produção |
| `start` | `next start` | Inicia o servidor de produção após o build |
| `lint` | `next lint` | Executa a verificação de lint do Next.js |
| `type-check` | `tsc --noEmit` | Valida a tipagem TypeScript sem emitir arquivos |
| `types` | `supabase gen types typescript --local > src/types/database.types.ts` | Gera tipos TypeScript a partir do banco Supabase local |
| `test` | `vitest run` | Executa todos os testes uma vez |
| `test:watch` | `vitest` | Executa os testes em modo watch |

---

## Estrutura do Projeto

```text
.
├── public/
│   ├── der.png                                   # Diagrama Entidade-Relacionamento (PostgreSQL)
│   └── uml.png                                   # Diagrama de Classes UML
├── src/
│   ├── app/
│   │   ├── globals.css                           # Tokens semânticos (light/dark) e diretivas Tailwind
│   │   ├── layout.tsx                            # Layout raiz (pt-BR), script anti-FOUC e AppShell
│   │   ├── not-found.tsx                         # Página 404 customizada
│   │   ├── page.tsx                              # Redirecionamento de / para /students
│   │   ├── lab/students/page.tsx                 # Redirecionamento legado para /students
│   │   └── students/
│   │       ├── [studentId]/
│   │       │   ├── layout.tsx                    # Layout de detalhe com botão de retorno
│   │       │   └── page.tsx                      # Ficha detalhada do estudante
│   │       ├── error.tsx                         # Boundary de erro da listagem
│   │       ├── layout.tsx                        # Cabeçalho da seção de estudantes
│   │       ├── loading.tsx                       # Estado de carregamento (skeleton)
│   │       └── page.tsx                          # Listagem de estudantes (Server Component)
│   ├── components/
│   │   ├── layout/app-shell.tsx                  # Casca responsiva com marca IFNMG e navegação
│   │   ├── students/student-card.tsx             # Cartão apresentacional de estudante
│   │   ├── theme/theme-toggle.tsx                # Alternador de tema claro/escuro
│   │   └── ui/                                   # Componentes base tipados (Button, TextField)
│   ├── lib/
│   │   ├── data/
│   │   │   ├── index.ts                          # Consultas assíncronas listStudents e getStudent
│   │   │   └── students.ts                       # 15 estudantes fictícios (LGPD) usados no seed/testes
│   │   ├── db/schema.test.ts                     # Testes de contrato do schema e seed SQL
│   │   ├── format/student.ts                     # Rótulos MTSS/status e formatação de datas
│   │   ├── supabase/                             # Clientes Supabase (server.ts e client.ts)
│   │   └── utils/cn.ts                           # Helper de composição de classes CSS
│   ├── test/setup.ts                             # Configuração global do Vitest + Testing Library
│   └── types/
│       ├── database.types.ts                     # Tipos gerados do schema PostgreSQL/Supabase
│       └── domain.ts                             # Tipos de domínio, uniões literais e ActionResult<T>
├── supabase/
│   ├── config.jsonc                              # Configuração do projeto Supabase local
│   ├── migrations/
│   │   └── 20261211141656_initial_schema.sql     # Schema inicial da tabela public.students
│   └── seed.sql                                  # Carga inicial com 15 estudantes fictícios
├── .env.example                                  # Modelo de variáveis de ambiente públicas
├── next.config.ts                                # Configuração do Next.js
├── package.json                                  # Dependências e scripts
├── tailwind.config.ts                            # Configuração Tailwind com tokens semânticos
├── tsconfig.json                                 # Configuração TypeScript estrita
└── vitest.config.ts                              # Configuração do Vitest
```

---

## Modelagem de Domínio e Banco de Dados

### Diagrama de Classes (UML)

O modelo é centrado na entidade `Student`, com multiplicidades explícitas e entidades para o fluxo pedagógico completo (`Classroom`, `Teacher`, `AttitudeCategory`, `AttitudeEvaluation`, `Guardian`, `AcademicPeriod`, `EvidenceChip`, `SelfAssessment`, `SelfAssessmentResponse`, `MediationProtocol` e `PedagogicalIntervention`).

- Visualização no draw.io: https://drive.google.com/file/d/1LS2w5OTj1V6BYBPXig1EhZIXcVfAvkMa/view?usp=sharing
- Fonte PDF no repositório: `Diagrama de Classes.pdf`

![Diagrama de Classes UML](public/uml.png)

### Diagrama Entidade-Relacionamento (DER)

Traduz as classes e relacionamentos N:N (`classroom_teachers`, `student_guardians`, `evaluation_evidence_chips`) para PostgreSQL com chaves primárias `UUID` (`gen_random_uuid()`), auditoria temporal (`created_at`, `updated_at`), integridade referencial e índices nas colunas de filtragem frequente.

- Visualização no draw.io: https://drive.google.com/file/d/19qpZqRfFg_-fcyQUPiYiXq-f8XbTRSc6/view?usp=sharing
- Fonte PDF no repositório: `DER.pdf`

![Diagrama Entidade-Relacionamento](public/der.png)

### Tipos e Persistência Atual

- **Domínio (`src/types/domain.ts`)**: utiliza `type` e uniões literais (`StudentStatus`, `MtssTier`, `AttitudeScore`, etc.) sem `any`, datas em ISO 8601 (`string`) e o contrato `ActionResult<T>` para Server Actions.
- **PostgreSQL (`supabase/migrations/20261211141656_initial_schema.sql`)**: define a tabela `public.students` com extensão `pgcrypto`, restrições `UNIQUE` (`registration`) e `CHECK` (`status`, `mtss_tier`, `attendance_rate`, `task_completion_rate`), além de índices em `status`, `mtss_tier` e `classroom_id`.
- **Dados de Teste (`supabase/seed.sql`)**: popula 15 estudantes fictícios em conformidade com a LGPD, cobrindo todos os status e níveis MTSS.

---

## Equipe

- **Maicon Leles** (`maiconnpml@gmail.com`)
- **Felipe Ferreira** (`felipersf374@gmail.com`)
- **Ana Kelly** (`aksr2@aluno.ifnmg.edu.br`)
- **Luigi Eliabe** (`luigi.eliabe.as@gmail.com`)

---

## Próximas Etapas (Roadmap)

- Autenticação e controle de acesso por perfis (docente, coordenação pedagógica, estudante e responsável).
- Políticas de Row Level Security (RLS) no PostgreSQL/Supabase.
- Mutações completas via Server Actions utilizando `ActionResult<T>`.
- Implementação dos módulos futuros: **Clima Escolar (BNCC)**, **Prontuário Atitudinal** e **Mediação com Famílias (SLA 48h)**.
- Deploy em produção.
