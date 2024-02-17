import {StyleSheet, Text, View, Alert, Share} from 'react-native';
import React from 'react';

import {TouchableOpacity} from 'react-native';
import {
  ChevronRight,
  Handshake,
  Share2,
  ShieldCheck,
} from 'lucide-react-native';
import Colors from '../../constants/Colors';

const AboutSetting = () => {
  async function shareAppLink() {
    try {
      await Share.share({
        title: 'X MART',
        message:
          'https://play.google.com/store/apps/details?id=com.qurbbusiness',
        url: 'https://apps.apple.com/se/app/qurb-vendor/id6463095663?l=en-GB',
      });
    } catch (error: any) {
      Alert.alert(error.message);
    }
  }
  function goToTermCondition() {}
  function goToPrivacyPolicy() {}

  return (
    // <View style={{marginTop: 20}}>
    <View>
      <Text
        style={{
          color: Colors['light']?.TEXT_HEADING,
          fontWeight: '700',
          fontSize: 14,
          marginBottom: 8,
        }}>
        ABOUT
      </Text>
      <View
        style={{
          borderRadius: 10,
          overflow: 'hidden',
        }}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={shareAppLink}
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
              <Share2 size={22} color={Colors['light']?.SECONDRY} />
            </View>
            <Text style={styles.nameHeading}>Share App</Text>
          </View>
          <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={goToTermCondition}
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
              <Handshake size={22} color={Colors['light']?.SECONDRY} />
            </View>
            <Text style={styles.nameHeading}>Term & Conditions</Text>
          </View>
          <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={goToPrivacyPolicy}
          style={[
            styles.viewStyle,
            {
              paddingHorizontal: 10,
            },
          ]}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
            <View style={styles.iconsView}>
              <ShieldCheck size={22} color={Colors['light']?.SECONDRY} />
            </View>
            <Text style={styles.nameHeading}>Privacy Policy</Text>
          </View>
          <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AboutSetting;

const styles = StyleSheet.create({
  viewStyle: {
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors['light']?.LIGHT_GRAY,
  },
  iconsView: {
    height: 35,
    width: 35,
    borderRadius: 7,
    backgroundColor: Colors['light']?.DARK_GRAY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameHeading: {
    color: 'rgba(0,0,0,.7)',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
