import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Home from './Home';
import Menu from './Menu';
import Dining from './Dining';
import Chef from './Chef';
import Filter from './Filter';
import { Dish } from '../components/types';

const Tab = createBottomTabNavigator();

export default function App() {
  const [menu, setMenu] = useState<Dish[]>([]);

  // ✅ use name for removing
  const handleRemove = (nameToRemove: string) => {
    setMenu((prev) =>
      prev.filter((dish) => (dish.name ?? '') !== nameToRemove)
    );
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'home';
            if (route.name === 'Home') iconName = 'home';
            else if (route.name === 'Menu') iconName = 'restaurant';
            else if (route.name === 'Dining') iconName = 'fast-food';
            else if (route.name === 'Chef') iconName = 'person';
            else if (route.name === 'Filter') iconName = 'filter';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home">
          {({ navigation }) => <Home menu={menu} navigation={navigation} />}
        </Tab.Screen>
        <Tab.Screen name="Menu">
          {({ navigation }) => (
            <Menu
              menu={menu}
              navigation={navigation}
              setMenu={setMenu}
              onRemove={handleRemove}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Dining">
          {({ navigation }) => (
            <Dining navigation={navigation} setMenu={setMenu} />
          )}
        </Tab.Screen>
        <Tab.Screen name="Chef">
          {({ navigation }) => (
            <Chef menu={menu} setMenu={setMenu} navigation={navigation} />
          )}
        </Tab.Screen>
        <Tab.Screen name="Filter">
          {({ navigation }) => <Filter menu={menu} navigation={navigation} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
