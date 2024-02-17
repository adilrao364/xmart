import {useColorScheme} from 'react-native';
import React from 'react';
import Colors from '../constants/Colors';

const CustomTab = ({IconName, focused}: any) => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <IconName
      size={25}
      color={
        focused
          ? Colors['light']?.PRIMARY
          : isDarkMode
          ? Colors['light']?.ICON_COLOR
          : Colors['light']?.ICON_COLOR
      }
    />
  );
};

export default CustomTab;
