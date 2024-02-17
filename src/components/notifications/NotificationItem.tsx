import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  MinusCircle,
  PlusCircle,
  Trash2,
  WalletCards,
} from 'lucide-react-native';
import Colors from '../../constants/Colors';

interface NotificationItemProps {
  item: {
    id: Number;
    IconName: any;
    title: String;
    body: String;
    new: Boolean;
  };
}

const NotificationItem: React.FC<NotificationItemProps> = ({item}) => {
  let Icon = item?.IconName;
  return (
    <View
      style={{
        backgroundColor: Colors['light']?.DARK_GRAY,
        alignItems: 'center',
        flexDirection: 'row',
        padding: 8,
        gap: 10,
        borderRadius: 10,
      }}>
      <View
        style={{
          height: 60,
          width: 60,
          borderRadius: 8,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Colors['light']?.LIGHT_GRAY,
        }}>
        <Icon
          size={28}
          color={
            item?.new ? Colors['light']?.SECONDRY : Colors['light']?.ICON_COLOR
          }
        />
      </View>
      <View style={{flex: 1}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          }}>
          <Text
            style={{
              fontWeight: '700',
              color: Colors['light']?.TEXT_HEADING,
              fontSize: 14,
            }}>
            {item?.title}
          </Text>
          <Text
            style={{
              fontWeight: '500',
              color: Colors['light']?.TEXT,
              fontSize: 11,
            }}>
            2 mins ago
          </Text>
        </View>
        <Text
          style={{
            fontWeight: '400',
            color: Colors['light']?.TEXT,
            fontSize: 12,
            marginTop: 6,
          }}
          numberOfLines={2}>
          {item?.body}
        </Text>
      </View>
      {item?.new && (
        <View
          style={{
            height: 10,
            width: 10,
            backgroundColor: Colors['light']?.SECONDRY,
            borderRadius: 50,
          }}
        />
      )}
    </View>
  );
};

export default NotificationItem;

const styles = StyleSheet.create({});
