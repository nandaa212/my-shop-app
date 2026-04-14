import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const ProductListScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛒 Daftar Produk</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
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
});

export default ProductListScreen;