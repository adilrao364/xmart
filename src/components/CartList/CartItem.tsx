import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {MinusCircle, PlusCircle, Trash2} from 'lucide-react-native';
import Colors from '../../constants/Colors';

interface CardItemProps {
  item: {
    id: Number;
    name: String;
    imgPath: any;
    price: any;
    rating: any;
    sale: String;
  };
}

const CartItem: React.FC<CardItemProps> = ({item}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        borderRadius: 10,
        backgroundColor: '#fff',
        padding: 5,
        elevation: 7,
        shadowColor: 'rgba(0,0,0,.35)',
        shadowOffset: {
          width: 0,
          height: 6,
        },
        shadowOpacity: 0.37,
        shadowRadius: 7.49,
      }}>
      {item?.sale !== '' && (
        <View
          style={{
            position: 'absolute',
            top: 5,
            left: 5,
            zIndex: 9999,
            backgroundColor: Colors['light']?.SECONDRY,
            paddingHorizontal: 4,
            paddingVertical: 1,
            borderRadius: 3,
          }}>
          <Text
            style={{
              fontWeight: '500',
              color: Colors['light']?.WHITE,
              fontSize: 11,
            }}>
            {item?.sale}% OFF
          </Text>
        </View>
      )}
      <View
        style={{
          width: 110,
          backgroundColor: Colors['light']?.LIGHT_GRAY,
          borderRadius: 10,
          overflow: 'hidden',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          source={item?.imgPath}
          style={{height: 110, width: 100}}
          resizeMode="contain"
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          flex: 1,
          paddingHorizontal: 10,
        }}>
        <View style={{justifyContent: 'space-between', paddingVertical: 5}}>
          <View>
            <Text
              style={{
                fontWeight: '700',
                color: Colors['light']?.TEXT_HEADING,
                fontSize: 15,
                letterSpacing: 0.3,
              }}>
              {item?.name}
            </Text>
            <Text
              style={{
                fontWeight: '700',
                color: Colors['light']?.PRIMARY,
                fontSize: 15,
                letterSpacing: 0.3,
                marginTop: 4,
              }}>
              ${item?.price}
            </Text>
          </View>
          <Trash2 size={22} color="#f87171" />
        </View>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingVertical: 5,
          }}>
          <MinusCircle
            size={27}
            color={Colors['light']?.SECONDRY}
            fill={Colors['light']?.WHITE}
          />
          <Text
            style={{
              fontWeight: '600',
              fontSize: 16,
              color: Colors['light']?.TEXT_HEADING,
            }}>
            02
          </Text>
          <PlusCircle
            size={27}
            color={Colors['light']?.PRIMARY}
            fill={Colors['light']?.WHITE}
          />
        </View>
      </View>
    </View>
  );
};

export default CartItem;

const styles = StyleSheet.create({});
