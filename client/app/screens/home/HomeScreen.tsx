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

  const sheetRef = useRef<any>();
  const moresheet = useRef<any>();
  const scrollRef = useRef<any>();


  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.card,
      }}
    >
      <ScrollView
        scrollEventThrottle={16}
        //onScroll={(e) => scrollRef.current.handleScroll(e)}
        showsVerticalScrollIndicator={false}
      >
        <View style={GlobalStyleSheet.container}>

          <HomeHeader theme={theme} />
          <StoryList/>
          <PostList
            sheetRef={sheetRef}
            optionSheet={moresheet}
            ref={scrollRef}
          />
        </View>
      </ScrollView>
      <ActionSheet2
        ref={sheetRef}
      />
    </SafeAreaView>
  )
}

export default HomeScreen;