import React, { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Dish } from '../components/types';
import DishItem from '../components/DishItem';

type HomeScreenProps = {
  navigation: any;
  menu: Dish[];
};

const HomeScreen = ({ menu }: HomeScreenProps) => {
  const averages = useMemo(() => {
    const totals: Record<string, { sum: number; count: number }> = {
      Starters: { sum: 0, count: 0 },
      Mains: { sum: 0, count: 0 },
      Dessert: { sum: 0, count: 0 },
    };
    menu.forEach((dish) => {
      totals[dish.course].sum += dish.price;
      totals[dish.course].count += 1;
    });
    return {
      Starters: totals.Starters.count ? totals.Starters.sum / totals.Starters.count : 0,
      Mains: totals.Mains.count ? totals.Mains.sum / totals.Mains.count : 0,
      Dessert: totals.Dessert.count ? totals.Dessert.sum / totals.Dessert.count : 0,
    };
  }, [menu]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍴 Complete Menu</Text>

      <View style={styles.averageContainer}>
        <Text style={styles.avg}>Starters Avg: R{averages.Starters.toFixed(2)}</Text>
        <Text style={styles.avg}>Mains Avg: R{averages.Mains.toFixed(2)}</Text>
        <Text style={styles.avg}>Dessert Avg: R{averages.Dessert.toFixed(2)}</Text>
      </View>

      <FlatList
        data={menu}
        keyExtractor={(item) => String(item.id ?? Math.random())}
        renderItem={({ item }) => <DishItem dish={item} />}
        ListEmptyComponent={<Text style={styles.empty}>No dishes added yet 🍽️</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fffdf2' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  averageContainer: {
    marginBottom: 15,
    backgroundColor: '#FFF5E1',
    borderRadius: 8,
    padding: 10,
  },
  avg: { fontWeight: '600', color: '#333' },
  empty: { textAlign: 'center', color: '#888', marginTop: 40 },
});

export default HomeScreen;

