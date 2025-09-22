import React, { useRef } from 'react';
import { View, SafeAreaView, ScrollView } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { GlobalStyleSheet } from '../../constants/styleSheet'
import HomeHeader from './HomeHeader';
import StoryList from './StoryList';
import PostList from './PostList';
import ActionSheet2 from '../components/ActionSheet2';


const HomeScreen = () => {

  const theme = useTheme();
  const { colors } : {colors : any} = theme;



  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.card,
        borderColor: 'green', borderWidth: 1 
      }}
    >

        <View style={[GlobalStyleSheet.container, {flex: 1}]}>
          <HomeHeader theme={theme} />
          <StoryList/>
          <PostList/>
        </View>
     
    </SafeAreaView>
  )
}

export default HomeScreen;