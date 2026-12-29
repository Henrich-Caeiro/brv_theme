# Vilela Concept (`brv-theme`) — Estado do Projeto

Ponto de partida para próximas implementações (humanos e agentes de IA).

## 0. Diretrizes Obrigatórias (Humanos e Agentes de IA)
- **Início de toda sessão:** consultar `docs/project-status.md` antes de planejar ou alterar código.
- **Toda alteração no tema:** incrementar a versão (SemVer) em **ambos** os arquivos:
  1. `style.css` (`Version: X.Y.Z`)
  2. `functions.php` (`define( 'BRV_THEME_VERSION', 'X.Y.Z' );`)
- **Atualizar este arquivo:** registrar cada nova alteração, arquivos tocados e pendências em `docs/project-status.md`.

---

## 1. Tecnologia Usada
- **CMS:** WordPress Block Theme (Gutenberg / Full Site Editing, `theme.json` v2).
- **Backend:** PHP (templates, patterns estáticos, rotas virtuais via rewrite rules).
- **Frontend:** HTML semântico, CSS puro (`style.css`, sem build step / sem Tailwind em runtime), JavaScript vanilla (`brv-animations.js`, `defer`).
- **Fontes:** Google Fonts — `Bodoni Moda` (display serif, 400–600, italic) e `Manrope` (body sans, 400–700).
- **Origem do design:** Figma Make (`barbearia-roger-vilela` / `zYhGRhlMmztAjUCmUkpEhk`).

---

## 2. Premissas do Projeto
- **Fonte de verdade visual:** Figma Make `Vilela Concept`.
- **Alvo:** tema WordPress existente (`brv-theme`), sem reconstruir do zero e sem plugins desnecessários.
- **Preservar conteúdo e integrações reais:** AppBarber, WhatsApp de pedidos, catálogo real (5 produtos), equipe real (Roger Villela, Vitor, Matheus), endereço/telefone/e-mail de São Carlos.
- **Edição no Site Editor:** manter blocos core Gutenberg (`parts/` e `patterns/`).
- **Acessibilidade e motion:** respeitar `prefers-reduced-motion`, foco de teclado e sem overflow horizontal.
- **Validação obrigatória:** não declarar fidelidade pixel-perfect sem comparação visual real desktop/tablet/mobile.

---

## 3. Dados do Tema
- **Pasta:** `wp-content/themes/brv-theme`
- **Nome:** `Vilela Concept — Barbearia Roger Vilela`
- **Text Domain:** `villela-barbearia`
- **Versão atual:** `2.4.0` (definida em `style.css` e `BRV_THEME_VERSION` em `functions.php`)
- **Branch ativa:** `feat/vilela-concept-theme`
- **Ambiente local:** `http://barbeariarogervilela.local/`
- **Figma Make:** `https://www.figma.com/make/zYhGRhlMmztAjUCmUkpEhk/barbearia-roger-vilela?p=f&t=4tbobRT9zUDyVYWK-0`
- **Rotas virtuais (PHP):** `/agendar/` e `/admin/` (sem alterar banco; usam `header.php` e `footer.php`).
- **Homepage:** `templates/front-page.html` carrega `parts/header.html` → patterns (`hero`, `about`, `team`, `testimonials`, `products`, `gallery`) → `parts/footer.html` (espelhando 1:1 as 6 seções de `LandingPage.tsx` no Figma Make). Patterns extras (`structure`, `artists`, `cta`) permanecem registrados em `patterns/` mas fora da home.

### Design Tokens (Vilela Concept)
| Token | Valor |
|---|---|
| `--vc-background` | `#f6eee3` (pergaminho claro) |
| `--vc-card` | `#fffaf3` (creme) |
| `--vc-secondary` | `#eadbc8` (areia clara) |
| `--vc-muted` | `#eee3d5` |
| `--vc-primary` | `#731712` (burgundy) |
| `--vc-primary-hover` | `#8d201b` |
| `--vc-primary-dark` | `#4e1115` |
| `--vc-deep` | `#321316` (burgundy escuro / footer) |
| `--vc-accent` | `#ead4b7` (dourado areia) |
| `--vc-parchment` | `#d2b18c` (hero) |
| `--vc-foreground` | `#211516` |
| `--vc-muted-text` | `#65504b` |
| `--vc-font-serif` | `'Bodoni Moda', Georgia, serif` |
| `--vc-font-sans` | `'Manrope', ui-sans-serif, system-ui, sans-serif` |

