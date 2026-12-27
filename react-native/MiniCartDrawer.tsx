import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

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
  dark?: boolean;
  onCheckout?: (summary: { count: number; total: number }) => void;
  onClose?: () => void;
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
];

export function MiniCartDrawer({
  initialItems = DEFAULT_ITEMS,
  currency = '€',
  dark = false,
  onCheckout,
  onClose,
}: MiniCartDrawerProps) {
  const [items, setItems] = useState(initialItems);
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <View style={[styles.card, dark ? styles.cardDark : styles.cardLight]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, dark ? styles.textDark : styles.textLight]}>Cart</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{count}</Text>
          </View>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Close cart" onPress={onClose}>
          <Text style={[styles.closeText, dark ? styles.textDark : styles.textLight]}>×</Text>
        </Pressable>
      </View>

      <View style={styles.list}>
        {items.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            <Image source={{ uri: item.imageUrl }} style={styles.thumb} />
            <View style={styles.itemInfo}>
              <Text style={[styles.itemTitle, dark ? styles.textDark : styles.textLight]}>{item.title}</Text>
              <Text style={[styles.itemPrice, dark ? styles.textDark : styles.textLight]}>
                {currency}{item.price.toFixed(2)}
              </Text>
              <Text style={[styles.itemVariant, dark ? styles.mutedDark : styles.mutedLight]}>{item.variant}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => setItems((prev) => prev.filter((i) => i.id !== item.id))}
            >
              <Text style={[styles.removeText, dark ? styles.mutedDark : styles.mutedLight]}>Remove</Text>
            </Pressable>
          </View>
        ))}
      </View>

      <View style={[styles.footer, dark ? styles.footerDark : styles.footerLight]}>
        <View style={styles.totalRow}>
          <Text style={[styles.totalLabel, dark ? styles.textDark : styles.textLight]}>Total</Text>
          <Text style={[styles.totalValue, dark ? styles.textDark : styles.textLight]}>
            {currency}{total.toFixed(2)}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          style={styles.checkoutBtn}
          onPress={() => onCheckout?.({ count, total })}
        >
          <Text style={styles.checkoutText}>CHECKOUT</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cardLight: {
    backgroundColor: '#ffffff',
  },
  cardDark: {
    backgroundColor: '#161b26',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  countBadge: {
    backgroundColor: '#111827',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  countText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  closeText: {
    fontSize: 24,
  },
  list: {
    paddingHorizontal: 20,
    gap: 14,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  itemPrice: {
    fontSize: 14,
  },
  itemVariant: {
    fontSize: 12,
  },
  removeText: {
    fontSize: 12,
  },
  footer: {
    marginTop: 20,
    padding: 20,
    borderTopWidth: 1,
    gap: 14,
  },
  footerLight: {
    borderTopColor: '#e5e7eb',
  },
  footerDark: {
    borderTopColor: '#2d3548',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  checkoutBtn: {
    backgroundColor: '#1f1f1f',
    borderRadius: 999,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.8,
  },
  textLight: {
    color: '#111827',
  },
  textDark: {
    color: '#f7f8fb',
  },
  mutedLight: {
    color: '#6b7280',
  },
  mutedDark: {
    color: '#9ca3af',
  },
});

export default MiniCartDrawer;
