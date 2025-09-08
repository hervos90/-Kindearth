import 'react-native-gesture-handler';
import React, { Component, useEffect } from 'react';
import Routes from './app/Navigations/Routes';
import SplashScreen from 'react-native-splash-screen';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { loadTokenFromKeychain } from "./features/auth/authAPI";
import { Provider } from "react-redux";
import {store} from './app/store'
import { setToken } from "./features/auth/authSlice";


export default class App extends Component {
    async componentDidMount() {
      SplashScreen.hide();
      loadTokenFromKeychain();
      // const checkToken = async () => {
      //   const credentials = await Keychain.getGenericPassword();
      //   if (credentials) {
      //     const valid = await verifyToken(credentials.password); // une seule fois
      //     if (valid) {
      //       store.dispatch(setToken(credentials.password));
      //       navigation.reset({ index: 0, routes: [{ name: 'DrawerNavigation', params: { screen: 'Home' } }] });
      //     } else {
      //       store.dispatch(setToken(null));
      //     }
      //   }
      // };
      // checkToken();
    }


    render() {
        return (
          <Provider store={store}>
            <SafeAreaProvider>
              <SafeAreaView
                style={{
                    flex: 1
                  }}
                >
                  <Routes/>
              </SafeAreaView>
            </SafeAreaProvider>
          </Provider>
        );
    }
};
