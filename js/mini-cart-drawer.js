/**
 * Boodoo Mini Cart Drawer — Zero-dependency ES module.
 * Handles quantity steppers, item removal, totals, shipping bar, and checkout events.
 */

export class MiniCartDrawer {
  constructor(element, options = {}) {
    this.el = element;
    this.countEl = element.querySelector('[data-cart-count]');
    this.totalEl = element.querySelector('[data-cart-total]');
    this.compareEl = element.querySelector('[data-cart-compare]');
    this.closeBtn = element.querySelector('[data-cart-close]');
    this.checkoutBtn = element.querySelector('[data-cart-checkout]');
    this.upsellBtn = element.querySelector('[data-cart-add-upsell]');
    this.currency = options.currency ?? '€';

    this._onClick = this._handleClick.bind(this);
    this._onClose = this._handleClose.bind(this);
    this._onCheckout = this._handleCheckout.bind(this);
    this._onUpsell = this._handleUpsell.bind(this);

    this._bind();
    this.recalculate();
  }

  _bind() {
    this.el.addEventListener('click', this._onClick);
    this.closeBtn?.addEventListener('click', this._onClose);
    this.checkoutBtn?.addEventListener('click', this._onCheckout);
    this.upsellBtn?.addEventListener('click', this._onUpsell);
  }

  _handleClick(event) {
    const item = event.target.closest('[data-cart-item]');
    if (!item) return;

    const qtyEl = item.querySelector('[data-qty-val]');
    if (event.target.closest('[data-qty-inc]')) {
      const next = Number(qtyEl?.textContent || 1) + 1;
      if (qtyEl) qtyEl.textContent = String(next);
      this.recalculate();
    } else if (event.target.closest('[data-qty-dec]')) {
      const next = Math.max(1, Number(qtyEl?.textContent || 1) - 1);
      if (qtyEl) qtyEl.textContent = String(next);
      this.recalculate();
    } else if (event.target.closest('[data-cart-remove]')) {
      item.remove();
      this.recalculate();
      this.el.dispatchEvent(new CustomEvent('boodoo:cart-remove', { bubbles: true }));
    }
  }

  _handleUpsell() {
    this.el.dispatchEvent(
      new CustomEvent('boodoo:cart-upsell-add', {
        bubbles: true,
        detail: { title: 'Cleaning Kit', price: 25 },
      })
    );
  }

  _handleClose() {
    this.el.dispatchEvent(new CustomEvent('boodoo:cart-close', { bubbles: true }));
  }

  _handleCheckout() {
    this.el.dispatchEvent(
      new CustomEvent('boodoo:cart-checkout', {
        bubbles: true,
        detail: this.getSummary(),
      })
    );
  }

  getSummary() {
    const items = Array.from(this.el.querySelectorAll('[data-cart-item]'));
    let count = 0;
    let total = 0;
    let compare = 0;

    items.forEach((item) => {
      const qty = Number(item.querySelector('[data-qty-val]')?.textContent || 1);
      const price = Number(item.getAttribute('data-price') || 0);
      const cmp = Number(item.getAttribute('data-compare') || price);
      count += qty;
      total += qty * price;
      compare += qty * cmp;
    });

    return { count, total, compare };
  }

  recalculate() {
    const { count, total, compare } = this.getSummary();
    if (this.countEl) this.countEl.textContent = String(count);
    document.querySelectorAll('[data-cart-trigger-count]').forEach((el) => {
      el.textContent = String(count);
    });
    if (this.totalEl) this.totalEl.textContent = `${this.currency}${total.toFixed(2)}`;
    if (this.compareEl) this.compareEl.textContent = `${this.currency}${compare.toFixed(2)}`;
  }

  dispose() {
    this.el.removeEventListener('click', this._onClick);
    this.closeBtn?.removeEventListener('click', this._onClose);
    this.checkoutBtn?.removeEventListener('click', this._onCheckout);
    this.upsellBtn?.removeEventListener('click', this._onUpsell);
  }
}

export function initMiniCartDrawers(root = document) {
  const nodes = root.querySelectorAll('[data-boodoo="mini-cart-drawer"]');
  return Array.from(nodes, (node) => new MiniCartDrawer(node));
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initMiniCartDrawers());
  } else {
    initMiniCartDrawers();
  }
}
