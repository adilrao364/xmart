import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {TouchableOpacity} from 'react-native';
import TwoFactorModal from './TwoFactorModal';
import {useSelector} from 'react-redux';

const SecuritySetting = ({navigation, isTwoFAEnabled, isFetching}) => {
  const [showTwoFAModal, setShowTwoFAModal] = useState(false);
  const {businessUserData} = useSelector(state => state.authReducer);

  function goToTwoFactorAuth() {
    setShowTwoFAModal(true);
  }
  function goToUpdatePassword() {
    navigation.navigate('UpdateBusinessPassword');
  }

  return (
    <>
      <View style={{marginTop: 20}}>
        <Text
          style={{
            color: 'rgba(0,0,0,.8)',
            fontWeight: 'bold',
            fontSize: 14,
            marginBottom: 8,
          }}>
          SECURITY
        </Text>
        <View
          style={{
            borderRadius: 10,
            overflow: 'hidden',
          }}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={goToUpdatePassword}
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
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={20}
                  color="rgba(0,0,0,0.8)"
                />
              </View>
              <Text style={styles.nameHeading}>Change Password</Text>
            </View>
            <MaterialIcons
              name="keyboard-arrow-right"
              size={25}
              color="rgba(0,0,0,0.6)"
            />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={goToTwoFactorAuth}
            style={[
              styles.viewStyle,
              {
                paddingHorizontal: 10,
              },
            ]}>
            <View style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
              <View style={styles.iconsView}>
                <MaterialCommunityIcons
                  name="two-factor-authentication"
                  size={20}
                  color="rgba(0,0,0,0.8)"
                />
              </View>
              <View>
                <Text style={styles.nameHeading}>
                  Two Factor Authentication
                </Text>
                {isFetching ? (
                  <Text style={styles.textStyle}>Loading...</Text>
                ) : (
                  <Text style={styles.textStyle}>
                    {isTwoFAEnabled ? 'Enabled' : 'Disabled'}
                  </Text>
                )}
              </View>
            </View>
            <MaterialIcons
              name="keyboard-arrow-right"
              size={25}
              color="rgba(0,0,0,0.6)"
            />
          </TouchableOpacity>
        </View>
      </View>
      <TwoFactorModal
        visibleDialog={showTwoFAModal}
        setVisibleDialog={setShowTwoFAModal}
        userId={businessUserData?._id}
        isTwoFAEnabled={isTwoFAEnabled}
        isFetching={isFetching}
      />
    </>
  );
};

export default SecuritySetting;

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
