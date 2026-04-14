import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store/index';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProductListScreen from './src/screens/ProductListScreen';
import CartScreen from './src/screens/CartScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen
            name="Produk"
            component={ProductListScreen}
            options={{ tabBarLabel: '🏪 Produk' }}
          />
          <Tab.Screen
            name="Cart"
            component={CartScreen}
            options={{ tabBarLabel: '🛒 Cart' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
}