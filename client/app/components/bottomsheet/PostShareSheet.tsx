import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { FONTS, IMAGES } from '../../constants/theme';
import Button from '../../components/button/Button';
import { useNavigation } from '@react-navigation/native';

const ShareData = [
    {
        id: '1',
        title: 'Alex Techie',
        image: IMAGES.storypic1,
        text: "alex_techie_2123",
        hasStory: false,
    },
    {
        id: '2',
        title: 'Lily Learns',
        image: IMAGES.storypic2,
        text: "your_lily@123",
        hasStory: true,
    },
    {
        id: '3',
        title: 'Mia Maven',
        image: IMAGES.storypic3,
        text: "mia-meaver_420",
        hasStory: false,
    },
    {
        id: '4',
        title: 'Sophia James',
        image: IMAGES.storypic4,
        text: "sophia_james",
        hasStory: true,
    },
    {
        id: '5',
        title: 'Deepesh gaur',
        image: IMAGES.storypic1,
        text: "deepesh_gaur22",
        hasStory: false,
    },
    {
        id: '6',
        title: 'Alex Techie',
        image: IMAGES.storypic4,
        text: "alex_techie_2123",
        hasStory: false,
    },
    {
        id: '7',
        title: 'Lily Learns',
        image: IMAGES.storypic2,
        text: "your_lily@123",
        hasStory: false,
    },
    {
        id: '8',
        title: 'Mia Maven',
        image: IMAGES.storypic3,
        text: "mia-meaver_420",
        hasStory: false,
    },
    {
        id: '9',
        title: 'Sophia James',
        image: IMAGES.storypic4,
        text: "sophia_james",
        hasStory: false,
    },
    {
        id: '10',
        title: 'Deepesh gaur',
        image: IMAGES.storypic1,
        text: "deepesh_gaur22",
        hasStory: false,
    },
    {
        id: '11',
        title: 'Alex Techie',
        image: IMAGES.storypic2,
        text: "alex_techie_2123",
        hasStory: true,
    },
];

type Props = {
    postShareRef :any
}

const PostShareSheet = ({postShareRef } : Props)  => {
    
    const navigation = useNavigation<any>();
    
    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    
    return (
        <View style={[GlobalStyleSheet.container,{padding:0,paddingTop:15}]}>
            <TextInput
                placeholder='Search here...'
                placeholderTextColor={colors.placeholder}
                style={[
                    GlobalStyleSheet.inputBox, {
                        backgroundColor: colors.input,
                        paddingLeft: 25,
                        marginHorizontal: 15
                    },
                ]}
            />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:200}}>
                <View style={{}}>
                    {ShareData.map((data:any,index) => {

                        const [isChecked, setIsChecked] = useState(false);

                        return(
                            <TouchableOpacity
                                key={index}
                                onPress={() => setIsChecked(!isChecked)}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    paddingHorizontal: 15,
                                    marginBottom: 10,
                                }}
                            >
                                <View style={{ flexDirection: 'row', alignItems: 'center',marginBottom:10,flex:1 }}>
                                    <View>
                                        <TouchableOpacity
                                            onPress={() => {
                                                data.hasStory == false ?
                                                    navigation.navigate('AnotherProfile')
                                                    :
                                                    navigation.navigate('status', {
                                                        name: data.title,
                                                        image: data.image,
                                                        statusData: [IMAGES.profilepic11, IMAGES.profilepic12]
                                                    })
                                            }}

                                            style={{ marginRight: 10 }}
                                        >

                                            {
                                                data.hasStory == true ?
                                                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                                        <Image
                                                            style={{ width: 50, height: 50, borderRadius: 50 }}
                                                            source={data.image}
                                                        />
                                                        <Image
                                                            style={{ width: 58, height: 58, position: 'absolute', resizeMode: 'contain' }}
                                                            source={IMAGES.cricle}
                                                        />
                                                    </View>
                                                    :
                                                    <View>
                                                        <Image
                                                            style={{ width: 50, height: 50, borderRadius: 50 }}
                                                            source={data.image}
                                                        />
                                                    </View>
                                            }

                                        </TouchableOpacity>
                                    </View>
                                    <View>
                                        <Text style={{ ...FONTS.font, ...FONTS.fontMedium, color: colors.title }}>{data.title}</Text>
                                        <Text style={{ ...FONTS.fontXs, color: theme.colors.text }}>{data.text}</Text>
                                    </View>
                                </View>
                                <View
                                    style={[{
                                        borderWidth: 2,
                                        width: 22,
                                        height: 22,
                                        borderRadius: 50,
                                        borderColor: theme.colors.border,
                                        alignItems: 'center',
                                        justifyContent: 'center',

                                    }, isChecked == true && {
                                        backgroundColor: '#2979F8',
                                        borderWidth: 0
                                    }]}
                                >
                                    <View style={{ width: 10, height: 10, backgroundColor: theme.colors.card, borderRadius: 50 }}></View>
                                </View>
                            </TouchableOpacity>
                        )
                    })}
                </View>
            </ScrollView>
            <View style={{ paddingBottom: 10,position:'absolute',width:'100%',paddingHorizontal:15,bottom:140 }}>
                <Button
                    title="Send"
                    onPress={() => postShareRef.current.close()}
                />
            </View>
        </View>
    );
};



export default PostShareSheet;