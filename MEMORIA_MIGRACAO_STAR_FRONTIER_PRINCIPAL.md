# MEMORIA_MIGRACAO_STAR_FRONTIER_PRINCIPAL

> Documento de referência para uma possível integração futura e seletiva entre Survival Frontier Beta e Star Frontier Principal.
>
> **Estado:** documentação criada; nenhuma migração autorizada ou iniciada.
> **Repositório de referência:** `Maleite97/Survival-frontier-Beta`
> **Projeto de destino futuro:** `mateusjauleite-lgtm/Star.frontier`
> **Última atualização:** 2026-12-19

## 1. Objetivo futuro

O repositório **Survival-frontier-Beta** será utilizado como referência para recuperar, estudar e reaproveitar sistemas que poderão ser integrados futuramente ao projeto **Star.frontier** (Principal).

A intenção é realizar uma **integração seletiva**, não uma cópia integral. Nenhuma migração será feita nesta etapa. Este documento registra o que deve ser preservado e investigado para uma retomada futura.

## 2. Sistemas prioritários para aproveitamento

### A. Sistema de personagens

Preservar e investigar:

- Identificação e registro dos personagens.
- Estrutura dos personagens jogáveis.
- Gerenciamento de identidade e estados.
- Dependências e comunicação com outros sistemas.
- Separação entre identidade/IA persistente e corpo físico do personagem.
- Como evitar conflitos entre personagens físicos e a IA Alexia, incluindo criação duplicada, registros concorrentes ou responsabilidades sobrepostas.

Na avaliação futura, mapear os responsáveis pelo ciclo de vida físico dos personagens e os sistemas que apenas consultam ou utilizam seus dados. Não presumir que a implementação atual esteja completa ou livre de problemas.

### B. Sistema de inicialização (Boot)

Preservar e investigar:

- Sequência de inicialização.
- Registro e carregamento dos sistemas.
- Gerenciadores envolvidos.
- Dependências entre sistemas e ordem de execução.
- Responsabilidade de cada etapa e tratamento de falhas.
- Como o Beta organiza sua inicialização e quais características dessa arquitetura podem oferecer uma base mais adequada para o Principal.

A avaliação deverá identificar os arquivos e pontos de entrada reais antes de propor qualquer adaptação.

### C. Núcleos essenciais

Identificar os núcleos necessários aos sistemas de personagens e de inicialização, registrando para cada um:

- Responsabilidades.
- Arquivos e pontos de entrada.
- Dependências internas e externas.
- Relações e comunicação com outros núcleos.
- Estado de implementação e eventuais lacunas.
- Se precisa ser integrado em conjunto com outros núcleos para manter seu funcionamento.

Não considerar um núcleo pronto para migração apenas por existir no repositório. Sua função e suas dependências precisam ser verificadas.

## 3. Núcleo Group — preservar para avaliação

Existe um núcleo denominado **Group**, cujo desenvolvimento não foi finalizado.

Este núcleo deve ser preservado para análise futura. **Não finalizar, substituir, descartar ou remover** como parte desta etapa de documentação.

Na retomada, levantar:

- **O que já foi criado:** arquivos, estruturas, interfaces e comportamentos existentes — ainda a inventariar no código.
- **O que falta:** partes incompletas, não implementadas ou sem validação — ainda a determinar por auditoria.
- **Finalidade original:** esclarecer a função pretendida do Group com base no código, histórico e relações existentes.
- **Dependências:** identificar módulos, serviços, gerenciadores, dados e eventos dos quais depende.
- **Relações com outros núcleos:** verificar possíveis integrações com personagens, inicialização e demais sistemas.

Não presumir a finalidade ou o grau de conclusão do Group sem examinar a implementação e seu histórico.

## 4. Problemas conhecidos no Beta — investigação pendente

Os pontos abaixo são relatos a investigar, não causas confirmadas.

### A. Retorno ao menu principal e reentrada na gameplay

