<?php
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header class="site-header" role="banner" data-brv-header>
    <div class="site-header__inner brv-container">
        <a class="site-brand__link" href="<?php echo esc_url( home_url( '/#home' ) ); ?>" aria-label="Vilela Concept - início">
            <span class="site-brand__name">Vilela Concept</span>
            <span class="site-brand__tagline">Identidade masculina</span>
        </a>
        <nav class="site-nav" aria-label="Navegação principal">
            <a href="<?php echo esc_url( home_url( '/#home' ) ); ?>">Início</a>
            <a href="<?php echo esc_url( home_url( '/#about' ) ); ?>">Sobre</a>
            <a href="<?php echo esc_url( home_url( '/#team' ) ); ?>">Equipe</a>
            <a href="<?php echo esc_url( home_url( '/#testimonials' ) ); ?>">Depoimentos</a>
            <a href="<?php echo esc_url( home_url( '/#products' ) ); ?>">Produtos</a>
            <a href="<?php echo esc_url( home_url( '/#gallery' ) ); ?>">Galeria</a>
        </nav>
        <div class="site-actions">
            <a class="primary-button site-book-button" href="https://sites.appbarber.com.br/barbeariarogerv-ji0g" target="_blank" rel="noopener noreferrer">
                <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>
                <span>Agendar</span>
            </a>
        </div>
    </div>
</header>
