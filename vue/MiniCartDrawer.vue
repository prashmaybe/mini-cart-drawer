<script setup lang="ts">
import { computed, ref } from 'vue';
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

const props = withDefaults(
  defineProps<{
    currency?: string;
    id?: string;
  }>(),
  {
    currency: '€',
    id: 'miniCartOffcanvas',
  }
);

const emit = defineEmits<{
  (e: 'checkout', payload: { count: number; total: number; compareTotal: number; items: CartItem[] }): void;
  (e: 'upsell-add', payload: { title: string; price: number }): void;
  (e: 'close'): void;
}>();

const open = ref(false);
const items = ref<CartItem[]>([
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
]);

const count = computed(() => items.value.reduce((s, i) => s + i.quantity, 0));
const total = computed(() => items.value.reduce((s, i) => s + i.price * i.quantity, 0));
const compareTotal = computed(() =>
  items.value.reduce((s, i) => s + (i.compareAtPrice ?? i.price) * i.quantity, 0)
);

function updateQty(itemId: string, delta: number) {
  const item = items.value.find((i) => i.id === itemId);
  if (item) item.quantity = Math.max(1, item.quantity + delta);
}

function removeItem(itemId: string) {
  items.value = items.value.filter((i) => i.id !== itemId);
}

function handleClose() {
  open.value = false;
  emit('close');
}
</script>

<template>
  <button
    type="button"
    class="btn btn-dark rounded-pill d-inline-flex align-items-center gap-0.5"
    :aria-controls="props.id"
    :aria-expanded="open"
    @click="open = true"
  >
    <i class="hi-cart" aria-hidden="true"></i>
    <span>Cart</span>
    <span class="badge bg-light text-dark rounded-pill">{{ count }}</span>
  </button>

  <aside
    :id="props.id"
    class="boodoo-mini-cart offcanvas offcanvas-end shadow-lg"
    :class="{ show: open }"
    tabindex="-1"
    :aria-labelledby="`${props.id}Label`"
  >
    <div class="offcanvas-header border-bottom">
      <div class="d-flex align-items-center gap-0.5">
        <h2 :id="`${props.id}Label`" class="offcanvas-title fs-xl fw-semibold mb-0">Cart</h2>
        <span class="badge bg-dark text-white rounded-pill">{{ count }}</span>
      </div>
      <button type="button" class="btn-close" aria-label="Close cart" @click="handleClose" />
    </div>

    <div class="offcanvas-body d-flex flex-column gap-1">
      <div class="d-flex flex-column gap-0.5">
        <p class="fs-xs mb-0"><span>Shop {{ props.currency }}99.00 more for Free shipping</span></p>
        <div class="d-flex align-items-center gap-0.5">
          <div class="progress boodoo-mini-cart__progress flex-grow-1 rounded-pill" role="progressbar" aria-label="Free shipping progress" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar boodoo-mini-cart__progress-bar rounded-pill"></div>
          </div>
          <span class="badge bg-light text-muted rounded-pill" aria-hidden="true">
            <i class="hi-truck fs-xs" aria-hidden="true"></i>
          </span>
        </div>
      </div>

      <div class="d-flex flex-column gap-1">
        <article v-for="item in items" :key="item.id" class="d-flex align-items-start gap-1">
          <img :src="item.imageUrl" :alt="item.title" class="boodoo-mini-cart__thumb rounded-2" />
          <div class="flex-grow-1 min-w-0">
            <p class="fs-sm fw-medium mb-0"><span>{{ item.title }}</span></p>
            <p class="fs-sm mb-0">
              <span>{{ props.currency }}{{ item.price.toFixed(2) }}</span>
              <small v-if="item.compareAtPrice && item.compareAtPrice > item.price" class="text-muted text-decoration-line-through ms-0.5">
                {{ props.currency }}{{ item.compareAtPrice.toFixed(2) }}
              </small>
            </p>
            <p class="fs-xs text-muted mb-0"><span>{{ item.variant }}</span></p>
          </div>
          <div class="d-flex flex-column align-items-center gap-0.5">
            <div class="d-flex align-items-center">
              <button type="button" class="btn btn-sm p-0 px-0.5 border-0" aria-label="Decrease quantity" @click="updateQty(item.id, -1)">−</button>
              <span class="boodoo-mini-cart__qty border rounded-2 fs-xs">{{ item.quantity }}</span>
              <button type="button" class="btn btn-sm p-0 px-0.5 border-0" aria-label="Increase quantity" @click="updateQty(item.id, 1)">+</button>
            </div>
            <button type="button" class="btn btn-link btn-sm p-0 text-muted text-decoration-none fs-xs" @click="removeItem(item.id)">
              <span>Remove</span>
            </button>
          </div>
        </article>
      </div>

      <div class="d-flex flex-column gap-0.5 pt-0.5">
        <div class="d-flex align-items-center justify-content-between">
          <p class="fs-sm fw-semibold mb-0"><span>Customers Also Bought</span></p>
          <div class="d-flex align-items-center gap-0.5">
            <button type="button" class="btn btn-sm p-0 border-0 text-muted" aria-label="Previous recommendation">
              <i class="hi-chevron-left fs-xs" aria-hidden="true"></i>
            </button>
            <button type="button" class="btn btn-sm p-0 border-0" aria-label="Next recommendation">
              <i class="hi-chevron-right fs-xs" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div class="card border-0 bg-light rounded-3">
          <div class="card-body p-0.5 d-flex align-items-center gap-0.5">
            <img
              src="https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=160&q=80"
              alt="Cleaning Kit"
              class="boodoo-mini-cart__upsell-thumb rounded-2"
            />
            <div class="flex-grow-1 min-w-0">
              <p class="fs-sm fw-medium mb-0"><span>Cleaning Kit</span></p>
              <p class="fs-xs text-muted mb-0"><span>{{ props.currency }}25.00</span></p>
            </div>
            <button
              type="button"
              class="btn btn-dark btn-sm rounded-pill px-1"
              @click="emit('upsell-add', { title: 'Cleaning Kit', price: 25 })"
            >
              <span>+ ADD</span>
            </button>
          </div>
        </div>
      </div>

      <footer class="mt-auto pt-1 border-top d-flex flex-column gap-1">
        <div class="d-flex align-items-baseline justify-content-between">
          <span class="fs-md fw-medium">Total</span>
          <div class="d-flex align-items-baseline gap-0.5">
            <span class="fs-lg fw-semibold">{{ props.currency }}{{ total.toFixed(2) }}</span>
            <small v-if="compareTotal > total" class="text-muted text-decoration-line-through">
              {{ props.currency }}{{ compareTotal.toFixed(2) }}
            </small>
          </div>
        </div>

        <button
          type="button"
          class="btn btn-dark btn-lg rounded-pill w-100 fw-semibold text-uppercase"
          @click="emit('checkout', { count, total, compareTotal, items })"
        >
          <span>Checkout</span>
        </button>

        <div class="d-flex flex-wrap justify-content-center align-items-center gap-1 text-muted">
          <i class="hi-visa fs-xl" aria-label="Visa"></i>
          <i class="hi-master-card fs-xl" aria-label="Mastercard"></i>
          <i class="hi-applepay fs-xl" aria-label="Apple Pay"></i>
          <i class="hi-paypal fs-xl" aria-label="PayPal"></i>
          <i class="hi-stripe fs-xl" aria-label="Stripe"></i>
          <i class="hi-credit-card1 fs-xl" aria-label="Credit Card"></i>
        </div>
      </footer>
    </div>
  </aside>
</template>
