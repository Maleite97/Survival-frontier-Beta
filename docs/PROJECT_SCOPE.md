# Escopo inicial do projeto

## Objetivo

Construir, de forma incremental, uma experiência de RP integrada a um mundo terrestre 3D.

## Mundo

A direção desejada é um globo terrestre completo. A renderização detalhada deve priorizar a área em que o jogador está, permitindo estudar carregamento progressivo de regiões sem exigir que toda a superfície esteja detalhada ao mesmo tempo.

## Organização

A estrutura atual é somente um ponto de partida:

- `src/main.js`: entrada da aplicação.
- `src/world/`: futuro domínio do mundo e carregamento de regiões.
- `src/character/`: futuro domínio dos personagens.
- `src/rp/`: futuro domínio das mecânicas de interpretação.
- `src/core/`: infraestrutura compartilhada, a definir conforme a necessidade.

Não criar sistemas vazios apenas para preencher pastas. Cada módulo será introduzido quando houver uma responsabilidade concreta.

## Limites

- Este projeto é independente dos repositórios Star Frontier existentes.
- Nenhum código, asset ou sistema do ZIP de referência será importado automaticamente.
- A arquitetura permanece aberta a experimentação e validação conjunta.
