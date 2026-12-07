# Clarê — contexto do projeto

App de contas da casa (vencimentos, agenda, lembretes, contas fixas, gastos por categoria, boleto/PIX).
PWA em React + TypeScript + Vite, instalada no iPhone pelo Safari. Custo zero: sem servidor, dados no celular
(IndexedDB no futuro), hospedagem no GitHub Pages (base `/clare/`). Compartilhar com o cônjuge fica para depois.

## Como trabalhar comigo
- Estou aprendendo React com este projeto: vá em passos pequenos e explique os conceitos usados.
- Pergunte antes de sair fazendo. Nada complexo agora: primeiro os layouts, uma tela por vez.
- Por enquanto só o **tema escuro**.
- Respostas curtas, em português.

## Identidade
- Fonte: só Quicksand (300–700). Comfortaa só existe no "l" do logotipo.
- Tema escuro "Ardósia & Azul-céu": cores em `src/styles/tokens.css` (não usar hex soltos nos componentes).
- Símbolo da marca em `src/brand/paths.ts` (vetor original, não editar à mão).

## Telas do desenho (ordem)
01 boas-vindas, 02 como vai usar, 03 convidar, 04 início (feita), 05 contas, 06 agenda,
07 detalhe da conta, 08 nova conta, 09 pessoas, 10 gastos por categoria.
