# AgroSat Alert

Plataforma de alertas climáticos para agricultura familiar brasileira, baseada em dados satelitais gratuitos do programa **Copernicus** (ESA). Antecipa riscos de seca, enchente e praga com 7–14 dias de antecedência.

**Projeto acadêmico** — Global Solution FIAP 2026 · Turma 1TDSOS  
**Autores:** Beatriz Cavalcanti · Andre Koji Horai

🔗 **Deploy:** https://beamcavalcanti.github.io/agrosat-alert

---

## Telas

| Rota | Descrição |
|------|-----------|
| `/` | Landing page com hero, stats e CTAs |
| `/dashboard` | Painel com 8 regiões, filtros e gráfico de risco |
| `/dashboard/regiao/[id]` | Detalhe: métricas, previsão 14d, mapa NDWI, recomendação IA |
| `/sms` | Mockup iPhone com canal de alertas SMS |

## Stack

- **Next.js 14** (App Router, Static Export)
- **TypeScript**
- **Tailwind CSS**
- Fontes: DM Sans + DM Mono (Google Fonts)

---

## Rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador.

---

## Gerar build de produção

```bash
npm run build
```

Os arquivos estáticos são gerados na pasta `/out`.

---

## Deploy no GitHub Pages

### Passo a passo para atualizar o repositório existente

O repositório `https://github.com/beamcavalcanti/agrosat-alert` já existe. Os passos abaixo substituem os arquivos atuais pelo novo build.

**1. Clone o repositório (se ainda não tiver local):**

```bash
git clone https://github.com/beamcavalcanti/agrosat-alert.git
cd agrosat-alert
```

**2. Garanta que está na branch `gh-pages` (crie se não existir):**

```bash
git checkout gh-pages
# Se a branch não existir ainda:
git checkout --orphan gh-pages
git rm -rf .
```

**3. Copie o conteúdo da pasta `/out` para a raiz do repositório clonado:**

No Windows (PowerShell), a partir do diretório do projeto Next.js:

```powershell
Copy-Item -Path "C:\Users\bmcav\Downloads\Agrosat\agrosat-alert\out\*" `
          -Destination "C:\caminho\para\repositório-clonado\" `
          -Recurse -Force
```

**4. Commit e push:**

```bash
git add .
git commit -m "Deploy: AgroSat Alert - Global Solution FIAP 2026"
git push origin gh-pages
```

**5. Configure o GitHub Pages (primeira vez):**
- Vá em `Settings → Pages` no repositório
- Em **Source**, selecione a branch `gh-pages` e pasta `/ (root)`
- Salve — o site estará disponível em alguns minutos em:
  `https://beamcavalcanti.github.io/agrosat-alert`

---

## Regiões monitoradas

Ribeirão Preto (SP) · Bauru (SP) · Campinas (SP) · Ponta Grossa (PR) · Pelotas (RS) · Montes Claros (MG) · Londrina (PR) · Petrolina (PE)
