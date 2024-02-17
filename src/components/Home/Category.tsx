import React from 'react';
import {Image, Text, View} from 'react-native';
import Colors from '../../constants/Colors';

interface CategoryProps {
  item: {
    id: number;
    name: string;
    imgPath: any;
  };
}

const Category: React.FC<CategoryProps> = ({item}) => {
  return (
    <View style={{alignItems: 'center', flexBasis: '24.9%'}}>
      <View
        style={{
          height: 70,
          width: 70,
          backgroundColor: Colors['light']?.DARK_GRAY,
          borderRadius: 100,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Image
          source={item?.imgPath}
          style={{height: 50, width: 50}}
          resizeMode="contain"
        />
      </View>
      <Text
        style={{
          marginTop: 4,
          fontWeight: '500',
          fontSize: 15,
          color: Colors['light']?.TEXT_HEADING,
          letterSpacing: 0.2,
        }}>
        {item?.name}
      </Text>
    </View>
  );
};

export default Category;
