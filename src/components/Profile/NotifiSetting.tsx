import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {TouchableOpacity} from 'react-native';
import {Bell, ChevronRight, SunMoon, User} from 'lucide-react-native';
import Colors from '../../constants/Colors';

const NotifiSetting = () => {
  return (
    <View style={{marginTop: 20}}>
      <Text
        style={{
          color: Colors['light']?.TEXT_HEADING,
          fontWeight: '700',
          fontSize: 14,
          marginBottom: 8,
        }}>
        SETTING
      </Text>
      <View
        style={{
          borderRadius: 10,
          overflow: 'hidden',
        }}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.viewStyle,
            {
              borderBottomWidth: 0.7,
              borderColor: 'rgba(0,0,0,.1)',
              paddingHorizontal: 10,
            },
          ]}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
            <View style={styles.iconsView}>
              <User size={20} color={Colors['light']?.SECONDRY} />
            </View>
            <Text style={styles.nameHeading}>Edit Profile</Text>
          </View>
          <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.viewStyle,
            {
              borderBottomWidth: 0.7,
              borderColor: 'rgba(0,0,0,.1)',
              paddingHorizontal: 10,
            },
          ]}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
            <View style={styles.iconsView}>
              <SunMoon size={20} color={Colors['light']?.SECONDRY} />
            </View>
            <Text style={styles.nameHeading}>Change Theme</Text>
          </View>
          <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.viewStyle,
            {
              paddingHorizontal: 10,
            },
          ]}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
            <View style={styles.iconsView}>
              <Bell size={22} color={Colors['light']?.SECONDRY} />
            </View>
            <View>
              <Text style={styles.nameHeading}>Notification</Text>
              <Text style={styles.textStyle}>Allowed</Text>
            </View>
          </View>
          <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NotifiSetting;

const styles = StyleSheet.create({
  viewStyle: {
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFB',
  },
  iconsView: {
    height: 35,
    width: 35,
    borderRadius: 7,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameHeading: {
    color: 'rgba(0,0,0,.7)',
    fontWeight: 'bold',
    fontSize: 13,
  },
  textStyle: {
    color: 'rgba(0,0,0,.6)',
    fontWeight: 'bold',
    fontSize: 11,
  },
});
