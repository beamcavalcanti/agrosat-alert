# AgroSat Alert

Protótipo funcional de uma plataforma de monitoramento climático para a agricultura familiar brasileira. O projeto explora como indicadores de sensoriamento remoto poderiam ajudar produtores a identificar riscos de seca, excesso de água e estresse das culturas.

[![Next.js](https://img.shields.io/badge/Next.js-14-111827?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![FIAP](https://img.shields.io/badge/FIAP-Global%20Solution-ed145b)](https://www.fiap.com.br/)
[![Demo](https://img.shields.io/badge/demo-online-34d399)](https://beamcavalcanti.github.io/agrosat-alert/)

**[Acessar demonstração](https://beamcavalcanti.github.io/agrosat-alert/)**

> **Transparência dos dados:** esta versão é um protótipo acadêmico. Os indicadores, alertas, previsões e recomendações exibidos são cenários simulados para demonstrar a experiência do produto. Ainda não existe integração em produção com APIs do Copernicus, envio real de SMS ou recomendação automatizada.

## Visão geral

O AgroSat Alert foi concebido para transformar informações climáticas e satelitais complexas em orientações mais acessíveis para pequenos produtores. A interface organiza os cenários por região, cultura e severidade, permitindo explorar rapidamente onde existe maior risco e quais ações poderiam ser avaliadas.

### Problema

Pequenos produtores são especialmente vulneráveis a secas, excesso de água e mudanças rápidas do clima. Embora dados de observação da Terra possam apoiar decisões preventivas, sua leitura costuma exigir conhecimento técnico, infraestrutura e conectividade.

### Solução proposta

O AgroSat Alert demonstra como dados do Sentinel-2 poderiam ser combinados com contexto climático e agrícola para classificar riscos por região. A plataforma traduz a análise em um painel visual, recomendações preventivas e um canal de alertas por SMS pensado para áreas com conectividade limitada.

![Dashboard do AgroSat Alert](docs/agrosat-dashboard.png)

## Conexão com inteligência artificial

A IA é uma **evolução projetada da solução**, apresentada no protótipo por meio de cenários demonstrativos. O fluxo proposto é:

1. Receber bandas espectrais do Sentinel-2 e indicadores derivados, como o NDMI.
2. Combinar os sinais com previsão climática, cultura, localização e histórico regional.
3. Identificar padrões e estimar a severidade do risco agrícola.
4. Converter o resultado em priorização regional, recomendação preventiva e alerta acessível.

Esta versão não possui um modelo treinado em produção. As classificações e recomendações são simuladas para validar a experiência, a aplicabilidade e a comunicação da proposta.

## Quatro insights demonstrativos

1. **Tendência de umidade:** a queda contínua do NDMI pode sinalizar estresse hídrico antes de sintomas visíveis na lavoura.
2. **Priorização regional:** áreas críticas devem receber inspeção e recursos antes das regiões estáveis.
3. **Risco combinado:** baixa umidade associada a temperaturas elevadas aumenta a probabilidade de perdas agrícolas.
4. **Ação antecipada:** alertas preventivos apoiam o planejamento da irrigação e uma resposta mais rápida do produtor.

## Inovação e impacto

O diferencial da proposta está em conectar **sensoriamento remoto, inteligência artificial e comunicação de baixa conectividade**. Além de organizar sinais ambientais, o sistema busca traduzi-los em informação compreensível para a agricultura familiar e prevê o SMS como alternativa de acesso.

O projeto se relaciona principalmente com os seguintes Objetivos de Desenvolvimento Sustentável:

- **ODS 2:** Fome zero e agricultura sustentável.
- **ODS 8:** Trabalho decente e crescimento econômico.
- **ODS 9:** Indústria, inovação e infraestrutura.
- **ODS 13:** Ação contra a mudança global do clima.

## Principais funcionalidades

- Dashboard com **8 regiões demonstrativas** e filtros por nível de risco.
- Detalhamento regional com umidade, temperatura, previsão de 14 dias e histórico.
- Visualizações simuladas de NDMI e risco climático.
- Painel de alertas críticos, de atenção e condições normais.
- Catálogo de culturas, histórico de eventos e informações sobre o Sentinel-2.
- Configurações interativas de regiões, canais e limites de alerta.
- Protótipo do canal SMS pensado para celulares simples e áreas com conectividade limitada.
- Navegação responsiva para desktop, tablet e celular.

## Decisões técnicas

- **Next.js 14 com App Router** para organizar as rotas e gerar páginas estáticas.
- **TypeScript** para tipagem dos cenários, regiões e níveis de severidade.
- **Static Export** para hospedagem simples e de baixo custo no GitHub Pages.
- Dados demonstrativos mantidos no frontend para que o protótipo funcione sem infraestrutura externa.
- Componentes reutilizáveis de navegação e identidade visual consistente entre as telas.
- Estados interativos para filtros, configurações e simulação de atualização.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | Apresentação do problema, proposta e acesso à demonstração |
| `/dashboard` | Visão geral das regiões e filtros de risco |
| `/dashboard/regioes` | Lista das regiões monitoradas no cenário |
| `/dashboard/regiao/[id]` | Métricas, previsão, NDMI e recomendação demonstrativa |
| `/dashboard/mapa` | Mapa visual dos índices simulados |
| `/dashboard/alertas` | Alertas organizados por severidade |
| `/dashboard/culturas` | Culturas contempladas no protótipo |
| `/dashboard/historico` | Histórico climático demonstrativo |
| `/dashboard/satelites` | Referência técnica do Sentinel-2, NDVI e NDMI |
| `/dashboard/config` | Preferências interativas de monitoramento |
| `/dashboard/relatorios` | Exemplos de relatórios planejados |
| `/sms` | Demonstração do canal de alertas por SMS |

## Como executar

Requisitos: Node.js 20 ou superior.

```bash
npm ci
npm run dev
```

Acesse `http://localhost:3000`.

Para validar a versão de produção:

```bash
npm run build
```

O build estático é gerado em `out/`. A branch `source` mantém o código-fonte e a branch `main` contém a versão publicada pelo GitHub Pages.

## Próximas evoluções

- Consumir dados reais do Copernicus Data Space Ecosystem.
- Criar uma API para processamento de indicadores e regras de risco.
- Persistir propriedades, culturas e preferências do produtor.
- Integrar provedores de SMS/WhatsApp com consentimento e rastreabilidade.
- Validar recomendações com especialistas agrícolas antes de qualquer uso real.
- Adicionar testes automatizados e monitoramento do deploy.

## Contexto acadêmico

Projeto desenvolvido para a **Global Solution FIAP 2026**, turma 1TDSOS.

**Autores:** Beatriz Cavalcanti e Andre Koji Horai.

## Referências técnicas

- [ESA — Sentinel-2: fatos e números](https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-2/Facts_and_figures)
- [Copernicus Data Space — missão Sentinel-2](https://dataspace.copernicus.eu/data-collections/copernicus-sentinel-missions/sentinel-2)
- [USGS — Normalized Difference Moisture Index (NDMI)](https://www.usgs.gov/landsat-missions/normalized-difference-moisture-index)

