import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Course, Dish } from '../components/types';

type DiningProps = {
  navigation: any;
  setMenu: React.Dispatch<React.SetStateAction<Dish[]>>;
};

const Dining: React.FC<DiningProps> = ({ navigation, setMenu }) => {
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<Course>('Starters');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  const handleAddDish = () => {
    if (!dishName || !description || !price) {
      alert('Please fill in all fields');
      return;
    }

    const newDish: Dish = {
      name: dishName,
      description,
      course,
      price: parseFloat(price),
      image,
    };

    setMenu((prevMenu) => [...prevMenu, newDish]);

    setDishName('');
    setDescription('');
    setCourse('Starters');
    setPrice('');
    setImage('');

    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🍽️ Add a New Dish</Text>

      <TextInput placeholder="Dish Name" value={dishName} onChangeText={setDishName} style={styles.input} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={styles.input} />

      <Text style={styles.label}>Select Course:</Text>
      <Picker selectedValue={course} onValueChange={(itemValue) => setCourse(itemValue as Course)} style={styles.picker}>
        <Picker.Item label="Starters" value="Starters" />
        <Picker.Item label="Mains" value="Mains" />
        <Picker.Item label="Dessert" value="Dessert" />
      </Picker>

      <TextInput placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Image URL (optional)" value={image} onChangeText={setImage} style={styles.input} />

      <Button title="Add Dish" color="#FF8C00" onPress={handleAddDish} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#FF8C00', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginVertical: 8, borderRadius: 5 },
  label: { fontWeight: 'bold', marginTop: 10, color: '#555' },
  picker: { borderWidth: 1, borderColor: '#ccc', marginBottom: 15 },
});

export default Dining;




