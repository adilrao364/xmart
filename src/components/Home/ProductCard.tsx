import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Colors from '../../constants/Colors';
import {Heart, Star} from 'lucide-react-native';

interface ProductCardProps {
  item: {
    id: Number;
    name: String;
    imgPath: any;
    price: any;
    rating: any;
    sale: String;
  };
  navigation: any;
}

const ProductCard: React.FC<ProductCardProps> = ({item, navigation}) => {
  const goToDetails = (productId: Number) => {
    navigation.navigate('ProductDetails', {
      productId,
    });
  };
  const saveProduct = (productId: Number) => {
    ToastAndroid.show('Item Saved Successfully', ToastAndroid.LONG);
  };
  const addProductIntoCard = (productId: Number) => {
    ToastAndroid.show('Item Added Into Cart', ToastAndroid.LONG);
  };

  return (
    <View
      style={{
        flex: 1,
        borderWidth: 0.5,
        borderColor: Colors['light']?.DARK_GRAY,
        margin: 8,
        borderRadius: 10,
        padding: 5,
        position: 'relative',
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          position: 'absolute',
          top: 4,
          zIndex: 9999,
          width: '100%',
          paddingLeft: 5,
        }}>
        {item?.sale !== '' ? (
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: Colors['light']?.RED,
              borderRadius: 6,
              paddingHorizontal: 4,
              paddingVertical: 1,
            }}>
            <Text
              style={{
                color: Colors['light']?.WHITE,
                fontWeight: '500',
                fontSize: 11,
              }}>
              {item?.sale} OFF
            </Text>
          </View>
        ) : (
          <View />
        )}
        <Pressable onPress={() => saveProduct(item?.id)}>
          <Heart size={20} color={Colors['light']?.PRIMARY} />
        </Pressable>
      </View>
      <Pressable onPress={() => goToDetails(item?.id)}>
        <View
          style={{
            backgroundColor: Colors['light']?.GRAY,
            height: 115,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 10,
          }}>
          <Image
            source={item?.imgPath}
            style={{height: 100}}
            resizeMode="contain"
          />
        </View>
      </Pressable>

      <View style={{padding: 5, marginTop: 4}}>
        <Pressable onPress={() => goToDetails(item?.id)}>
          <>
            <Text
              style={{
                fontWeight: '600',
                fontSize: 15,
                color: Colors['light']?.TEXT_HEADING,
              }}
              numberOfLines={1}>
              {item?.name}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 2,
              }}>
              <Text
                style={{
                  fontWeight: '700',
                  fontSize: 16,
                  color: Colors['light']?.PRIMARY,
                }}>
                ${item?.price}
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 3,
                }}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 14,
                    color: Colors['light']?.SECONDRY,
                  }}>
                  {item?.rating}
                </Text>
                <Star
                  size={13}
                  fill={Colors['light']?.YELLOW}
                  color={Colors['light']?.YELLOW}
                />
              </View>
            </View>
          </>
        </Pressable>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => addProductIntoCard(item?.id)}
          style={{
            borderWidth: 0.7,
            borderColor: Colors['light']?.SECONDRY,
            borderRadius: 7,
            paddingVertical: 7,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
          }}>
          <Text
            style={{
              fontWeight: '600',
              fontSize: 13,
              color: Colors['light']?.SECONDRY,
            }}>
            Add To Cart
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({});
