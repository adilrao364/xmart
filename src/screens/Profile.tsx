import {
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import React from 'react';
import Colors from '../constants/Colors';
import AboutSetting from '../components/Profile/AboutSetting';
import AccountSetting from '../components/Profile/AccountSetting';
import NotifiSetting from '../components/Profile/NotifiSetting';
import {Pencil} from 'lucide-react-native';
import Logout from '../components/Profile/Logout';

const {width} = Dimensions.get('window');

const Profile = () => {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 75}}>
        <Image
          source={require('../assets/profile_bg.png')}
          style={{
            height: width * 0.3,
            width: '100%',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        />
        <View style={{alignItems: 'center', marginTop: -75}}>
          <View
            style={{
              height: 125,
              width: 125,
              borderRadius: 100,
              overflow: 'hidden',
              borderWidth: 8,
              borderColor: Colors['light']?.WHITE,
            }}>
            <Image
              source={require('../assets/myProfile.png')}
              style={{height: '100%', width: '100%'}}
            />
          </View>
          <Text
            style={{
              color: Colors['light']?.TEXT_HEADING,
              fontWeight: '700',
              fontSize: 17,
              marginTop: 3,
            }}>
            M Adil Latif
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: Colors['light']?.SECONDRY,
              height: 45,
              paddingHorizontal: 15,
              borderRadius: 10,
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 12,
              flexDirection: 'row',
              gap: 10,
            }}>
            <Text
              style={{
                color: Colors['light']?.WHITE,
                fontWeight: '500',
                fontSize: 14,
              }}>
              Change Profile
            </Text>
            <Pencil color={Colors['light']?.WHITE} size={16} />
          </TouchableOpacity>
        </View>
        <View style={{paddingHorizontal: 15, marginTop: 10, rowGap: 20}}>
          <NotifiSetting />
          <AccountSetting />
          <AboutSetting />
          <View style={{marginTop: 20}}>
            <Logout />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({});
