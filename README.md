# Laboratório Digital — Objetos Virtuais de Aprendizagem para o Curso Técnico em Informática — Objetos Virtuais de Aprendizagem para o Curso Técnico em Informática

Portal índice dos 30 Objetos Virtuais de Aprendizagem (OVAs) desenvolvidos para o Curso
Técnico em Informática Integrado ao Ensino Médio do Instituto Federal do Paraná (IFPR),
Campus Assis Chateaubriand.

**Versão publicada:** https://portal-ovas-informatica-ifpr.vercel.app

## O que é este projeto

Página institucional responsiva que reúne, em um único endereço, os 30 OVAs publicados,
com busca por palavra-chave, filtro por disciplina e links diretos para cada aplicação e
seu repositório no GitHub. Cada OVA é uma micro-aplicação independente, 100% client-side,
com sua própria URL de produção.

## Estrutura do portal

- Cabeçalho institucional com identificação do autor e do curso.
- Barra de busca por título, descrição ou disciplina.
- Filtros por área: Algoritmos, Manutenção de Computadores, Redes, Banco de Dados,
  Sistemas Operacionais, IA/3D e Desenvolvimento/Engenharia de Software.
- 30 cartões com número, título, disciplina, descrição pedagógica, link para o OVA
  publicado e link para o repositório no GitHub.
- Seção de autoria e finalidade educacional.

## Tecnologias

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Lucide React
- 100% client-side, sem backend ou APIs pagas

## Como rodar localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Créditos e licença

- **Autor:** Douglas Barbosa Sousa — Docente EBTT, Instituto Federal do Paraná (IFPR) — Campus Assis Chateaubriand
- **Ano:** 2026
- **Conteúdo:** Creative Commons CC BY-NC-SA 4.0
- **Código:** MIT (ver [LICENSE](LICENSE))
- **Contexto:** RSC III — Resolução CONSUP/IFPR nº 63/2022, item 20-n
