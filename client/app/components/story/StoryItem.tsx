import React from 'react';
import {TouchableOpacity,Text,Image,View,StyleSheet, DimensionValue } from 'react-native';
import { COLORS, FONTS, IMAGES, SIZES } from '../../constants/theme';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '@react-navigation/native';	


const StoryItem = ({ title, image, id,storyItem } : any) => {

    const navigation = useNavigation<any>();
    
    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    return(
        
        <TouchableOpacity
            onPress={()=>{id == "1" ?
                 navigation.navigate('AddStory')
                :
                navigation.navigate('status',{
                    name:title,
                    image:image,
                    statusData: storyItem
                })
            }}
            style={{marginRight:10,alignItems:'center'}}
        
        >
           
            <View style={{ marginRight: 5 }}>
                    {id == "1" ? 
                        <View>
                            <Image
                                style={{ width: 40, height: 40, borderRadius: 50 }}
                                source={image}
                            />
                        </View>
                        :
                        <View style={styles.storyRectangle}>
                            <Image source={ IMAGES.profilepic13} style={styles.storyImage} />
                                <View style={styles.storyOverlay}>
                                     <View style={{justifyContent:'center',alignItems:'center'}}>
                                        <Image
                                            style={{ width: 35, height: 35, borderRadius: 50 }}
                                            source={image}
                                        />
                                        <Image
                                            style={{ width: 40, height: 40, position: 'absolute',resizeMode:'contain'}}
                                            source={IMAGES.cricle}
                                        />
                                    </View>
                            </View>
                        </View>
                    }
                    {id == "1" ?
                        <View>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('AddStory')}
                                    style={{position:'absolute',bottom:-4,right:0}}
                                >
                                <View style={{ width: 22, height: 22, backgroundColor: theme.dark ? '#112036' :'#fff', alignItems: 'center', justifyContent: 'center', borderRadius: 50 }}>
                                    <LinearGradient
                                        colors={[ '#40ACEA', '#002B43']}
                                        style={{ width: 20, height: 20, alignItems: 'center', borderRadius: 50, justifyContent: 'center' }}
                                    >
                                        <Image
                                            style={{width:12,height:12,tintColor:'#fff'}}
                                            source={IMAGES.plus}
                                        />
                                    </LinearGradient>
                                </View>
                            </TouchableOpacity>
                        </View>
                        :
                        null
                    }
            </View>
            <Text style={{...FONTS.fontMedium, color:colors.title, fontSize:10,marginTop:5}}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
   storyRectangle: {
    width: 70,
    height: 90,
    borderRadius: 12,
    overflow: 'hidden'  as const,
    backgroundColor: 'rgba(0,0,0,0.3)',
    position: 'relative',
  },
   storyOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 8,
    justifyContent:'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
  }, 
  storyImage: {
    width: '100%' as DimensionValue,
    height: '100%' as DimensionValue,
    resizeMode: 'cover' as const,
  },
});
export default StoryItem