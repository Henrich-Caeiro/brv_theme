(function () {
  'use strict';

  var body = document.body;
  var header = document.querySelector('.site-header');
  var cartKey = 'brv-cart';
  var whatsappNumber = '5516997247333';
  var cart = readCart();
  var cartButton = document.querySelector('.site-action--cart .wp-block-button__link');
  var cartModal = document.querySelector('.brv-modal');
  var cartItems = document.querySelector('.brv-cart-items');
  var cartTotal = document.querySelector('.brv-cart-total');
  var emptyCartMarkup = cartItems ? cartItems.innerHTML : '';

  function parsePrice(raw) {
    var str = String(raw == null ? '0' : raw).trim();
    if (!str) return 0;
    // Plain numeric format from data-price (e.g. "109.90" or "109")
    if (/^\d+(\.\d+)?$/.test(str)) {
      var direct = Number(str);
      return Number.isFinite(direct) ? direct : 0;
    }
    // Strip currency symbols and whitespace
    str = str.replace(/[R$\s]/g, '');
    // Brazilian format (e.g. "1.234,56" or "109,90")
    if (str.indexOf(',') !== -1) {
      str = str.replace(/\./g, '').replace(',', '.');
    }
    var parsed = Number(str);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function readCart() {
    try {
      var stored = JSON.parse(localStorage.getItem(cartKey) || '[]');
      if (!Array.isArray(stored)) return [];
      // Heal any previously corrupted prices (e.g. 10990 instead of 109.90) from DOM data-price.
      var priceMap = {};
      document.querySelectorAll('.brv-product-card[data-product-id]').forEach(function (card) {
        priceMap[card.getAttribute('data-product-id')] = parsePrice(card.getAttribute('data-price'));
      });
      return stored.map(function (item) {
        var id = item && item.id;
        var price = (id && priceMap[id] > 0) ? priceMap[id] : parsePrice(item && item.price);
        return {
          id: id,
          name: item.name,
          category: item.category || 'Geral',
          price: price,
          qty: Math.max(0, Number(item.qty) || 0)
        };
      }).filter(function (item) { return item.qty > 0; });
    } catch (error) {
      return [];
    }
  }

  function persistCart() {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }

  function money(value) {
    return Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  function getProductCardData(card) {
    var name = (card && card.getAttribute('data-name')) || (card && card.querySelector('h3') && card.querySelector('h3').textContent) || 'Produto';
    var category = (card && card.getAttribute('data-category')) || 'Geral';
    var priceText = (card && card.getAttribute('data-price')) || (card && card.querySelector('.brv-product-card__price') && card.querySelector('.brv-product-card__price').textContent) || '0';
    var price = parsePrice(priceText);
    return {
      id: (card && card.getAttribute('data-product-id')) || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: name,
      category: category,
      price: price
    };
  }

  function renderCart() {
    var total = cart.reduce(function (sum, item) { return sum + Number(item.price || 0) * Number(item.qty || 0); }, 0);
    if (cartButton) {
      var count = cartButton.querySelector('.brv-cart-count');
      if (!count) {
        count = document.createElement('span');
        count.className = 'brv-cart-count';
        cartButton.appendChild(count);
      }
      count.textContent = cart.reduce(function (sum, item) { return sum + Number(item.qty || 0); }, 0);
    }
    if (!cartItems) return;
    if (!cart.length) {
      cartItems.innerHTML = emptyCartMarkup;
      if (cartTotal) cartTotal.hidden = true;
      return;
    }
    cartItems.innerHTML = cart.map(function (item) {
      return '<div class="brv-cart-row"><span>' + item.name + '</span><strong>' + money(item.price * item.qty) + ' × ' + item.qty + '</strong><button type="button" data-brv-remove="' + item.id + '" aria-label="Remover ' + item.name + '">×</button></div>';
    }).join('');
    if (cartTotal) {
      cartTotal.hidden = false;
      var totalAmount = cartTotal.querySelector('strong');
      if (totalAmount) totalAmount.textContent = money(total);
    }
  }

  function renderOrder() {
    var orderRoot = document.querySelector('.brv-product-order');
    if (!orderRoot) return;
    var itemsWrap = orderRoot.querySelector('.brv-product-order__items');
    var totalNode = orderRoot.querySelector('.brv-product-order__summary strong');
    var orderButton = orderRoot.querySelector('.brv-product-order__cta');
    var total = cart.reduce(function (sum, item) { return sum + Number(item.price || 0) * Number(item.qty || 0); }, 0);
    if (!itemsWrap || !totalNode || !orderButton) return;
    if (!cart.length) {
      itemsWrap.innerHTML = '<p class="brv-product-order__empty">Nenhum produto selecionado.</p>';
      totalNode.textContent = money(0);
      orderButton.disabled = true;
      return;
    }
    itemsWrap.innerHTML = cart.map(function (item) {
      return '<div class="brv-product-order__item"><span class="brv-product-order__name">' + item.name + ' × ' + item.qty + '</span><span class="brv-product-order__meta"><strong>' + money(item.price * item.qty) + '</strong><button type="button" class="brv-product-order__remove" data-brv-remove="' + item.id + '" aria-label="Remover ' + item.name + '">×</button></span></div>';
    }).join('');
    totalNode.textContent = money(total);
    orderButton.disabled = false;
  }

  function buildWhatsAppMessage() {
    if (!cart.length) return '';
    var groups = {};
    var total = 0;
    cart.forEach(function (item) {
      var category = item.category || 'Geral';
      if (!groups[category]) groups[category] = [];
      groups[category].push(item);
      total += Number(item.price || 0) * Number(item.qty || 0);
    });
    var lines = ['Olá! Gostaria de fazer o pedido abaixo da Barbearia Roger Vilela:'];
    Object.keys(groups).forEach(function (category) {
      lines.push('');
      lines.push('*' + category + '*');
      groups[category].forEach(function (item) {
        lines.push('- ' + item.name + ' x' + item.qty + ' — ' + money(item.price * item.qty));
      });
    });
    lines.push('');
    lines.push('Total: ' + money(total));
    lines.push('Quero confirmar esse pedido.');
    return lines.join('\n');
  }

  function setCartOpen(open) {
    if (!cartModal) return;
    cartModal.hidden = !open;
    cartModal.classList.toggle('is-open', open);
    if (open) {
      var closeButton = cartModal.querySelector('.brv-modal__close a');
      if (closeButton) closeButton.focus();
    } else if (cartButton) {
      cartButton.focus();
    }
  }

  if (cartModal) {
    cartModal.hidden = true;
    cartModal.setAttribute('role', 'dialog');
    cartModal.setAttribute('aria-modal', 'true');
    cartModal.setAttribute('aria-labelledby', 'brv-cart-title');
  }

  function syncHeaderScroll() {
    if (header) header.classList.toggle('header-scrolled', window.scrollY > 50);
  }
  syncHeaderScroll();
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });

  function initTestimonialsCarousel() {
    var track = document.querySelector('.brv-testimonials__grid');
    if (!track || track.dataset.brvCarouselInit === '1') return;
    var originalCards = Array.prototype.slice.call(track.children);
    if (originalCards.length < 2) return;

    track.dataset.brvCarouselInit = '1';
    track.classList.add('is-carousel');
    track.setAttribute('aria-roledescription', 'carrossel');
    track.setAttribute('aria-label', 'Depoimentos');
    track.setAttribute('tabindex', '0');

    // Clone original items once for a seamless infinite loop.
    originalCards.forEach(function (card) {
      var clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });

    track.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      var firstCard = originalCards[0];
      var cardWidth = firstCard ? firstCard.getBoundingClientRect().width + 24 : 340;
      track.scrollBy({ left: (event.key === 'ArrowRight' ? 1 : -1) * cardWidth, behavior: 'smooth' });
    });

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Float accumulator prevents Chrome/Safari integer rounding from stalling scrollLeft.
    var pos = 0;
    var speed = 0.5;
    var paused = false;
    var rafId = null;

    function getHalfWidth() {
      return track.scrollWidth / 2;
    }

    function step() {
      if (!paused) {
        var half = getHalfWidth();
        if (half > 0 && track.scrollWidth > track.clientWidth) {
          pos += speed;
          if (pos >= half) {
            pos -= half;
          }
          track.scrollLeft = pos;
        }
      } else {
        pos = track.scrollLeft;
      }
      rafId = window.requestAnimationFrame(step);
    }

    // Pause only on mouse hover or touch (matching Figma Make).
    track.addEventListener('mouseenter', function () { paused = true; });
    track.addEventListener('mouseleave', function () {
      pos = track.scrollLeft;
      paused = false;
    });
    track.addEventListener('touchstart', function () { paused = true; }, { passive: true });
    track.addEventListener('touchend', function () {
      pos = track.scrollLeft;
      paused = false;
    }, { passive: true });
    track.addEventListener('touchcancel', function () {
      pos = track.scrollLeft;
      paused = false;
    }, { passive: true });

    rafId = window.requestAnimationFrame(step);
    window.addEventListener('beforeunload', function () {
      if (rafId) window.cancelAnimationFrame(rafId);
    });
  }

  function bindProductControls() {
    document.querySelectorAll('.brv-product-card').forEach(function (card) {
      var valueWrap = card.querySelector('.brv-quantity__value');
      var valueNode = (valueWrap && valueWrap.querySelector('button, a')) || valueWrap;
      var decrease = card.querySelector('.brv-quantity__decrease button, .brv-quantity__decrease a') || card.querySelector('.brv-quantity__decrease');
      var increase = card.querySelector('.brv-quantity__increase button, .brv-quantity__increase a') || card.querySelector('.brv-quantity__increase');
      var addButton = card.querySelector('.brv-product-card__add button, .brv-product-card__add a') || card.querySelector('.brv-product-card__add');

      function readQty() {
        return Math.max(0, parseInt((valueNode && valueNode.textContent) || '0', 10) || 0);
      }

      function writeQty(n) {
        if (valueNode) valueNode.textContent = String(Math.max(0, n));
      }

      if (decrease) {
        decrease.setAttribute('aria-label', 'Diminuir quantidade');
        decrease.addEventListener('click', function (event) {
          event.preventDefault();
          writeQty(readQty() - 1);
        });
      }

      if (increase) {
        increase.setAttribute('aria-label', 'Aumentar quantidade');
        increase.addEventListener('click', function (event) {
          event.preventDefault();
          writeQty(readQty() + 1);
        });
      }

      if (addButton) {
        addButton.addEventListener('click', function (event) {
          event.preventDefault();
          var productData = getProductCardData(card);
          // Match Figma Make: if counter is 0, clicking Adicionar adds 1 unit.
          var quantity = readQty() || 1;
          var existing = cart.find(function (item) { return item.id === productData.id; });
          if (existing) {
            existing.qty += quantity;
          } else {
            cart.push({ id: productData.id, name: productData.name, category: productData.category, price: productData.price, qty: quantity });
          }
          persistCart();
          writeQty(0);
          renderCart();
          renderOrder();
          setCartOpen(true);
        });
      }
    });
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('a,button');
    if (!trigger) return;

    if (trigger.closest('.site-action--cart')) {
      event.preventDefault();
      renderCart();
      setCartOpen(true);
      return;
    }
    if (trigger.closest('.brv-modal__close')) {
      event.preventDefault();
      setCartOpen(false);
      return;
    }

    var removeId = trigger.getAttribute('data-brv-remove');
    if (removeId) {
      cart = cart.filter(function (item) { return item.id !== removeId; });
      persistCart();
      renderCart();
      renderOrder();
    }
  });

  var checkout = document.querySelector('.brv-cart-checkout .wp-block-button__link');
  if (checkout) {
    checkout.addEventListener('click', function (event) {
      event.preventDefault();
      if (!cart.length) return;
      var message = buildWhatsAppMessage();
      if (!message) return;
      window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message), '_blank');
    });
  }

  var orderButton = document.querySelector('.brv-product-order__cta');
  if (orderButton) {
    orderButton.addEventListener('click', function (event) {
      event.preventDefault();
      var message = buildWhatsAppMessage();
      if (!message) return;
      window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message), '_blank');
    });
  }

  var lightbox;
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.remove();
    lightbox = null;
  }

  function openLightbox(event) {
    event.preventDefault();
    lightbox = document.createElement('div');
    lightbox.className = 'brv-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Imagem ampliada');
    lightbox.innerHTML = '<button type="button" aria-label="Fechar">×</button><img src="' + this.src + '" alt="' + (this.alt || '') + '">';
    lightbox.addEventListener('click', function (clickEvent) {
      if (clickEvent.target === lightbox || clickEvent.target.tagName === 'BUTTON') closeLightbox();
    });
    body.appendChild(lightbox);
    lightbox.querySelector('button').focus();
  }

  document.querySelectorAll('.wp-block-gallery img, #gallery img').forEach(function (img) {
    img.tabIndex = 0;
    img.classList.add('brv-lightbox-trigger');
    img.addEventListener('click', openLightbox);
    img.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') openLightbox.call(img, event);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeLightbox();
      if (cartModal && !cartModal.hidden) setCartOpen(false);
      var openNavigation = document.querySelector('.wp-block-navigation__responsive-container.is-menu-open .wp-block-navigation__responsive-container-close');
      if (openNavigation) openNavigation.click();
    }
  });

  document.querySelectorAll('[data-brv-booking], [data-brv-login]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var status = form.querySelector('.brv-form-status');
      if (status) status.textContent = form.hasAttribute('data-brv-booking')
        ? 'Agendamento confirmado! Enviaremos os detalhes por e-mail.'
        : 'Login demonstrativo realizado.';
      form.reset();
    });
  });

  var revealItems = document.querySelectorAll('[data-brv-reveal]');
  if (revealItems.length) {
    document.documentElement.classList.add('brv-motion-ready');
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      revealItems.forEach(function (item) { revealObserver.observe(item); });
    } else {
      revealItems.forEach(function (item) { item.classList.add('is-visible'); });
    }
  }

  bindProductControls();
  initTestimonialsCarousel();
  renderCart();
  renderOrder();
}());
