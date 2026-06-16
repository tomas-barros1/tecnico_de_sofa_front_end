# Escale sua Seleção - Front-end

Interface para escalar seleções da Copa do Mundo com drag and drop.

## Como usar

1. Inicie o back-end (porta 3000)
2. Abra o `index.html` no navegador
3. Selecione a seleção e a formação
4. Arraste os jogadores para o campo ou clique para abrir o modal

## Funcionalidades

- 48 seleções da Copa do Mundo com bandeiras
- 5 formações táticas: 4-3-3, 4-4-2, 3-5-2, 4-2-3-1, 3-4-3
- Drag and drop dos jogadores para o campo
- Filtro por posição (goleiro, zagueiro, lateral, meio-campo, atacante)
- Modal de seleção com validação de posição
- Auto-preenchimento nos slots vazios

## Estrutura

```
index.html    # Estrutura da página
style.css     # Campo, cards, modal, responsivo
script.js     # Lógica: formations, drag, drop, filtros, API
```

## Tecnologias

- HTML5 + CSS3
- jQuery 3.7 (CDN)
