# Great Landing Pages

Skill reutilizável para criar landing pages comerciais em Next.js com uma pipeline que vai do briefing essencial à validação visual local.

O objetivo é adiantar decisões recorrentes sem transformar projetos diferentes no mesmo template. A identidade visual continua sendo definida pela paleta, tipografia, ativos e contexto de cada negócio.

## O que a skill organiza

- briefing curto, sem repetir informações já fornecidas;
- escolha entre preços públicos, modalidades sem preço ou contato único;
- arquitetura comercial orientada por `revenue-centric-design`;
- copy orientada pelos princípios de *Breakthrough Advertising* através de `schwartz-copy`;
- CTAs de WhatsApp com mensagens diferentes conforme a intenção;
- implementação Next.js mobile-first;
- CTA persistente, carrosséis e movimento funcional;
- otimização de SVGs, imagens, fontes e carregamento inicial;
- testes de comportamento, geometria responsiva, acessibilidade e performance;
- preflight das skills dependentes, com origem canônica e instalação quando possível;
- prévia local antes de qualquer commit, push ou deploy.

## Instalação

Instalação global com o CLI de skills:

```bash
npx skills add acssjr/great-landing-pages --skill landing-page-pipeline -g
```

Depois, invoque:

```text
$landing-page-pipeline
```

Exemplo:

```text
Use $landing-page-pipeline para criar uma landing page Next.js para meu serviço.
```

## Dependências da pipeline

A skill coordena conhecimentos especializados que devem estar disponíveis no ambiente:

- `revenue-centric-design` — gate obrigatório antes da arquitetura, das provas, da seção comercial e da distribuição dos CTAs;
- `schwartz-copy` — gate obrigatório antes de qualquer copy persuasiva;
- `no-ai-slop` — revisão final de naturalidade e precisão;
- `mobile-first-design`;
- `vercel-react-best-practices`;
- `web-performance-optimization`;
- `find-animation-opportunities` e `animate`.

Antes do briefing, a pipeline confere as skills disponíveis. Se uma dependência pública conhecida estiver ausente, ela aponta a origem correta e pode instalá-la; se a origem não estiver registrada, informa o bloqueio em vez de adivinhar um repositório ou simular sua aplicação.

## Preflight de dependências

Verificação somente leitura:

```bash
node skills/landing-page-pipeline/scripts/check-dependencies.mjs
node skills/landing-page-pipeline/scripts/check-dependencies.mjs --json
```

Instalação global das dependências públicas obrigatórias que estiverem ausentes:

```bash
node skills/landing-page-pipeline/scripts/check-dependencies.mjs --install
```

Acrescente `--include-optional` para instalar também `no-ai-slop`. A skill `schwartz-copy` não possui origem pública registrada neste projeto; se ela estiver ausente, a pipeline solicitará uma cópia confiável ou o repositório correto em vez de instalar um homônimo.

## Fluxo resumido

1. Auditar o contexto e preservar o que já existe.
2. Coletar somente as lacunas essenciais do briefing.
3. Exigir paleta e confirmar tipografia.
4. Aplicar Revenue-Centric Design à arquitetura comercial.
5. Fazer o diagnóstico Schwartz antes de redigir.
6. Apresentar estratégia e direção visual.
7. Implementar em Next.js, começando pelo mobile.
8. Selecionar e aplicar apenas animações funcionais.
9. Otimizar e medir mídias e fontes.
10. Testar a experiência e servir a build local.
11. Aguardar validação visual antes de commit, push ou deploy.

## Decisões padrão

- WhatsApp provisório: `75981234176`.
- Cada CTA recebe uma mensagem pré-preenchida contextual.
- A paleta precisa ser fornecida antes da criação visual.
- A fonte sempre é perguntada; Plus Jakarta Sans é o fallback.
- Saans é usada apenas quando escolhida e com arquivos disponíveis.
- Informações comerciais, provas, credenciais e dados operacionais nunca são inventados.
- A interface não recebe rótulos como “foto ilustrativa” ou “depoimento ilustrativo”.

## Estrutura

```text
skills/landing-page-pipeline/
├── SKILL.md
├── agents/openai.yaml
├── references/
│   ├── briefing-essencial.md
│   ├── dependencias.md
│   ├── arquitetura-e-copy.md
│   ├── interface-mobile-first.md
│   ├── movimento-e-componentes.md
│   ├── midia-fontes-e-performance.md
│   └── testes-e-entrega.md
└── scripts/
    ├── audit-assets.mjs
    ├── audit-assets.node-check.mjs
    ├── check-dependencies.mjs
    └── check-dependencies.node-check.mjs
```

## Auditor de assets

O script incluído inventaria SVGs, imagens raster, fontes, vídeos e outros arquivos, mostrando quantidade e peso por categoria:

```bash
node skills/landing-page-pipeline/scripts/audit-assets.mjs ./public
node skills/landing-page-pipeline/scripts/audit-assets.mjs ./public --json
```

Teste do auditor:

```bash
node --test skills/landing-page-pipeline/scripts/audit-assets.node-check.mjs
node --test skills/landing-page-pipeline/scripts/check-dependencies.node-check.mjs
```

O relatório mede os arquivos, mas não substitui SVGO, Squoosh nem a comparação visual antes/depois.

## Limite de publicação

A pipeline termina inicialmente na build de produção local. Commit, push e deploy só acontecem depois da validação visual e de um pedido explícito posterior.
