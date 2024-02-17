import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Colors from '../constants/Colors';
import CartItem from '../components/CartList/CartItem';
import {products} from '../data/products';
import {ShoppingBasket} from 'lucide-react-native';

const CartList = () => {
  const renderCartProducts = ({item}: any) => <CartItem item={item} />;

  return (
    <SafeAreaView
      style={{
        backgroundColor: Colors['light']?.GRAY,
        flex: 1,
      }}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={products?.slice(0, 3)}
        renderItem={renderCartProducts}
        keyExtractor={item => item?.id?.toString()}
        contentContainerStyle={{
          paddingBottom: 20,
          paddingHorizontal: 15,
          rowGap: 25,
          marginTop: 20,
        }}
      />
      <View
        style={{
          backgroundColor: Colors['light']?.LIGHT_GRAY,
          position: 'absolute',
          bottom: 0,
          paddingBottom: 60,
          width: '100%',
          paddingHorizontal: 15,
          gap: 10,
          paddingTop: 20,
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              fontWeight: '400',
              fontSize: 13,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            Total Items
          </Text>
          <Text
            style={{
              fontWeight: '600',
              fontSize: 13,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            02
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              fontWeight: '400',
              fontSize: 13,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            Sub Total
          </Text>
          <Text
            style={{
              fontWeight: '600',
              fontSize: 13,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            $84.9
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              fontWeight: '400',
              fontSize: 13,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            Delivery Fee
          </Text>
          <Text
            style={{
              fontWeight: '600',
              fontSize: 13,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            $.40
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              fontWeight: '400',
              fontSize: 13,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            Discount
          </Text>
          <Text
            style={{
              fontWeight: '600',
              fontSize: 13,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            $12.90
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <View>
            <Text
              style={{
                fontWeight: '700',
                fontSize: 14,
                color: Colors['light']?.TEXT_HEADING,
              }}>
              Total Cost
            </Text>
            <Text
              style={{
                fontWeight: '700',
                fontSize: 17,
                color: Colors['light']?.PRIMARY,
              }}>
              $71.60
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: Colors['light']?.PRIMARY,
              height: 50,
              borderRadius: 10,
              paddingHorizontal: 20,
            }}>
            <Text
              style={{
                fontWeight: '600',
                fontSize: 16,
                color: Colors['light']?.WHITE,
              }}>
              Checkout To Proceed
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CartList;

const styles = StyleSheet.create({});
