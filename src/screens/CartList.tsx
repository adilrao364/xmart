import {Image, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Colors from '../constants/Colors';
import {MinusCircle, PlusCircle, Trash2} from 'lucide-react-native';
import CartItem from '../components/CartList/CartItem';

const CartList = () => {
  return (
    <SafeAreaView
      style={{
        backgroundColor: Colors['light']?.GRAY,
        flex: 1,
      }}>
      <View style={{paddingHorizontal: 15, gap: 20, marginTop: 20}}>
        <CartItem />
        <CartItem />
        <CartItem />
        <CartItem />
      </View>
    </SafeAreaView>
  );
};

export default CartList;

const styles = StyleSheet.create({});
