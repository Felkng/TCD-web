# IFNMG • AvaliaAtitude — Sistema de Avaliação Atitudinal

Sistema web de avaliação atitudinal e socioemocional voltado ao acompanhamento formativo e não punitivo de estudantes. A visão modelada pela equipe articula quatro pilares:

1. **Avaliação formativa por competências (BNCC)**: registros docentes estruturados com escala 1–5, natureza da observação e chips rápidos de evidência (`EvidenceChip`).
2. **Sistema de Alerta Precoce Multinível (MTSS)**: acompanhamento preventivo em três níveis (`tier1`, `tier2`, `tier3`) cruzando frequência, entregas de tarefas e evolução atitudinal, com prescrição de intervenções pedagógicas (`PedagogicalIntervention`).
3. **Autoavaliação guiada do estudante**: participação ativa do aluno por período letivo (`SelfAssessment` e `SelfAssessmentResponse`).
4. **Mediação transparente com famílias**: protocolo formal de contraditório ético com controle de prazo SLA de 48h (`MediationProtocol`).

---

## Integrantes da Equipe

- **Maicon Leles** (`maiconnpml@gmail.com`)
- **Felipe Ferreira** (`felipersf374@gmail.com`)
- **Ana Kelly** (`aksr2@aluno.ifnmg.edu.br`)
- **Luigi Eliabe** (`luigi.eliabe.as@gmail.com`)

---

## Instruções de Execução

### Pré-requisitos
- **Node.js**: `>= 20.x` (testado com `v25.2.1`)
- **npm**: `>= 10.x` (testado com `11.6.2`)

### Passo a passo

```bash
# 1. Instalar dependências
npm install

# 2. Verificar tipagem TypeScript (sem erros)
npx tsc --noEmit

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

Acesse a página principal em `http://localhost:3000` e a listagem mock de estudantes em `http://localhost:3000/lab/students`.

---

## Árvore de Arquivos Produzidos

```text
.
├── public/
│   ├── uml.png                             # Diagrama de Classes UML exportado em alta resolução
│   └── der.png                             # Diagrama Entidade-Relacionamento (PostgreSQL) em alta resolução
├── src/
│   ├── app/
│   │   ├── globals.css                     # Tokens visuais do IFNMG AvaliaAtitude e diretivas Tailwind
│   │   ├── layout.tsx                      # Layout raiz HTML (pt-BR) envolvendo a aplicação no AppShell
│   │   ├── page.tsx                        # Página inicial com navegação para o laboratório e diagramas
│   │   └── lab/
│   │       └── students/
│   │           └── page.tsx                # Artefato 7: StudentsPage com 4 estados, cleanup cancelled e KPIs
│   ├── components/
│   │   ├── layout/
│   │   │   └── app-shell.tsx               # Casca responsiva (sidebar/topbar desktop e header mobile)
│   │   └── students/
│   │       └── student-card.tsx            # Artefato 6: componente apresentacional semântico e acessível
│   ├── lib/
│   │   └── data/
│   │       ├── students.ts                 # Artefato 4: 15 estudantes fictícios (readonly, LGPD)
│   │       └── index.ts                    # Artefato 5: listStudents e getStudent assíncronos com latência
│   └── types/
│       └── domain.ts                       # Artefato 3: tipos de domínio, literais e ActionResult<T>
├── Diagrama de Classes.pdf                 # Fonte PDF do Diagrama de Classes UML
├── DER.pdf                                 # Fonte PDF do Diagrama Entidade-Relacionamento
├── der.mmd                                 # Definição Mermaid do DER com índices e constraints
├── next.config.ts                          # Configuração do Next.js (App Router)
├── package.json                            # Dependências e scripts de execução/build
├── postcss.config.mjs                      # Pipeline PostCSS (Tailwind + Autoprefixer)
├── tailwind.config.ts                      # Configuração Tailwind com paleta institucional IFNMG
├── tsconfig.json                           # Configuração TypeScript estrita (strict: true)
└── README.md                               # Documentação operacional do marco de produção
```

---

## Decisões de Modelagem por Artefato

### Artefato 1 — Diagrama de Classes (UML)
O modelo é centrado na entidade `Student`, mantendo-se agnóstico de tecnologia e com multiplicidades explícitas nos dois lados de cada associação. Além do núcleo mínimo (`Classroom`, `Teacher`, `AttitudeCategory`, `AttitudeEvaluation`), foram incluídas `Guardian`, `AcademicPeriod`, `EvidenceChip`, `SelfAssessment`, `SelfAssessmentResponse`, `MediationProtocol` e `PedagogicalIntervention` para representar o fluxo pedagógico completo do IFNMG.

