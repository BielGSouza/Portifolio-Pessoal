# Portfólio Pessoal

Portfólio interativo feito em **React + Vite**, a partir do design no Figma.
Temas claro/escuro, terminal com comandos, cubos 3D da stack, prévias de projetos e linha do tempo.

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a versão de produção em dist/
```

As avaliações ficam no **Supabase** (tabela `avaliacoes`). Copie `.env.example` para `.env.local`
e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` (Supabase → Project Settings → API).
Na hospedagem (Vercel, Netlify…), cadastre essas mesmas duas variáveis de ambiente.

## Onde trocar o conteúdo

Tudo fica em [`src/data/content.js`](src/data/content.js): nome, e-mail, links, projetos, stack, história e textos.

## Interações (das notas de design do Figma)

| # | Efeito | Onde |
|---|--------|------|
| 1 | Brilho caramelo que segue o mouse | `Hero.jsx` |
| 2–3 | Folhas caindo que fogem do cursor (clique para pegar) | `Folhas.jsx` |
| 4 | Parallax das manchas orgânicas | `Hero.jsx` |
| 5 | Cubos 3D com inércia (arraste ou setas do teclado) | `Stack.jsx` |
| 6 | Terminal que digita e aceita comandos (`help`, `sobre`, `projetos`, `stack`, `contato`, `tema`, `limpar`) — aperte `/` para focar | `Terminal.jsx` |
| 7 | Avatar que olha para o cursor e balão com frases | `Hero.jsx` |
| 8 | Rabisco que se desenha e seções que sobem ao entrar na tela | `Rabisco.jsx`, `global.css` |
| 9 | `prefers-reduced-motion`, foco visível, animações pausadas fora da tela | geral |

O contador **"x/5 descobertas"** na barra do topo enche conforme o visitante explora: roda um comando, troca o tema, gira um cubo, abre outro projeto e pega uma folha.
