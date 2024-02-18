import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import GetStarted from '../screens/GetStarted';
import TabRoutes from './TabRoutes';
import AllCategories from '../screens/categories/AllCategories';
import PopularDeals from '../screens/products/PopularDeals';
import ProductDetails from '../screens/products/ProductDetails';
import Notifications from '../screens/Notifications';

const Stack = createNativeStackNavigator();

const AppRoutes = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerBackTitleVisible:false
    }}>
      {/* Main Routes */}
      <Stack.Screen
        name="GetStarted"
        component={GetStarted}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TabRoutes"
        component={TabRoutes}
        options={{headerShown: false}}
      />

      {/* Other Routes */}
      <Stack.Screen
        name="AllCategories"
        component={AllCategories}
        options={{
          headerTitle: 'Categories',
        }}
      />
      <Stack.Screen
        name="PopularDeals"
        component={PopularDeals}
        options={{
          headerTitle: 'Popular Deals',
        }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{headerShown: false}}
      />
      <Stack.Screen name="Notifications" component={Notifications} />
    </Stack.Navigator>
  );
};

export default AppRoutes;