Foi observado um comportamento em que, após entrar na gameplay e retornar ao menu principal, ao entrar novamente na gameplay ela volta a funcionar.

Investigar se há relação com:

- Ciclo de vida de cenas, objetos ou sistemas.
- Inicialização executada apenas parcialmente na primeira entrada.
- Gerenciamento e restauração de estados.
- Registro, liberação ou reutilização de recursos.
- Ordem de inicialização e dependências.

A causa permanece **não identificada**. Não registrar nenhuma dessas hipóteses como diagnóstico confirmado sem evidência.

### B. Erro desconhecido

Também foi relatado um erro ainda não identificado durante o desenvolvimento e a auditoria com a Astra.

- **Estado:** ocorrência relatada; identificação técnica pendente.
- **Causa:** desconhecida.
- **Próxima investigação:** recuperar logs, mensagens, capturas, workflows e contexto de reprodução disponíveis quando o trabalho for retomado.

Não presumir que esse erro seja o mesmo problema de retorno ao menu ou atribuí-lo a um sistema específico sem evidências.

## 5. Motivo da possível migração futura

O projeto **Star.frontier (Principal)** apresenta problemas semelhantes, especialmente em inicialização e gerenciamento de personagens.

Foi observado no Principal que o uso do personagem 2 pela IA Alexia acabou comprometendo a inicialização. Esse comportamento deve ser reavaliado no contexto do código e dos registros disponíveis antes de concluir a causa técnica.

A arquitetura existente no Beta será estudada para avaliar se oferece uma base mais adequada para corrigir esses problemas no Principal. Isso não significa que a arquitetura do Beta deva ser copiada sem alterações: a compatibilidade e as diferenças entre os projetos precisam ser verificadas.

## 6. Regras para a futura migração

1. Não copiar sistemas indiscriminadamente.
2. Comparar primeiro as arquiteturas dos dois projetos.
3. Identificar diferenças, incompatibilidades e responsabilidades sobrepostas.
4. Preservar todas as dependências necessárias aos sistemas selecionados.
5. Evitar duplicidade de gerenciadores, registros e núcleos.
6. Adaptar os sistemas do Beta à arquitetura do Principal quando necessário.
7. Não descartar funcionalidades existentes no Principal sem avaliação prévia.
8. Priorizar estabilidade, ciclo de vida correto e funcionamento integrado.
9. Documentar evidências, riscos, limitações e decisões antes de implementar.
10. Fazer a integração por partes verificáveis, com validação antes de avançar.

## 7. Estado atual e limites desta etapa

**A migração NÃO será realizada agora.**

O usuário decidiu pausar as atividades no Beta após esta documentação. Portanto, nesta etapa:

- Apenas este documento de memória deve ser criado ou atualizado.
- Não modificar sistemas nem implementar correções.
- Não finalizar, substituir ou descartar o núcleo Group.
- Não iniciar transferências ou migrações de arquivos.
- Não alterar a arquitetura dos projetos.
- Não abrir trabalho de integração no Principal.

Este documento deverá ser **atualizado**, e não duplicado, quando novas decisões, descobertas ou evidências forem obtidas.

## 8. Retomada futura — roteiro de auditoria

Quando o usuário autorizar a retomada:

1. Inventariar no Beta os arquivos e fluxos do sistema de personagens.
2. Mapear o Boot, seus pontos de entrada, gerenciadores e ordem real de execução.
3. Identificar os núcleos essenciais e construir o mapa de dependências.
4. Auditar o Group sem completar nem remover sua implementação antes da avaliação.
5. Reproduzir e instrumentar os dois problemas relatados no Beta.
6. Comparar os resultados com os sistemas correspondentes do Principal.
7. Apresentar uma proposta de integração seletiva para decisão do usuário.

**Nenhuma dessas atividades está autorizada por este documento; são apenas etapas propostas para o futuro.**
