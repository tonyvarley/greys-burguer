# Grey's Burguer — site/cardápio premium

HTML + CSS + JS puro, sem build. GSAP + ScrollTrigger e Lenis via CDN
(o site funciona mesmo se o CDN falhar, só perde as animações).

## Estrutura
- `index.html` — página única
- `css/style.css` — visual (variáveis da paleta no `:root`)
- `js/data.js` — cardápio: 28 itens, preços, descrições, destaques e cores
- `js/main.js` — loader, animações, detalhe com `#item`, pedido e WhatsApp
- `assets/` — logo e imagens (ver `IMAGENS.md`)

## Abrir local
Sirva a pasta (abrir o arquivo direto também funciona):
`python3 -m http.server 8000` e acesse `http://localhost:8000`.

## Publicar de graça
- **Netlify / Vercel:** arraste a pasta inteira para o painel de deploy.
- **GitHub Pages:** suba a pasta num repositório e ative Pages na branch principal.

## Editar
- Preço/item novo: mexa só em `js/data.js`.
- WhatsApp, bairro e dias: `GREYS.marca` no topo de `js/data.js`.
- Ao alterar CSS/JS, aumente o `?v=` nos links do `index.html` (v=1 → v=2…)
  para o navegador não mostrar a versão antiga.

## Pendências confirmáveis
- Horário exato de funcionamento e endereço (hoje: “Benfica · Quarta a domingo”).
- Fotos reais no lugar das ilustrativas (ver `IMAGENS.md`).
