# Vilela Concept (`brv-theme`) — Estado do Projeto

Ponto de partida para próximas implementações (humanos e agentes de IA).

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
- **Versão atual:** `2.0.0` (definida em `style.css` e `BRV_THEME_VERSION` em `functions.php`)
- **Branch ativa:** `feat/vilela-concept-theme`
- **Ambiente local:** `http://barbeariarogervilela.local/`
- **Figma Make:** `https://www.figma.com/make/zYhGRhlMmztAjUCmUkpEhk/barbearia-roger-vilela?p=f&t=4tbobRT9zUDyVYWK-0`
- **Rotas virtuais (PHP):** `/agendar/` e `/admin/` (sem alterar banco; usam `header.php` e `footer.php`).
- **Homepage:** `templates/front-page.html` carrega `parts/header.html` → patterns (`hero`, `about`, `structure`, `team`, `testimonials`, `products`, `gallery`, `artists`, `cta`) → `parts/footer.html`.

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
- `assets/logo-vilela-concept.jpg` — novo monograma `VC®` (copiado do Figma Make `Logo_novo_RogerJPG.jpeg`, 1600×900).
- `assets/vilela-texture-mobile.jpg` — textura pergaminho vertical (copiada do Figma Make `Vilela_texture_mobile.jpg`, 225×941).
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

### `2.0.0` (atual, não commitado ainda)
- `style.css`: `Theme Name` → `Vilela Concept — Barbearia Roger Vilela`, `Description` atualizada, `Version: 2.0.0`.
- `functions.php`: adicionada constante `BRV_THEME_VERSION` (`'2.0.0'`) e usada em `wp_enqueue_style('brv-style')` e `wp_enqueue_script('brv-interactions')`.
- `docs/project-status.md`: criado este documento de estado e histórico.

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
