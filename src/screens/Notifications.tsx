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
import {products} from '../data/products';
import NotificationItem from '../components/notifications/NotificationItem';
import {notification} from '../data/notification';

const Notifications = () => {
  const renderCartProducts = ({item}: any) => <NotificationItem item={item} />;

  return (
    <SafeAreaView
      style={{
        backgroundColor: Colors['light']?.GRAY,
        flex: 1,
      }}>
      <View style={{paddingHorizontal: 15}}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={notification}
          renderItem={renderCartProducts}
          keyExtractor={item => item?.id?.toString()}
          contentContainerStyle={{
            paddingBottom: 50,
            rowGap: 12,
            marginTop: 25,
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Notifications;

const styles = StyleSheet.create({});
