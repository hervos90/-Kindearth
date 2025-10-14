import React, { useRef } from 'react';
// import { View, Text, Image, TouchableOpacity, SafeAreaView, FlatList, useWindowDimensions } from 'react-native'

import { Text, View, SafeAreaView, ScrollView, useWindowDimensions } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { GlobalStyleSheet } from '../../constants/styleSheet'
import HomeHeader from './HomeHeader';
import StoryList from './StoryList';
import PostList from './PostList';
import ActionSheet2 from '../components/ActionSheet2';
import { TabView, SceneMap, TabBar, TabBarProps } from 'react-native-tab-view';

interface Route {
  key: string;
  title: string;
}

const FirstRoute = () => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <PostList/>
  </View>
);

const SecondRoute = () => (
  <View style={{ flex: 1, backgroundColor: '#673ab7', justifyContent: "center", alignItems: "center" }}>
    <Text>Onglet 2</Text>
  </View>
);

const ThirdRoute = () => (
  <View style={{ flex: 1, backgroundColor: '#2196f3', justifyContent: "center", alignItems: "center" }}>
    <Text>Onglet 3</Text>
  </View>
);

const FourthRoute  = () => (
  <View style={{ flex: 1, backgroundColor: '#2196f3', justifyContent: "center", alignItems: "center" }}>
    <Text>Onglet 3</Text>
  </View>
);






const HomeScreen = () => {

  const theme = useTheme();
  const { colors } : {colors : any} = theme;

 const layout = useWindowDimensions();

  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'first', title: 'Inspire' },
    { key: 'second', title: 'Mon défi' },
    { key: 'third', title: 'Eloge' },
    { key: 'fourth', title: 'Chretien' },

  ]);

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
    third: ThirdRoute,
    fourth: FourthRoute,
  });



  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.card,
        // borderColor: 'green', borderWidth: 1 
      }}
    >

        <View style={[GlobalStyleSheet.container, {flex: 1}]}>
          <HomeHeader theme={theme} />
          <StoryList/>


          <TabView
            navigationState={{ index, routes }}
            style={{ marginHorizontal: -15, justifyContent: 'center', flex: 1 }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: layout.width }}
          renderTabBar={(props: TabBarProps<any>) => (
            <TabBar
              {...props}
              scrollEnabled={false}
              indicatorStyle={{ backgroundColor: 'transparent' }}
              style={{
                elevation: 0,
                backgroundColor: 'transparent',
                // backgroundColor: '#185ac4ff',
                 borderBottomWidth: 1,       // ✅ épaisseur de la bordure
                 borderBottomColor: '#dbd9d9ff',  // ✅ couleur de la bordure
                height: 40,
                // height: 33,
              }}
              contentContainerStyle={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              tabStyle={{
                width: 'auto',
                paddingHorizontal: -1,
              }}
              renderLabel={({ route, focused }: { route: { key: string; title: string }; focused: boolean }) => (
                <View
                  style={{
                    paddingHorizontal: 20,
                    paddingVertical: 3,
                    borderRadius: 5,
                    // backgroundColor: focused ? 'rgba(5, 24, 56, 0.5)' : 'transparent',
                    backgroundColor: focused ? '#cac9c9ff' : 'transparent',
                    // #185ac4ff
                    // shadowColor: focused ? 'rgba(5, 24, 56, 0.7)' : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      // color: focused ? 'white' : '#0b0b0bff',
                      color: focused ? 'black' : '#acaaaaff',
                      fontWeight: '600',
                      fontSize: 14,
                    }}
                  >
                    {route.title}
                  </Text>
                </View>
              )}
            />
          )}

          />


    
          
        </View>
     
    </SafeAreaView>
  )
}

export default HomeScreen;