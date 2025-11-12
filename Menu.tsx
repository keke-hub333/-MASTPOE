import React from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { Dish } from '../components/types';
import DishItem from '../components/DishItem';

type MenuScreenProps = {
  menu: Dish[];
  setMenu: React.Dispatch<React.SetStateAction<Dish[]>>;
  navigation: any;
  onRemove: (nameToRemove: string) => void;
};

const Menu: React.FC<MenuScreenProps> = ({ menu, navigation, onRemove }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chef’s Menu</Text>
      <Text style={styles.subtitle}>Total Dishes: {menu.length}</Text>

      <FlatList
        data={menu}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <DishItem dish={item} onDelete={() => onRemove(item.name)} />}
        ListEmptyComponent={<Text style={styles.empty}>No dishes yet. Add one below!</Text>}
      />

      <Button title="Add New Dish" color="#FF8C00" onPress={() => navigation.navigate('Dining')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#FF8C00', textAlign: 'center', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#888', textAlign: 'center', marginBottom: 15 },
  empty: { textAlign: 'center', color: '#aaa', marginTop: 50 },
});

export default Menu;


