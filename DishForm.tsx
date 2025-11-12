// @ts-nocheck
import React, { useState } from 'react';
import { View, TextInput, Text, Button, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Dish, Course } from '../types';

interface DishFormProps {
  menu: Dish[];
  setMenu: React.Dispatch<React.SetStateAction<Dish[]>>;
  navigation: any;
}

const DishForm: React.FC<DishFormProps> = ({ menu, setMenu, navigation }) => {
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<Course>('starter');
  const [price, setPrice] = useState('');

  const handleAddDish = () => {
    const newDish: Dish = {
      name: dishName,
      description,
      course,
      price: parseFloat(price),
    };
    setMenu([...menu, newDish]);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Dish Name:</Text>
      <TextInput style={styles.input} value={dishName} onChangeText={setDishName} />

      <Text style={styles.label}>Description:</Text>
      <TextInput style={styles.input} value={description} onChangeText={setDescription} />

      <Text style={styles.label}>Course:</Text>
      {/* @ts-ignore */}
      <Picker selectedValue={course} onValueChange={(itemValue: any) => setCourse(itemValue as Course)}>
        <Picker.Item label="Starter" value="starter" />
        <Picker.Item label="Main" value="main" />
        <Picker.Item label="Dessert" value="dessert" />
      </Picker>

      <Text style={styles.label}>Price:</Text>
      <TextInput style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" />

      <Button title="Add Dish" onPress={handleAddDish} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginVertical: 5 },
});

export default DishForm;