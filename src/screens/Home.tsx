import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  MapPinned,
  Mic,
  Search,
} from 'lucide-react-native';
import Colors from '../constants/Colors';
import Category from '../components/Home/Category';
import {categories} from '../data/categories';
import {deals} from '../data/deals';
import ProductCard from '../components/Home/ProductCard';
import {products} from '../data/products';
import {topBrands} from '../data/topBrands';
import {beauty} from '../data/beauty';

const Home = ({navigation}: any) => {
  const goToAllCategories = () => {
    navigation.navigate('AllCategories');
  };
  const goToAllPopularDeals = () => {
    navigation.navigate('PopularDeals');
  };
  const goToNotifications = () => {
    navigation.navigate('Notifications');
  };

  const renderProducts = ({item, index}: any) => {
    if (item?.name !== '') {
      return <ProductCard item={item} navigation={navigation} />;
    } else {
      return (
        <View style={{backgroundColor: 'trnasparent', flex: 1, margin: 10}} />
      );
    }
  };

  const formateData = (dataList: any, cols: any) => {
    const totalRows = Math.floor(dataList?.length / cols);
    let totalLastRow = dataList.length - totalRows * cols;

    while (totalLastRow !== 0 && totalLastRow !== cols) {
      dataList?.push({id: 0, name: '', imgPath: ''});
      totalLastRow++;
    }
    return dataList;
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 15,
          paddingVertical: 10,
        }}>
        <Image
          source={require('../assets/logo.png')}
          style={{height: 45, width: 115}}
          resizeMode="contain"
        />
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 20}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-end',
              gap: 3,
            }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: '500',
                color: Colors['light']?.TEXT_HEADING,
              }}>
              Eng
            </Text>
            <ChevronDown size={18} color={Colors['light']?.ICON_COLOR} />
          </View>
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={goToNotifications}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              height: 45,
              width: 45,
              borderRadius: 100,
              backgroundColor: Colors['light']?.DARK_GRAY,
            }}>
            <Bell size={22} color={Colors['light']?.RED} />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 75}}>
        {/* ==== */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 15,
            marginTop: 10,
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
            }}>
            <MapPinned size={25} color={Colors['light']?.PRIMARY} />
            <View>
              <Text
                style={{
                  fontWeight: '400',
                  fontSize: 12,
                  color: Colors['light']?.TEXT_HEADING,
                }}>
                Lahore
              </Text>
              <Text
                style={{
                  fontWeight: '500',
                  fontSize: 13,
                  color: Colors['light']?.TEXT_HEADING,
                }}>
                HN-163 Cavarly Ground
              </Text>
            </View>
          </View>
          <ChevronRight size={25} color={Colors['light']?.ICON_COLOR} />
        </View>

        {/* ==== */}
        <View style={{paddingHorizontal: 15, marginTop: 12}}>
          <View
            style={{
              backgroundColor: Colors['light']?.DARK_GRAY,
              borderRadius: 10,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              overflow: 'hidden',
              paddingHorizontal: 13,
              height: 55,
            }}>
            <Search size={24} color={Colors['light']?.ICON_COLOR} />
            <TextInput
              placeholder="Search Anything..."
              placeholderTextColor={Colors['light']?.ICON_COLOR}
              style={{
                flex: 1,
                paddingHorizontal: 4,
                fontSize: 14,
                letterSpacing: 0.2,
                color: Colors['light']?.TEXT_HEADING,
              }}
            />
            <View
              style={{
                borderLeftWidth: 1.5,
                borderColor: Colors['light']?.ICON_COLOR,
                paddingLeft: 12,
              }}>
              <Mic size={24} color={Colors['light']?.PRIMARY} />
            </View>
          </View>
        </View>

        {/* ==== */}
        <View style={{marginTop: 17}}>
          <FlatList
            showsHorizontalScrollIndicator={false}
            horizontal={true}
            bounces={false}
            data={deals}
            ItemSeparatorComponent={() => <View style={{width: 20}} />}
            contentContainerStyle={{
              paddingHorizontal: 15,
            }}
            renderItem={({item, index}) => (
              <View
                style={{
                  height: 175,
                  // width: itemWidth - 15,
                  borderRadius: 10,
                  overflow: 'hidden',
                }}>
                <Image
                  source={item?.imgPath}
                  style={{
                    height: '100%',
                    width: '100%',
                    borderRadius: 15,
                    aspectRatio: 16 / 9,
                  }}
                />
              </View>
            )}
          />
        </View>

        {/* ==== */}
        <View style={{marginTop: 25}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 15,
            }}>
            <Text
              style={{
                fontWeight: '700',
                fontSize: 20,
                color: Colors['light']?.TEXT_HEADING,
                letterSpacing: 0.4,
              }}>
              Categories
            </Text>
            <Pressable onPress={goToAllCategories}>
              <ChevronRight size={25} color={Colors['light']?.ICON_COLOR} />
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View
              style={{
                flexDirection: 'row',
                gap: 25,
                marginTop: 12,
                paddingHorizontal: 15,
              }}>
              {categories?.slice(0, 10)?.map(item => {
                return <Category key={item?.id} item={item} />;
              })}
            </View>
          </ScrollView>
        </View>

        {/* ==== */}
        <View style={{marginTop: 25}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 15,
            }}>
            <Text
              style={{
                fontWeight: '700',
                fontSize: 20,
                color: Colors['light']?.TEXT_HEADING,
                letterSpacing: 0.4,
              }}>
              Popular Deals
            </Text>
            <Pressable onPress={goToAllPopularDeals}>
              <ChevronRight size={25} color={Colors['light']?.ICON_COLOR} />
            </Pressable>
          </View>
          <View>
            <FlatList
              numColumns={2}
              showsVerticalScrollIndicator={false}
              data={formateData(products?.slice(0, 6), 2)}
              renderItem={renderProducts}
              keyExtractor={item => item?.id?.toString()}
              contentContainerStyle={{
                paddingTop: 7,
                paddingHorizontal: 5,
              }}
            />
          </View>
        </View>

        {/* ==== */}
        <View style={{marginTop: 25}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 15,
            }}>
            <Text
              style={{
                fontWeight: '700',
                fontSize: 20,
                color: Colors['light']?.TEXT_HEADING,
                letterSpacing: 0.4,
              }}>
              Top Brands
            </Text>
            <Pressable>
              <ChevronRight size={25} color={Colors['light']?.ICON_COLOR} />
            </Pressable>
          </View>
          <View style={{marginTop: 12}}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View
                style={{
                  flexDirection: 'row',
                  gap: 25,
                  paddingHorizontal: 15,
                }}>
                {topBrands?.map(item => {
                  return (
                    <View
                      key={item?.id}
                      style={{borderRadius: 7, overflow: 'hidden'}}>
                      <Image
                        source={item?.imgPath}
                        style={{
                          height: 65,
                          aspectRatio: 16 / 9,
                        }}
                      />
                    </View>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        </View>

        {/* ==== */}
        <View style={{marginTop: 25}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 15,
            }}>
            <Text
              style={{
                fontWeight: '700',
                fontSize: 20,
                color: Colors['light']?.TEXT_HEADING,
                letterSpacing: 0.4,
              }}>
              Exclusive Beauty Deals
            </Text>
            <Pressable>
              <ChevronRight size={25} color={Colors['light']?.ICON_COLOR} />
            </Pressable>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              marginTop: 12,
              paddingHorizontal: 15,
              rowGap: 30,
            }}>
            {beauty?.map(item => {
              return (
                <View
                  key={item?.id}
                  style={{width: '30%', alignItems: 'center'}}>
                  <View
                    style={{
                      backgroundColor: Colors['light']?.DARK_GRAY,
                      height: 90,
                      borderRadius: 7,
                      alignItems: 'center',
                      width: '100%',
                    }}>
                    <Image
                      source={item?.imgPath}
                      style={{
                        height: 40,
                        aspectRatio: 16 / 9,
                        marginTop: 5,
                      }}
                    />
                  </View>
                  <View
                    style={{
                      backgroundColor: Colors['light']?.PRIMARY,
                      borderRadius: 100,
                      height: 75,
                      width: 75,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginTop: -35,
                    }}>
                    <Text
                      style={{
                        color: Colors['light']?.WHITE,
                        fontSize: 15,
                        fontWeight: '600',
                      }}>
                      {item?.sale}%
                    </Text>
                    <Text
                      style={{
                        color: Colors['light']?.WHITE,
                        fontSize: 15,
                        fontWeight: '400',
                      }}>
                      OFF
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({});
