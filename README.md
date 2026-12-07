# Clarê

Contas da casa, sem susto. PWA (React + TypeScript + Vite) instalável no iPhone pelo Safari → Compartilhar → Adicionar à Tela de Início.

- Tema escuro "Ardósia & Azul-céu", fonte Quicksand.
- Dados ficam no próprio celular (sem servidor).

## Rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173/clare/
npm run build    # gera a pasta dist/
```

## Publicar

Cada push na `main` publica em https://vfuster.github.io/clare/ (GitHub Actions → Pages).
Em *Settings → Pages*, a fonte precisa estar em **GitHub Actions**.

## Estrutura

```
src/
  brand/paths.ts      vetores da marca
  styles/tokens.css   cores e medidas do tema
  data/               modelo de conta e dados de exemplo
  lib/                formatação e cálculos do resumo
  components/         peças reutilizáveis (TabBar, BrandIcon)
  screens/Inicio.tsx  tela Início
```
