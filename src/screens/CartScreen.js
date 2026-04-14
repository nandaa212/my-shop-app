import React from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';  // (1) Import hooks
import { clearCart } from '../store/cartSlice';
import CartItem from '../components/CartItem';

const CartScreen = () => {
  const dispatch = useDispatch();              // (2) Inisialisasi dispatch
  const items = useSelector((state) => state.cart.items);   // (3) Selector untuk items
  const total = useSelector((state) => state.cart.total);   // (4) Selector untuk total

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🧺 Keranjang Belanja</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>Keranjang masih kosong</Text>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CartItem item={item} />}
          />
          <View style={styles.footer}>
            <Text style={styles.total}>Total: Rp {total.toLocaleString()}</Text>
            <Button
              title="Kosongkan"
              onPress={() => dispatch(clearCart())}  // (5) Dispatch clearCart
              color="#e53935"
            />
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 16,
    backgroundColor: '#1976D2',
    color: '#fff',
  },
  empty: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#888',
  },
  footer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
});

export default CartScreen;