### Assets Locais (`assets/`)
- `assets/IMG_8271-1.PNG` — arte original da hero desktop do Figma Make (`Vilela Concept® — BARBEARIA & IDENTIDADE MASCULINA`).
- `assets/logo-vilela-concept.jpg` — novo monograma `VC®` (copiado do Figma Make `Logo_novo_RogerJPG.jpeg`, 1600×900).
- `assets/vilela-texture-mobile.jpg` — textura pergaminho vertical (copiada do Figma Make `Vilela_texture_mobile.jpg`, 225×941).
- `assets/favicon.png` (512×512), `assets/favicon-192x192.png` (192×192), `assets/apple-touch-icon.png` (180×180), `assets/favicon-32x32.png` (32×32) — favicons quadrados gerados a partir do centro de `logo-vilela-concept.jpg`.
- `assets/logo.png` — logo antigo (mantido como backup).

---

## 4. Histórico de Alterações

### `2f62962` — Primeiro commit
- Adicionado `README.md` com instruções iniciais do tema.

### `dba25e8` — Tema base completo (v1.x)
- Criada estrutura de tema de blocos Gutenberg: `theme.json`, `functions.php`, `index.php`, `templates/front-page.html`, `parts/header.html`, `parts/footer.html`, `header.php`, `footer.php`.
- Criados patterns: `hero`, `about`, `team`, `testimonials`, `products`, `gallery`, `cta`, `footer`.
- Adicionados `style.css` (2.708 linhas), `brv-animations.js` (carrinho em `localStorage`, lightbox, reveals, rotas virtuais), `assets/logo.png` e `screenshot.png`.

### `6aa9724` — Atualização de imagens
- Substituídas URLs de imagens em `patterns/about.php`, `patterns/hero.php`, `patterns/products.php` e `patterns/team.php`.

### `398b367` — Novas seções e copy
- Adicionados patterns `patterns/structure.php` e `patterns/artists.php` e incluídos em `templates/front-page.html`.
- Atualizados `header.php`, `parts/header.html`, `footer.php`, `parts/footer.html` e `patterns/` (`hero`, `team`, `products`, `gallery`, `cta`).
- Evoluído `brv-animations.js` com fluxo de pedido de produtos via WhatsApp (`buildWhatsAppMessage`, `renderOrder`).
- Ajustes de CSS em `style.css` (+122 linhas).

### `a4d3af1` — Tema Vilela Concept (Figma Make → WordPress)
- **Fontes e tokens:** `functions.php` enfileira Google Fonts (`Bodoni Moda` + `Manrope`); `theme.json` atualizado com paleta e tipografia Vilela Concept.
- **Header (`parts/header.html`, `header.php`):** transparente no topo → frosted glass pergaminho no scroll (`backdrop-filter: blur(24px)`); marca `Vilela Concept` + eyebrow `Identidade masculina`; links `Início / Sobre / Equipe / Depoimentos / Produtos / Galeria`; botão pill `Agendar`.
- **Hero (`patterns/hero.php`):** fundo pergaminho `#d2b18c` com `vilela-texture-mobile.jpg`, lockup `Vilela Concept®` em `Bodoni Moda`, divider, eyebrow `Barbearia & identidade masculina`, tagline itálica *"Sua imagem. Seu valor. Sua identidade."*, CTAs pill e link `Descubra ↓`.
- **Footer (`parts/footer.html`, `footer.php`):** fundo burgundy escuro `#321316`, logo circular `logo-vilela-concept.jpg`, ícones SVG sociais, contatos reais preservados.
- **Design System (`style.css`):** adicionada camada CSS Vilela Concept (linhas 2834–3961) cobrindo header, hero, about, structure, team, testimonials (burgundy full-bleed + carrossel), products, gallery (masonry 1/2/3/4 colunas + overlay `#4e1115`), artists, cta e footer.
- **Interações (`brv-animations.js`):** `syncHeaderScroll()` executado no load + `initTestimonialsCarousel()` (auto-scroll contínuo, pausa no hover/touch, setas de teclado, respeita `prefers-reduced-motion`).
- **Assets:** adicionados `assets/logo-vilela-concept.jpg` e `assets/vilela-texture-mobile.jpg`.
- **Git:** adicionado `.gitignore` (1 linha).

### `2.0.0`
- `style.css`: `Theme Name` → `Vilela Concept — Barbearia Roger Vilela`, `Description` atualizada, `Version: 2.0.0`.
- `functions.php`: adicionada constante `BRV_THEME_VERSION` (`'2.0.0'`) e usada em `wp_enqueue_style('brv-style')` e `wp_enqueue_script('brv-interactions')`.
- `docs/project-status.md`: criado documento de estado e histórico.

