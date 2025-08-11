# Fitness Pro - Site

Site moderno e responsivo para a academia Fitness Pro, com as seções: Home, Sobre, Planos e preços, Aulas e horários, Área do aluno (login simulado) e Contato (com mapa interativo via Leaflet + OpenStreetMap).

## Como usar

- Abra o arquivo `index.html` no navegador.
- Não é necessário backend. O login é apenas uma simulação feita no navegador (localStorage).

## Tecnologias

- HTML5, CSS3 (Flexbox/Grid), JavaScript
- Google Fonts, Font Awesome
- Leaflet + OpenStreetMap (mapa, sem necessidade de chave)

## Estrutura

- `index.html`: página principal
- `css/styles.css`: estilos globais e responsivos
- `js/script.js`: interações (menu mobile, scroll suave, login simulado, abas, toast, mapa)

## Personalização

- Cores principais definidas em `:root` no CSS (`--color-primary`, `--color-accent`).
- Ajuste textos, imagens (Unsplash) e horários conforme necessidade.