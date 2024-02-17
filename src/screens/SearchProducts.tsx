import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {Search, SlidersHorizontal} from 'lucide-react-native';
import Colors from '../constants/Colors';
import {categories} from '../data/categories';
import Category from '../components/Home/Category';

const SearchProducts = () => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 10,
          gap: 7,
          backgroundColor: Colors['light']?.DARK_GRAY,
        }}>
        <View
          style={{
            borderRadius: 7,
            backgroundColor: Colors['light']?.LIGHT_GRAY,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            overflow: 'hidden',
            flex: 1,
            paddingHorizontal: 5,
          }}>
          <Search size={25} color={Colors['light']?.PRIMARY} />
          <TextInput
            placeholder="Search Anything..."
            placeholderTextColor={Colors['light']?.ICON_COLOR}
            style={{
              flex: 1,
              paddingHorizontal: 4,
              fontSize: 14,
              letterSpacing: 0.2,
              color: Colors['light']?.TEXT_HEADING,
              height: 46,
            }}
          />
        </View>
        <TouchableOpacity
          activeOpacity={0.8}
          style={{
            backgroundColor: Colors['light']?.PRIMARY,
            borderRadius: 6,
            height: 45,
            width: 45,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <SlidersHorizontal size={26} color={Colors['light']?.WHITE} />
        </TouchableOpacity>
      </View>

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
              fontWeight: '600',
              fontSize: 16,
              color: Colors['light']?.TEXT_HEADING,
              letterSpacing: 0.4,
            }}>
            Search By Categories
          </Text>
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
    </SafeAreaView>
  );
};

export default SearchProducts;

const styles = StyleSheet.create({});
