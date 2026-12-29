<?php
register_block_pattern(
	'villela-barbearia/hero',
	array(
		'title'       => __( 'Hero da barbearia', 'villela-barbearia' ),
		'description' => __( 'Hero Vilela Concept com textura pergaminho e chamada principal.', 'villela-barbearia' ),
		'categories'  => array( 'featured' ),
		'content'     => <<<'HTML'
<!-- wp:group {"align":"full","className":"brv-hero brv-hero--concept","anchor":"home"} -->
<div class="wp-block-group alignfull brv-hero brv-hero--concept" id="home">
	<div class="brv-hero__backdrop" aria-hidden="true">
		<img src="/wp-content/themes/brv-theme/assets/IMG_8271-1.PNG" alt="Vilela Concept — Barbearia e Identidade Masculina" class="brv-hero__texture brv-hero__texture--desktop" />
		<img src="/wp-content/themes/brv-theme/assets/vilela-texture-mobile.jpg" alt="" class="brv-hero__texture brv-hero__texture--mobile" />
		<div class="brv-hero__tint"></div>
		<div class="brv-hero__fade"></div>
	</div>

	<div class="brv-hero__brand-lockup" aria-hidden="true">
		<div class="brv-hero__brand-inner">
			<h1 class="brv-hero__wordmark">Vilela Concept<sup class="brv-hero__reg">®</sup></h1>
			<div class="brv-hero__rule" aria-hidden="true"></div>
			<p class="brv-hero__eyebrow">Barbearia &amp; identidade masculina</p>
		</div>
	</div>

	<!-- wp:group {"className":"brv-hero__inner"} -->
	<div class="wp-block-group brv-hero__inner">
		<!-- wp:paragraph {"className":"brv-hero__description"} -->
		<p class="brv-hero__description">Sua imagem. Seu valor. Sua identidade.</p>
		<!-- /wp:paragraph -->
		<!-- wp:buttons {"className":"brv-hero__actions"} -->
		<div class="wp-block-buttons brv-hero__actions">
			<!-- wp:button {"className":"primary-button"} -->
			<div class="wp-block-button primary-button"><a class="wp-block-button__link wp-element-button" href="https://sites.appbarber.com.br/barbeariarogerv-ji0g" target="_blank" rel="noopener noreferrer">Agendar experiência</a></div>
			<!-- /wp:button -->
			<!-- wp:button {"className":"secondary-button"} -->
			<div class="wp-block-button secondary-button"><a class="wp-block-button__link wp-element-button" href="#about">Conhecer o conceito</a></div>
			<!-- /wp:button -->
		</div>
		<!-- /wp:buttons -->
		<a class="brv-hero__discover" href="#about" aria-label="Ir para a próxima seção">
			<span>Descubra</span>
			<span class="brv-hero__discover-icon" aria-hidden="true">
				<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
			</span>
		</a>
	</div>
	<!-- /wp:group -->
</div>
<!-- /wp:group -->
HTML
	)
);