### `2.1.0`
- **Diretrizes:** adicionada seção `0. Diretrizes Obrigatórias` em `docs/project-status.md` (consultar no início de cada sessão + sempre atualizar versão em `style.css` e `functions.php`).
- **Carrossel de depoimentos (`brv-animations.js`, `style.css`):** corrigido travamento de `scrollLeft += 0.5` usando acumulador float + clonagem de slides para loop infinito contínuo + removido `scroll-snap-type` conflitante + botões `‹` / `›` acessíveis + suporte a drag/touch/teclado + pausa no hover/focus.
- **CTA da 4ª seção — Equipe (`style.css`):** centralizados `.brv-team__cta`, `.brv-gallery__cta` e seus `.wp-block-buttons` (`justify-content: center !important`).
- **Footer (`style.css`):** corrigida quebra de grade causada por `.brv-footer__brand { grid-column: span 2 }` herdado de regra antiga; resetados `grid-column: auto`, margens constrained do Gutenberg e `margin: 0` da imagem circular.
- **Favicon (`functions.php`, `assets/`):** gerados favicons PNG quadrados (`32×32`, `180×180`, `192×192`, `512×512`) a partir do monograma `VC®` e injetados via `villela_barbearia_favicon()` em `wp_head`, `admin_head` e `login_head` (respeitando `has_site_icon()`).
- **Versão:** incrementada para `2.1.0` em `style.css` e `functions.php`.

### `2.1.1`
- **Carrossel de depoimentos fidedigno ao Figma (`brv-animations.js`, `style.css`):** removidas setas de navegação (`‹` / `›`) e wrapper; expandido full-bleed (`width: 100vw`, sem container); loop contínuo automático e fluido (`speed: 0.5`, acumulador float); pausa **apenas** no hover do mouse ou touch; larguras responsivas fiéis ao Figma (`90%` / `46%` / `30%` / `clamp(25%, 26rem, 30%)`).
- **Versão:** incrementada para `2.1.1` em `style.css` e `functions.php`.

### `2.1.2`
- **Dimensões dos cards de depoimentos (`style.css`):**
  - Largura ajustada para `basis - 1.5rem` (descontando gutter `pl-6` de 24px do Figma Make): `calc(90% - 1.5rem)` / `calc(46% - 1.5rem)` / `calc(30% - 1.5rem)` / `calc(clamp(25%, 26rem, 30%) - 1.5rem)`.
  - `align-items: stretch` no trilho + `height: auto; align-self: stretch` nos cards para altura uniforme.
  - Avatar `<figure class="wp-block-image">` travado em `48×48px` (`3rem`) circular com `ring-2` (`box-shadow: 0 0 0 2px rgba(234,212,183,0.5)`).
  - Padding `24px`, quote `48×48px`, ícone `24×24px`, comentário `16px / 1.625`, autor alinhado na base (`margin-top: auto`).
- **Versão:** incrementada para `2.1.2` em `style.css` e `functions.php`.

### `2.2.0`
- **Seção Nossa Loja (`patterns/products.php`):** badge corrigido `PERFUMARIA MASCULINA - ROGER VILELA` → `Nossa Loja` (alinhado ao Figma Make). Demais badges checados (`Sobre Nós`, `Nossa Equipe`, `Depoimentos`, `Galeria`).
- **Fontes (`functions.php`):** confirmado carregamento de `Bodoni Moda` (italic/upright 400–600) e `Manrope` (400–700) — mesmo par do Figma Make, com ordem de eixos CSS2 válida (`ital,opsz,wght`); adicionados `preconnect` resource hints para `fonts.googleapis.com` e `fonts.gstatic.com`.
- **Cards de produtos (`style.css`):** clonado layout do Figma Make (`h-64` imagem sem margem de `<figure>`, badge `rounded-md`, `p-6`, estrelas `#731712`, preço `24px`, seletor de quantidade `#eadbc8` `min-h-44px`, botão `Adicionar` `#731712` full-width `min-h-44px`).
- **Botões adicionar/remover produto (`brv-animations.js`, `style.css`):**
  - Corrigido bug em `valueNode` (escrevia `textContent` na `<div>` externa e destruía o `<button>` interno no primeiro clique).
  - Clicar `Adicionar` com contador em `0` agora adiciona `1` unidade (idêntico ao Figma Make).
  - Adicionado botão `×` (`.brv-product-order__remove`) em cada item do resumo de pedido para remover produtos diretamente.
- **Versão:** incrementada para `2.2.0` em `style.css` e `functions.php`.

### `2.3.0`
- **Conversão de preço no carrinho (`brv-animations.js`):** corrigido bug crítico onde `.replace(/[R$\s.]/g, '')` removia o ponto decimal de `data-price="109.90"`, transformando R$ 109,90 em R$ 10.990,00. Criada função `parsePrice()` que trata tanto formato numérico (`109.90`) quanto formato BRL (`R$ 109,90` / `R$ 1.234,56`). `readCart()` também corrige automaticamente itens antigos corrompidos no `localStorage`.
- **Hero background (`patterns/hero.php`, `style.css`):** *(revertido na `2.3.1`)* tentou usar `logo-vilela-concept.jpg` no desktop.
- **Menu quebrado (`style.css`):** removido `display: inline-flex` incondicional do botão hambúrguer `.wp-block-navigation__responsive-container-open` (que aparecia quebrado no desktop). Agora exibe links em linha única (`nowrap`) em `≥ 1024px` e apenas o botão hambúrguer alinhado à direita em `< 1024px`. Removida duplicação do seletor `::after` no underline.
- **Versão:** incrementada para `2.3.0` em `style.css` e `functions.php`.

