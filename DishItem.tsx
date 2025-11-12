import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Dish } from './types';

type DishItemProps = {
  dish: Dish;
  onDelete?: (id?: number) => void;
};

const DishItem = ({ dish, onDelete }: DishItemProps) => {
  return (
    <View style={styles.card}>
      {dish.image && (
        <Image source={{ uri: dish.image }} style={styles.image} resizeMode="cover" />
      )}

      <View style={styles.row}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.price}>R{dish.price.toFixed(2)}</Text>
      </View>

      <Text style={styles.course}>{dish.course}</Text>
      <Text style={styles.desc}>{dish.description}</Text>

      {onDelete && (
        <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(dish.id)}>
          <Text style={styles.deleteText}>Remove ❌</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFDF4',
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontWeight: 'bold', fontSize: 18, color: '#333' },
  price: { fontWeight: 'bold', color: '#FF8C00' },
  course: { color: '#666', marginTop: 4, fontStyle: 'italic' },
  desc: { marginTop: 6, color: '#444' },
  deleteBtn: {
    marginTop: 10,
    backgroundColor: '#e74c3c',
    padding: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  deleteText: { color: '#fff', fontWeight: 'bold' },
});

export default DishItem;
