import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Dish } from '../components/types';
import DishItem from '../components/DishItem';

type ChefProps = {
  menu: Dish[];
  setMenu: React.Dispatch<React.SetStateAction<Dish[]>>;
  navigation: any;
};

const Chef: React.FC<ChefProps> = ({ menu, setMenu, navigation }) => {
  const handleRemove = (nameToRemove: string) => {
    setMenu((prevMenu) => prevMenu.filter((dish) => dish.name !== nameToRemove));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chef’s Menu Management 👨‍🍳</Text>

      {menu.length === 0 ? (
        <Text style={styles.emptyText}>No dishes added yet!</Text>
      ) : (
        <FlatList
          data={menu}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => <DishItem dish={item} onDelete={() => handleRemove(item.name)} />}
        />
      )}

      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('Dining')}>
        <Text style={styles.addText}>➕ Add New Dish</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Chef;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fffaf0', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 16 },
  emptyText: { fontSize: 16, textAlign: 'center', marginTop: 20, color: '#888' },
  addButton: { backgroundColor: '#FF8C00', padding: 12, borderRadius: 10, marginTop: 16 },
  addText: { textAlign: 'center', color: 'white', fontWeight: 'bold', fontSize: 16 },
});
