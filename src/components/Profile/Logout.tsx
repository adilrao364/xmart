import {StyleSheet, Text, View, Alert, Share} from 'react-native';
import React from 'react';

import {TouchableOpacity} from 'react-native';
import {ChevronRight, Handshake, LogOut} from 'lucide-react-native';
import Colors from '../../constants/Colors';

const Logout = () => {
  function goToTermCondition() {}

  return (
    <View
      style={{
        borderRadius: 10,
        overflow: 'hidden',
      }}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={goToTermCondition}
        style={[
          styles.viewStyle,
          {
            paddingHorizontal: 10,
          },
        ]}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 15}}>
          <View style={styles.iconsView}>
            <LogOut size={22} color={Colors['light']?.SECONDRY} />
          </View>
          <Text style={styles.nameHeading}>Signout</Text>
        </View>
        <ChevronRight size={22} color={Colors['light']?.ICON_COLOR} />
      </TouchableOpacity>
    </View>
  );
};

export default Logout;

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
