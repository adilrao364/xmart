import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import {categories} from '../../data/categories';
import Category from '../../components/Home/Category';

interface CategoryProps {
  item: {
    id: number;
    name: string;
    imgPath: any;
  };
}

const AllCategories = () => {
  const renderServiceCategoriesItem = ({item}: CategoryProps) => (
    <Category item={item} />
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <FlatList
        numColumns={4}
        showsVerticalScrollIndicator={false}
        data={categories}
        renderItem={renderServiceCategoriesItem}
        keyExtractor={item => item?.id?.toString()}
        contentContainerStyle={{
          gap: 25,
          paddingTop: 15,
          paddingBottom: 40,
        }}
      />
    </SafeAreaView>
  );
};

export default AllCategories;

const styles = StyleSheet.create({});
