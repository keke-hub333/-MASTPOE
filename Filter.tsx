import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Course, Dish } from '../components/types';
import DishItem from '../components/DishItem';

type FilterScreenProps = {
  navigation: any;
  menu: Dish[];
};

const FilterScreen = ({ menu }: FilterScreenProps) => {
  const [filter, setFilter] = useState<Course | 'All'>('All');
  const filteredMenu = filter === 'All' ? menu : menu.filter((d) => d.course === filter);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filter by Course</Text>

      <View style={styles.buttonRow}>
        {['All', 'Starters', 'Mains', 'Dessert'].map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.filterButton, filter === c && styles.active]}
            onPress={() => setFilter(c as Course | 'All')}
          >
            <Text style={styles.filterText}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredMenu}
        keyExtractor={(item) => String(item.id ?? Math.random())}
        renderItem={({ item }) => <DishItem dish={item} />}
        ListEmptyComponent={<Text style={styles.empty}>No dishes in this category 🍽️</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 12 },
  filterButton: { backgroundColor: '#eee', padding: 10, borderRadius: 8 },
  active: { backgroundColor: '#FF8C00' },
  filterText: { fontWeight: '700' },
  empty: { textAlign: 'center', color: '#888', marginTop: 40 },
});

export default FilterScreen;

