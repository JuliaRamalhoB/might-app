# MighT — Potencial & Carreiras (MVP)

MVP mobile-first do Desafio MighT (Epic AI Recruiting Hackathon, 26/11/2026).
Jornada completa: **Self MighT → Manda/Pede MighT → All MighT → MighT Card → Pessoas como tu → Funções ideais**.

## Ver online
Abre o link do GitHub Pages do repositório (Settings → Pages → branch `main`, pasta `/root`).

- `index.html` — começar do zero
- `index.html#demo` — perfil fictício já desbloqueado (ver tudo em 10 segundos)

## Correr localmente
```
node serve.js
```
Abre http://localhost:5173 (no browser, modo telemóvel com F12).

## Como funciona (tudo simulado no browser, dados fictícios)
- **Desbloqueio:** 3 MighTs aceites
- **Peso:** contagem ÷ total na dimensão
- **Semelhança:** % de peso sobreposto entre duas pessoas
- **Tagline e funções:** regras explicáveis (tabelas `PH` e `ROLES` no `index.html`)
- Botão **DEMO +3** simula 3 MighTs recebidos da sala

## Extras
- **Mercadinho** — moedas por conexões (mandar MighT +10, aceitar +15, pedir +5, ganhar Snake +25). Skins premium compram-se com moedas.
- **Duelo Snake** — 2 pessoas no mesmo telemóvel (frente a frente, ou setas vs. WASD no PC) ou contra uma conexão simulada. No fim: "Mandar um MighT" ao adversário.
- **Coach MighT** — bot (regras explicáveis, sem servidor) que encontra pessoas com hobbies/livros/filmes em comum, compara como te vês vs. como te veem, e sugere o emprego ideal.
