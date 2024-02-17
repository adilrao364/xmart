import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import ProductCard from '../../components/Home/ProductCard';
import {products} from '../../data/products';

const PopularDeals = ({navigation}: any) => {
  const renderProducts = ({item}: any) => {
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
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <FlatList
        numColumns={2}
        showsVerticalScrollIndicator={false}
        data={formateData(products, 2)}
        renderItem={renderProducts}
        keyExtractor={item => item?.id?.toString()}
        contentContainerStyle={{
          paddingTop: 12,
          paddingHorizontal: 5,
          paddingBottom: 40,
        }}
      />
    </View>
  );
};

export default PopularDeals;

const styles = StyleSheet.create({});
