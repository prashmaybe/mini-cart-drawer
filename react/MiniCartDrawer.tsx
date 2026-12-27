import React, { useState } from 'react';
import '../html/mini-cart-drawer.css';

export interface CartItem {
  id: string;
  title: string;
  variant: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  imageUrl: string;
}

export interface MiniCartDrawerProps {
  initialItems?: CartItem[];
  currency?: string;
  id?: string;
  onCheckout?: (summary: { count: number; total: number; compareTotal: number; items: CartItem[] }) => void;
  onUpsellAdd?: (item: { title: string; price: number }) => void;
  onClose?: () => void;
  className?: string;
}

const DEFAULT_ITEMS: CartItem[] = [
  {
    id: '1',
    title: 'Howea forsteriana',
    variant: 'Black / Small',
    price: 60,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '2',
    title: 'Cavendish Banana',
    variant: 'Black / Small',
    price: 39,
    compareAtPrice: 60,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '3',
    title: 'Fiscus abidjan',
    variant: 'Black / Small',
    price: 150,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=200&q=80',
  },
];

export function MiniCartDrawer({
  initialItems = DEFAULT_ITEMS,
  currency = '€',
  id = 'miniCartOffcanvas',
  onCheckout,
  onUpsellAdd,
  onClose,
  className = '',
}: MiniCartDrawerProps) {
  const [items, setItems] = useState<CartItem[]>(initialItems);
  const [open, setOpen] = useState(false);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const compareTotal = items.reduce(
    (sum, item) => sum + (item.compareAtPrice ?? item.price) * item.quantity,
    0
  );

  const updateQty = (itemId: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleClose = () => {
    setOpen(false);
    onClose?.();
  };

  return (
    <>
      <button
        type="button"
        className="btn btn-dark rounded-pill d-inline-flex align-items-center gap-0.5"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <i className="hi-cart" aria-hidden="true" />
        <span>Cart</span>
        <span className="badge bg-light text-dark rounded-pill">{count}</span>
      </button>

      <aside
        id={id}
        className={`boodoo-mini-cart offcanvas offcanvas-end shadow-lg${open ? ' show' : ''} ${className}`.trim()}
        tabIndex={-1}
        aria-labelledby={`${id}Label`}
      >
        <div className="offcanvas-header border-bottom">
          <div className="d-flex align-items-center gap-0.5">
            <h2 id={`${id}Label`} className="offcanvas-title fs-xl fw-semibold mb-0">Cart</h2>
            <span className="badge bg-dark text-white rounded-pill">{count}</span>
          </div>
          <button type="button" className="btn-close" aria-label="Close cart" onClick={handleClose} />
        </div>

        <div className="offcanvas-body d-flex flex-column gap-1">
          <div className="d-flex flex-column gap-0.5">
            <p className="fs-xs mb-0"><span>Shop {currency}99.00 more for Free shipping</span></p>
            <div className="d-flex align-items-center gap-0.5">
              <div className="progress boodoo-mini-cart__progress flex-grow-1 rounded-pill" role="progressbar" aria-label="Free shipping progress" aria-valuenow={45} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress-bar boodoo-mini-cart__progress-bar rounded-pill" />
              </div>
              <span className="badge bg-light text-muted rounded-pill" aria-hidden="true">
                <i className="hi-truck fs-xs" aria-hidden="true" />
              </span>
            </div>
          </div>

          <div className="d-flex flex-column gap-1">
            {items.map((item) => (
              <article key={item.id} className="d-flex align-items-start gap-1">
                <img src={item.imageUrl} alt={item.title} className="boodoo-mini-cart__thumb rounded-2" />
                <div className="flex-grow-1 min-w-0">
                  <p className="fs-sm fw-medium mb-0"><span>{item.title}</span></p>
                  <p className="fs-sm mb-0">
                    <span>{currency}{item.price.toFixed(2)}</span>
                    {item.compareAtPrice && item.compareAtPrice > item.price && (
                      <small className="text-muted text-decoration-line-through ms-0.5">
                        {currency}{item.compareAtPrice.toFixed(2)}
                      </small>
                    )}
                  </p>
                  <p className="fs-xs text-muted mb-0"><span>{item.variant}</span></p>
                </div>
                <div className="d-flex flex-column align-items-center gap-0.5">
                  <div className="d-flex align-items-center">
                    <button type="button" className="btn btn-sm p-0 px-0.5 border-0" aria-label="Decrease quantity" onClick={() => updateQty(item.id, -1)}>−</button>
                    <span className="boodoo-mini-cart__qty border rounded-2 fs-xs">{item.quantity}</span>
                    <button type="button" className="btn btn-sm p-0 px-0.5 border-0" aria-label="Increase quantity" onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                  <button type="button" className="btn btn-link btn-sm p-0 text-muted text-decoration-none fs-xs" onClick={() => removeItem(item.id)}>
                    <span>Remove</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="d-flex flex-column gap-0.5 pt-0.5">
            <div className="d-flex align-items-center justify-content-between">
              <p className="fs-sm fw-semibold mb-0"><span>Customers Also Bought</span></p>
              <div className="d-flex align-items-center gap-0.5">
                <button type="button" className="btn btn-sm p-0 border-0 text-muted" aria-label="Previous recommendation">
                  <i className="hi-chevron-left fs-xs" aria-hidden="true" />
                </button>
                <button type="button" className="btn btn-sm p-0 border-0" aria-label="Next recommendation">
                  <i className="hi-chevron-right fs-xs" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="card border-0 bg-light rounded-3">
              <div className="card-body p-0.5 d-flex align-items-center gap-0.5">
                <img
                  src="https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=160&q=80"
                  alt="Cleaning Kit"
                  className="boodoo-mini-cart__upsell-thumb rounded-2"
                />
                <div className="flex-grow-1 min-w-0">
                  <p className="fs-sm fw-medium mb-0"><span>Cleaning Kit</span></p>
                  <p className="fs-xs text-muted mb-0"><span>{currency}25.00</span></p>
                </div>
                <button
                  type="button"
                  className="btn btn-dark btn-sm rounded-pill px-1"
                  onClick={() => onUpsellAdd?.({ title: 'Cleaning Kit', price: 25 })}
                >
                  <span>+ ADD</span>
                </button>
              </div>
            </div>
          </div>

          <footer className="mt-auto pt-1 border-top d-flex flex-column gap-1">
            <div className="d-flex align-items-baseline justify-content-between">
              <span className="fs-md fw-medium">Total</span>
              <div className="d-flex align-items-baseline gap-0.5">
                <span className="fs-lg fw-semibold">{currency}{total.toFixed(2)}</span>
                {compareTotal > total && (
                  <small className="text-muted text-decoration-line-through">{currency}{compareTotal.toFixed(2)}</small>
                )}
              </div>
            </div>

            <button
              type="button"
              className="btn btn-dark btn-lg rounded-pill w-100 fw-semibold text-uppercase"
              onClick={() => onCheckout?.({ count, total, compareTotal, items })}
            >
              <span>Checkout</span>
            </button>

            <div className="d-flex flex-wrap justify-content-center align-items-center gap-1 text-muted">
              <i className="hi-visa fs-xl" aria-label="Visa" />
              <i className="hi-master-card fs-xl" aria-label="Mastercard" />
              <i className="hi-applepay fs-xl" aria-label="Apple Pay" />
              <i className="hi-paypal fs-xl" aria-label="PayPal" />
              <i className="hi-stripe fs-xl" aria-label="Stripe" />
              <i className="hi-credit-card1 fs-xl" aria-label="Credit Card" />
            </div>
          </footer>
        </div>
      </aside>
    </>
  );
}

export default MiniCartDrawer;
