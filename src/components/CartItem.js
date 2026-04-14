import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { removeItem } from '../store/cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.qty}>Qty: {item.quantity}</Text>
        <Text style={styles.price}>Rp {(item.price * item.quantity).toLocaleString()}</Text>
      </View>
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => dispatch(removeItem(item.id))}
      >
        <Text style={styles.removeText}>Hapus</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginVertical: 6,
    marginHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
  },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: 'bold' },
  qty: { fontSize: 13, color: '#555' },
  price: { fontSize: 14, color: '#e53935' },
  removeBtn: {
    backgroundColor: '#ef5350',
    padding: 8,
    borderRadius: 6,
  },
  removeText: { color: '#fff', fontWeight: 'bold' },
});

export default CartItem;