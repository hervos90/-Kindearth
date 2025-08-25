import 'react-native-gesture-handler';
import React, { Component } from 'react';
import Routes from './app/Navigations/Routes';
import SplashScreen from 'react-native-splash-screen';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';

export default class App extends Component {

    componentDidMount() {
      SplashScreen.hide();
    }

    render() {
        return (
            <SafeAreaProvider>
              <SafeAreaView
                style={{
                    flex: 1
                  }}
                >
                  <Routes/>
              </SafeAreaView>
            </SafeAreaProvider>
        );
    }
};
