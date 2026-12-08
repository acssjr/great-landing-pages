# Dependências da pipeline

Faça esta verificação antes do briefing. O objetivo é distinguir três situações: skill já disponível, skill pública que pode ser instalada e skill sem origem pública registrada.

## Preflight

1. Confira primeiro o catálogo de skills fornecido pelo ambiente. Se a skill estiver carregável por esse catálogo, considere-a disponível e não a reinstale.
2. Execute `node scripts/check-dependencies.mjs --json` a partir do diretório da skill. O script procura instalações locais e globais nos diretórios usuais de Codex, Agents e Claude.
3. Se catálogo e filesystem divergirem, confirme a existência e leia o `SKILL.md` antes de decidir.
4. Registre quais dependências faltam e quais etapas elas bloqueiam.

Use `LANDING_SKILL_ROOTS` para incluir diretórios adicionais, separados pelo delimitador de caminhos do sistema operacional.

## Registro de origens

| Skill | Uso | Obrigatória | Origem canônica |
|---|---|---:|---|
| `revenue-centric-design` | arquitetura comercial, prova, oferta e CTAs | sim | `heliocosta-dev/revenue-centric-design` |
| `schwartz-copy` | copy persuasiva e diagnóstico Schwartz | sim | não há origem pública registrada nesta pipeline |
| `mobile-first-design` | layout e contratos responsivos | sim | `secondsky/claude-skills` |
| `vercel-react-best-practices` | React e Next.js | sim | `vercel-labs/agent-skills` |
| `web-performance-optimization` | Core Web Vitals e carregamento | sim | `secondsky/claude-skills` |
| `find-animation-opportunities` | seleção de movimentos úteis | sim | `emilkowalski/skills` |
| `animate` | implementação das animações | sim | `emilkowalski/skills` |
| `no-ai-slop` | revisão final da linguagem | não | `petergyang/no-ai-slop` |

## Instalação segura

Quando a solicitação atual autorizar preparar ou executar a pipeline, trate a instalação das dependências públicas necessárias como parte normal da preparação:

1. anuncie concisamente o que está faltando e de qual origem será instalado;
2. prefira `skill-installer`, valide o repositório e o caminho do `SKILL.md` antes de instalar;
3. se o instalador especializado não estiver disponível, use o comando exato emitido pelo preflight;
4. valide o `SKILL.md` instalado e execute novamente o preflight;
5. se rede, autenticação, permissão ou política impedirem a instalação, forneça o repositório e o comando exatos ao usuário.

O modo automático instala somente fontes registradas:

```bash
node scripts/check-dependencies.mjs --install
```

Para incluir também dependências opcionais:

```bash
node scripts/check-dependencies.mjs --install --include-optional
```

## Dependência sem origem registrada

Não procure e não instale um repositório apenas porque ele tem o mesmo nome. Se `schwartz-copy` estiver ausente, informe que a origem canônica não está registrada e peça uma cópia local confiável, um backup ou o endereço correto do repositório. Até isso ser resolvido, interrompa somente a etapa de copy persuasiva e qualquer etapa que dependa dela.

Nunca afirme que aplicou a metodologia de uma skill que não foi carregada.