Link para visualização direta no draw.io: ![Diagrama de Classes UML](https://drive.google.com/file/d/1LS2w5OTj1V6BYBPXig1EhZIXcVfAvkMa/view?usp=sharing)

![Diagrama de Classes UML](public/uml.png)

### Artefato 2 — Diagrama Entidade-Relacionamento (DER)
Traduz todas as classes e relacionamentos N:N (`classroom_teachers`, `student_guardians`, `evaluation_evidence_chips`) para PostgreSQL:
- **Chaves Primárias**: todas as tabelas usam `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`, evitando exposição sequencial em URLs.
- **Auditoria Temporal**: todas as tabelas possuem `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`; tabelas mutáveis possuem `updated_at TIMESTAMPTZ`.
- **Integridade e Restrições**: `ON DELETE CASCADE` em relações de composição, `UNIQUE` em identificadores naturais (`registration`, `email`, `bncc_code`, `protocol_code`), `CHECK` para enumerações e notas (`1..5` e `1..4`) e índices (`IDX`) nas chaves estrangeiras e colunas de filtragem frequente (`status`, `mtss_tier`, `evaluated_at`, `sla_due_at`, `review_date`).

Link para visualização direta no draw.io: ![Diagrama DER](https://drive.google.com/file/d/19qpZqRfFg_-fcyQUPiYiXq-f8XbTRSc6/view?usp=sharing)

![Diagrama Entidade-Relacionamento](public/der.png)

### Artefato 3 — Tipos em `src/types/domain.ts`
- **`type` como padrão**: adotado para todas as entidades de domínio e uniões de literais (`StudentStatus`, `MtssTier`, `AttitudeScore`, etc.) em vez de `enum`, eliminando emissão de código em runtime e facilitando narrowing.
- **Zero `any` e datas ISO 8601**: timestamps trafegam como `string` ISO 8601 com sufixo `Z`, prontos para serialização entre Server e Client Components.
- **Contrato `ActionResult<T>`**: já exportado como base obrigatória para o tratamento tipado de sucesso/erro das futuras Server Actions.

### Artefato 4 — Dados Mock em `src/lib/data/students.ts`
Exporta `MOCK_STUDENTS: readonly Student[]` com **15 estudantes fictícios** (conformidade com a LGPD), UUIDs v4 válidos, timestamps ISO 8601 com `Z`, coerência exata com o tipo `Student` e cobertura obrigatória dos três status (`active`, `inactive`, `transferred`) e dos três níveis MTSS (`tier1`, `tier2`, `tier3`). O modificador `readonly` impede mutação direta.

### Artefato 5 — Camada de Consultas em `src/lib/data/index.ts`
Implementa `listStudents()` e `getStudent(id)` como funções `async` com latência simulada de `700ms` (dentro da faixa de 500–1000ms) para exercitar o estado de carregamento na interface. Ambas retornam cópias dos objetos (`map` / spread) para preservar imutabilidade, e `getStudent` retorna `null` quando o registro não existe.

### Artefato 6 — Componente `StudentCard`
Componente puramente apresentacional (`"use client"`, zero `useState`, zero `useEffect`, zero fetch interno). Utiliza HTML semântico (`<article>`, `<header>`, `<dl>`, `<dt>`, `<dd>`), `aria-label` na raiz e nos elementos não textuais, status traduzidos para leitura humana (`Ativo`, `Inativo`, `Transferido`) e a identidade visual institucional do IFNMG.

### Artefato 7 — Página `StudentsPage`
Localizada em `src/app/lab/students/page.tsx`, consome `listStudents()` dentro de `useEffect` protegido pela flag `cancelled` no cleanup. Implementa os quatro estados obrigatórios de UX — **carregamento** (`role="status"`), **erro** (`role="alert"`), **vazio** (`role="status"`) e **sucesso** (`key={student.id}`) — sem armazenar estado derivado em `useState` (os KPIs MTSS são calculados diretamente a partir da lista carregada). Controles de laboratório no topo permitem simular imediatamente os estados vazio e erro.

---

## Observações e Limitações Conhecidas

- **Escopo deste marco**: cobre a modelagem de domínio (UML e DER), tipagem TypeScript completa, dados mock de estudantes, consultas assíncronas simuladas e interface de listagem com os 4 estados.
- **Próximas etapas do semestre**:
  - Persistência real em PostgreSQL via Supabase e substituição da camada mock (Capítulos 8 e 9);
  - Conversão de `StudentsPage` para Server Component no App Router (Capítulo 6);
  - Autenticação por perfis (professor, coordenador, estudante, responsável) e políticas de Row Level Security — RLS (Capítulos 10 e 11);
  - Mutações completas via Server Actions utilizando `ActionResult<T>` (Capítulo 14) e deploy em produção (Capítulo 17).
