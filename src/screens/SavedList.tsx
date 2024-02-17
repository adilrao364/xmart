import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {products} from '../data/products';
import SavedItem from '../components/SavedList/SavedItem';
import Colors from '../constants/Colors';

const SavedList = ({navigation}: any) => {
  const renderProducts = ({item}: any) => {
    if (item?.name !== '') {
      return <SavedItem item={item} navigation={navigation} />;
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
    <View style={{flex: 1, backgroundColor: Colors['light']?.GRAY}}>
      <FlatList
        numColumns={2}
        showsVerticalScrollIndicator={false}
        data={formateData(products?.slice(0, 5), 2)}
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

export default SavedList;

const styles = StyleSheet.create({});
