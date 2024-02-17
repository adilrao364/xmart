import {StyleSheet, Text, View, Alert, ToastAndroid} from 'react-native';
import React from 'react';
import {TouchableOpacity} from 'react-native';
import {
  AlertTriangle,
  ChevronRight,
  LockKeyhole,
  ShieldMinus,
  User,
} from 'lucide-react-native';
import Colors from '../../constants/Colors';

const AccountSetting = () => {
  function deleteAccount() {
    Alert.alert(
      'Are you sure?',
      'To delete your account, you have to give your account password',
      [
        {
          text: 'Cancel',
          onPress: () => {
            console.log('Cancel Pressed');
          },
        },
        {
          text: 'Confirm',
          onPress: async () => {
            ToastAndroid.show('Account has been deleted', ToastAndroid.LONG);
          },
        },
      ],
      {
        cancelable: false,
      },
    );
  }

  return (
    <View>
      <Text
        style={{
          color: Colors['light']?.TEXT_HEADING,
          fontWeight: '700',
          fontSize: 14,
          marginBottom: 8,
        }}>
        ACCOUNT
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
              <LockKeyhole size={22} color={Colors['light']?.SECONDRY} />
            </View>
            <View>
              <Text style={styles.nameHeading}>Two Factor Authentication</Text>
              <Text style={styles.textStyle}>Disabled</Text>
            </View>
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
              <ShieldMinus size={22} color={Colors['light']?.SECONDRY} />
            </View>
            <Text style={styles.nameHeading}>Deactive Account</Text>
          </View>
          <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={deleteAccount}
          style={[
            styles.viewStyle,
            {
              paddingHorizontal: 10,
            },
          ]}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
            <View style={styles.iconsView}>
              <AlertTriangle size={22} color={Colors['light']?.SECONDRY} />
            </View>
            <Text style={styles.nameHeading}>Delete Account</Text>
          </View>
          <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AccountSetting;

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
