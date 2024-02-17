import {Image, StyleSheet, Text, View, useColorScheme} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import {Heart, Home as HomeIcon, Search, UserRound} from 'lucide-react-native';
import SearchProducts from '../screens/SearchProducts';
import CartList from '../screens/CartList';
import SavedList from '../screens/SavedList';
import Profile from '../screens/Profile';
import CustomTab from './CustomTab';
import Colors from '../constants/Colors';

const Tab = createBottomTabNavigator();

const TabRoutes = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 0.5,
          borderColor: 'rgba(0,0,0,.15)',
        },
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({focused}) => (
            <CustomTab IconName={HomeIcon} focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="SearchProducts"
        component={SearchProducts}
        options={{
          headerShown: false,
          tabBarIcon: ({focused}) => {
            return <CustomTab IconName={Search} focused={focused} />;
          },
        }}
      />
      <Tab.Screen
        name="CartList"
        component={CartList}
        options={{
          title: 'Shopping Cart',
          tabBarIcon: ({focused}) => {
            return (
              <View
                style={{
                  borderWidth: 6,
                  borderColor: '#fff',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 50,
                  width: 75,
                  height: 75,
                  borderRadius: 100,
                  overflow: 'hidden',
                  elevation: 12,
                  shadowColor: 'rgba(0,0,0,.6)',
                  shadowOffset: {
                    width: 0,
                    height: 6,
                  },
                  shadowOpacity: 0.37,
                  shadowRadius: 7.49,
                }}>
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    height: '100%',
                    borderRadius: 100,
                    backgroundColor: Colors['light']?.SECONDRY,
                  }}>
                  <Image
                    source={require('../assets/icons_img/cart.png')}
                    resizeMode="contain"
                  />
                </View>
              </View>
            );
          },
        }}
      />
      <Tab.Screen
        name="SavedList"
        component={SavedList}
        options={{
          title: 'Saved Products',
          tabBarIcon: ({focused}) => {
            return <CustomTab IconName={Heart} focused={focused} />;
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          headerShown: false,
          tabBarIcon: ({focused}) => {
            return <CustomTab IconName={UserRound} focused={focused} />;
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default TabRoutes;

const styles = StyleSheet.create({});
