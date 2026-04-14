import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.category}>{product.category}</Text>
      <Text style={styles.price}>Rp {product.price.toLocaleString()}</Text>
      <Text style={styles.stock}>Stok: {product.stock}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => dispatch(addItem(product))}
      >
        <Text style={styles.buttonText}>+ Tambah ke Cart</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  category: { fontSize: 12, color: '#888', marginBottom: 4 },
  price: { fontSize: 15, color: '#e53935', fontWeight: '600', marginBottom: 4 },
  stock: { fontSize: 12, color: '#555', marginBottom: 10 },
  button: {
    backgroundColor: '#1976D2',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});

export default ProductCard;