import {
  Image,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LottieView from 'lottie-react-native';
import React from 'react';
import {ArrowRight} from 'lucide-react-native';
import Colors from '../constants/Colors';

const GetStarted = ({navigation}: any) => {
  const handleGetStarted = () => {
    navigation.navigate('TabRoutes');
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <View style={{flex: 1.2}}>
        <LottieView
          source={require('../assets/animations/2.json')}
          autoPlay
          loop
          style={{height: '100%', width: '100%'}}
        />
      </View>
      <View style={{flex: 1, position: 'relative'}}>
        <ImageBackground
          source={require('../assets/bg_curve.png')}
          style={{
            height: '100%',
            width: '100%',
            justifyContent: 'center',
          }}>
          <View
            style={{
              paddingVertical: 25,
              paddingHorizontal: 25,
            }}>
            <View
              style={{
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Image
                source={require('../assets/logo.png')}
                style={{height: 65}}
                resizeMode="contain"
              />
            </View>
            <View
              style={{
                marginTop: 50,
              }}>
              <View>
                <Text
                  style={{
                    color: Colors['light']?.WHITE,
                    fontWeight: '700',
                    fontSize: 20,
                    letterSpacing: 0.4,
                    textAlign: 'center',
                  }}>
                  Shop Anytime, Anywhere
                </Text>
                <Text
                  style={{
                    color: Colors['light']?.WHITE,
                    fontWeight: '500',
                    fontSize: 16,
                    letterSpacing: 0.4,
                    marginTop: 8,
                    lineHeight: 20,
                    textAlign: 'center',
                  }}>
                  Enjoy the convenience of 24/7 shopping with our mobile app.
                  Browse, click, and shop at your fingertips
                </Text>
              </View>
              <View style={{alignItems: 'center', marginTop: 30}}>
                <TouchableOpacity
                  style={{
                    backgroundColor: Colors['light']?.BACKGROUND,
                    borderRadius: 8,
                    width: '100%',
                    height: 50,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                  activeOpacity={0.7}
                  onPress={handleGetStarted}>
                  <Text
                    style={{
                      color: Colors['light']?.PRIMARY,
                      fontWeight: 'bold',
                      fontSize: 17,
                      letterSpacing: 0.4,
                    }}>
                    Get Started
                  </Text>
                  <ArrowRight size={20} color={Colors['light']?.PRIMARY} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default GetStarted;

const styles = StyleSheet.create({});