### `2.3.1`
- **Hero revertida (`patterns/hero.php`, `style.css`):** removida substituição incorreta de `logo-vilela-concept.jpg` (monograma `VC®`) no background desktop. Restaurada textura pergaminho `vilela-texture-mobile.jpg` + lockup tipográfico `Vilela Concept®` até receber o arquivo original `IMG_8271-1.PNG`.
- **Versão:** incrementada para `2.3.1` em `style.css` e `functions.php`.

### `2.3.2`
- **Hero desktop original aplicada (`patterns/hero.php`, `style.css`):** conectada arte oficial `assets/IMG_8271-1.PNG` no desktop (`≥ 1024px`) com `object-cover object-center`, ocultando lockup de texto, tint e textura mobile (exatamente como `HeroSection.tsx` do Figma Make). Mobile mantém `vilela-texture-mobile.jpg` + lockup tipográfico `Vilela Concept®`.
- **Versão:** incrementada para `2.3.2` em `style.css` e `functions.php`.

### `2.4.0` (atual, não commitado ainda)
- **Seções da home alinhadas 1:1 ao Figma Make (`templates/front-page.html`):** removidas as 3 seções excedentes `structure`, `artists` e `cta` (antes do footer). Ordem final: `header` → `hero` → `about` → `team` → `testimonials` → `products` → `gallery` → `footer`.
- **Versão:** incrementada para `2.4.0` em `style.css` e `functions.php`.

---

## 5. Integrações e Contatos Preservados
- **Agendamento (AppBarber):** `https://sites.appbarber.com.br/barbeariarogerv-ji0g`
- **WhatsApp pedidos:** `5516997247333` (`(16) 99724-7333`)
- **E-mail:** `Barbearia.rogervilela@gmail.com`
- **Instagram:** `https://www.instagram.com/rogervilelaof?igsi=NndoN2N4bTEwOXdk`
- **Endereço:** Rua Episcopal, 1828 — Centro, São Carlos (SP), CEP 13560-049.
- **Produtos reais (5 itens):** `matte-styling-cream`, `leave-in`, `pomada-em-po`, `balm-barba`, `shampoo-premium-barba` (todos R$ 109,90).

---

## 6. Pendências / Bloqueadores / Próximos Passos
1. **Validação visual no navegador (obrigatória antes de fechar):**
   - Bloqueador atual: macOS `EPERM` ao ler `/Users/user/Library/Application Support/Google/Chrome/DevToolsActivePort`.
   - Ação: liberar acesso do terminal/IDE ao Google Chrome em *Ajustes do Sistema → Privacidade e Segurança → Arquivos e Pastas*.
   - Após liberar: inspecionar `http://barbeariarogervilela.local/` em 1920, 1440, 1366, 1280, 1024, 768, 430, 390, 375 e 320px; checar console, network, imagens, overflow e interações (menu mobile, carrossel, carrinho/WhatsApp, lightbox).
2. **Hero desktop (`IMG_8271-1.PNG`):**
   - Arquivo retornou `not found` via MCP resources do Figma Make.
   - Atual: usa `vilela-texture-mobile.jpg` + lockup tipográfico `Vilela Concept®`.
   - Se desejado: salvar arte PNG original em `assets/` e referenciar no `patterns/hero.php` para desktop (`lg:block`).
3. **Alinhar copy dos patterns restantes:**
   - `patterns/about.php`, `patterns/team.php`, `patterns/testimonials.php`, `patterns/gallery.php`, `patterns/cta.php` ainda mantêm alguns textos/referências antigas ("Villela Barbearia", "Carlos", "João", "Pedro" em depoimentos/bios). Revisar conforme copy oficial desejada.
4. **Seções fora do Figma Make (`structure`, `artists`, `cta`):**
   - Já harmonizadas na paleta Vilela Concept, mas confirmar se permanecem na home ou se serão ocultadas/removidas; `artists.php` está com placeholders de "Material autorizado".
5. **Validar sintaxe PHP:**
   - CLI `php -l` falhou no ambiente local por lib Homebrew ausente (`libvmaf.1.dylib`). Validar via PHP do Local by Flywheel ou após corrigir o Homebrew.
6. **Limpeza futura de CSS:**
   - A camada Vilela Concept foi anexada ao final de `style.css` (linhas 2834–3961) sobrescrevendo regras antigas. Após validação visual final, consolidar seletores duplicados para reduzir tamanho do CSS.
