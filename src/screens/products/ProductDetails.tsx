import {
  SafeAreaView,
  StyleSheet,
  Text,
  Dimensions,
  View,
  Image,
  Pressable,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Colors from '../../constants/Colors';
import {
  ArrowLeft,
  Clock,
  Heart,
  Layers,
  MessageSquareMore,
  MinusCircle,
  Phone,
  PlusCircle,
  Share2,
  ShoppingBasket,
  Star,
} from 'lucide-react-native';
import { moreItems } from '../../data/beauty';
import { products } from '../../data/products';

const { width } = Dimensions.get('window');

interface Product {
  id: Number;
  name: String;
  imgPath: any;
  price: any;
  rating: any;
  sale: String;
  category: String;
}

const ProductDetails = ({ navigation, route }: any) => {
  const { productId } = route.params;
  const [showMore, setShowMore] = useState<Boolean>(false);
  const [product, setProduct] = useState<Product>();

  useEffect(() => {
    const response = products?.find(item => item?.id === productId);
    setProduct(response);
  }, [productId]);

  console.log(productId, product);
  const goBack = () => {
    navigation.goBack();
  };

  const handleShowMore = () => {
    setShowMore(!showMore);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: width / 2.5,
        }}>
        <View
          style={{
            height: width * 0.65,
            backgroundColor: Colors['light']?.LIGHT_GRAY,
          }}>
          <View
            style={{
              paddingHorizontal: 15,
              paddingVertical: 10,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={goBack}
              style={{
                height: 40,
                width: 40,
                borderRadius: 100,
                backgroundColor: Colors['light']?.WHITE,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <ArrowLeft size={22} color={Colors['light']?.BLACK} />
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
              <View
                style={{
                  height: 40,
                  width: 40,
                  borderRadius: 100,
                  backgroundColor: Colors['light']?.WHITE,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Heart size={22} color={Colors['light']?.PRIMARY} />
              </View>
              <View
                style={{
                  height: 40,
                  width: 40,
                  borderRadius: 100,
                  backgroundColor: Colors['light']?.WHITE,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Share2 size={22} color={Colors['light']?.PRIMARY} />
              </View>
            </View>
          </View>

          {/* ==== */}
          <View
            style={{
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Image
              source={product?.imgPath}
              style={{ height: 200, width: 200, resizeMode: 'contain' }}
            />
          </View>
        </View>
        <View style={{ marginTop: 12 }}>
          {/* ==== */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingHorizontal: 15,
            }}>
            <Text
              style={{
                fontWeight: '500',
                fontSize: 13,
                color: Colors['light']?.TEXT_HEADING,
              }}>
              {product?.category}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 15,
                backgroundColor: Colors['light']?.LIGHT_GRAY,
                borderRadius: 100,
                padding: 4,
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
                2
              </Text>
              <PlusCircle
                size={27}
                color={Colors['light']?.PRIMARY}
                fill={Colors['light']?.WHITE}
              />
            </View>
          </View>

          {/* ==== */}
          <View style={{ marginTop: 5, paddingHorizontal: 15 }}>
            <Text
              style={{
                fontWeight: '700',
                fontSize: 18,
                color: Colors['light']?.TEXT_HEADING,
              }}>
              {product?.name}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
                marginTop: 5,
              }}>
              <View
                style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                {[1, 2, 3, 4, 5]?.map(item => {
                  return (
                    <Star
                      key={item}
                      size={16}
                      color={Colors['light']?.SECONDRY}
                      fill={Colors['light']?.SECONDRY}
                    />
                  );
                })}
              </View>
              <Text
                style={{
                  fontWeight: '500',
                  fontSize: 14,
                  color: Colors['light']?.TEXT_HEADING,
                }}>
                {product?.rating} (364)
              </Text>
            </View>
          </View>

          {/* ==== */}
          <View
            style={{
              marginTop: 15,
              paddingHorizontal: 15,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <View
              style={{
                flexDirection: 'row',
                gap: 7,
                alignItems: 'center',
              }}>
              <Clock size={20} color={Colors['light']?.PRIMARY} />
              <Text
                style={{
                  fontWeight: '600',
                  fontSize: 14,
                  color: Colors['light']?.TEXT_HEADING,
                }}>
                15 Mins Away
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                gap: 7,
                alignItems: 'center',
              }}>
              <Layers size={20} color={Colors['light']?.PRIMARY} />
              <Text
                style={{
                  fontWeight: '600',
                  fontSize: 14,
                  color: Colors['light']?.TEXT_HEADING,
                }}>
                {Number(product?.id) * 3} Items Available
              </Text>
            </View>
          </View>

          {/* ==== */}
          <View style={{ marginTop: 15, paddingHorizontal: 15 }}>
            <Text
              style={{
                fontWeight: '600',
                fontSize: 15,
                color: Colors['light']?.TEXT_HEADING,
              }}>
              Details
            </Text>
            <Text
              style={{
                marginTop: 4,
                fontWeight: '400',
                fontSize: 14,
                color: Colors['light']?.TEXT_HEADING,
                lineHeight: 20,
                letterSpacing: 0.3,
              }}
              numberOfLines={showMore ? 0 : 3}>
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour, or randomised words which don't look even
              slightly believable. If you are going to use a passage of Lorem
              Ipsum, you need to be sure there isn't anything embarrassing
              hidden in the middle of text. All the Lorem Ipsum generators on
              the Internet tend to repeat predefined chunks as necessary, making
              this the first true generator on the Internet. It uses a
              dictionary of over 200 Latin words, combined with a handful of
              model sentence structures, to generate Lorem Ipsum which looks
              reasonable.
            </Text>
            <Pressable onPress={handleShowMore}>
              <Text
                style={{
                  fontWeight: '600',
                  fontSize: 14,
                  color: Colors['light']?.SECONDRY,
                }}>
                {showMore ? 'Read Less' : 'Read More'}
              </Text>
            </Pressable>
          </View>

          {/* ==== */}
          <View
            style={{
              marginTop: 20,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 15,
            }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Image
                source={require('../../assets/myProfile.png')}
                style={{
                  height: 60,
                  width: 60,
                  borderRadius: 100,
                  backgroundColor: '#f0fdfa',
                }}
                resizeMode="contain"
              />
              <View>
                <Text
                  style={{
                    fontWeight: '500',
                    color: Colors['light']?.TEXT_HEADING,
                    fontSize: 14,
                  }}>
                  Owner
                </Text>
                <Text
                  style={{
                    fontWeight: '700',
                    color: Colors['light']?.TEXT_HEADING,
                    fontSize: 16,
                  }}>
                  M Adil Latif
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View
                style={{
                  height: 50,
                  width: 50,
                  borderRadius: 100,
                  backgroundColor: '#fdf2f8',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <MessageSquareMore
                  size={24}
                  color={Colors['light']?.SECONDRY}
                />
              </View>
              <View
                style={{
                  height: 50,
                  width: 50,
                  borderRadius: 100,
                  backgroundColor: '#f0fdfa',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Phone size={24} color={Colors['light']?.PRIMARY} />
              </View>
            </View>
          </View>

          {/* ==== */}
          <View
            style={{
              width: '100%',
              marginTop: 25,
              height: 10,
              backgroundColor: Colors['light']?.LIGHT_GRAY,
            }}
          />

          {/* ==== */}
          <View style={{ marginTop: 20, paddingHorizontal: 15 }}>
            <Text
              style={{
                fontWeight: '600',
                fontSize: 15,
                color: Colors['light']?.TEXT_HEADING,
              }}>
              Similar Items
            </Text>
            <View
              style={{
                marginTop: 15,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              {moreItems?.map(item => {
                return (
                  <View
                    key={item?.id}
                    style={{
                      backgroundColor: '#f0fdfa',
                      height: 70,
                      width: 70,
                      borderRadius: 8,
                      justifyContent: 'center',
                      alignItems: 'center',
                      elevation: 8,
                      shadowColor: 'rgba(0,0,0,.4)',
                      borderWidth: 0.5,
                      borderColor: Colors['light']?.PRIMARY,
                    }}>
                    <Image
                      source={item?.imgPath}
                      style={{ height: 55, width: 55 }}
                      resizeMode="contain"
                    />
                  </View>
                );
              })}
            </View>
          </View>

          {/* ==== */}
        </View>
      </ScrollView>
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          margin: 10,
          borderRadius: 15,
          backgroundColor: Colors['light']?.PRIMARY,
          justifyContent: 'center',
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 15,
          }}>
          <View>
            <Text
              style={{
                fontWeight: '500',
                fontSize: 15,
                color: Colors['light']?.WHITE,
              }}>
              Total Price
            </Text>
            <Text
              style={{
                fontWeight: '800',
                fontSize: 19,
                color: Colors['light']?.WHITE,
              }}>
              ${product?.price}
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 15,
              backgroundColor: Colors['light']?.WHITE,
              height: 50,
              borderRadius: 10,
              paddingHorizontal: 20,
            }}>
            <ShoppingBasket size={26} color={Colors['light']?.PRIMARY} />
            <Text
              style={{
                fontWeight: '600',
                fontSize: 16,
                color: Colors['light']?.PRIMARY,
              }}>
              Add To Cart
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({});
