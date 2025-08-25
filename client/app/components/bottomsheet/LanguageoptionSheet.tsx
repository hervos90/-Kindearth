import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { IMAGES } from '../../constants/theme';
import { useTheme } from '@react-navigation/native';

const LanguageData = [
    {
        id: "1",
        text: "Indian",
    },
    {
        id: "2",
        text: "English",
    },
    {
        id: "3",
        text: "German",
    },
    {
        id: "4",
        text: "Italian",
    },
    {
        id: "5",
        text: "Spanish"
    },
]

type Props = {
    setLanguage? :any;
    LanguageRef :any
}

const LanguageoptionSheet = ({setLanguage,LanguageRef} : Props)  => {

    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    return (
        <View style={[GlobalStyleSheet.container, { marginTop: 10 }]}>
            {LanguageData.map((data:any, index:any) => {
                return (
                    <View key={index} style={{ marginHorizontal: -15 }}>
                        <TouchableOpacity
                            onPress={() => {setLanguage(data.text) ; LanguageRef.current.close()}}
                            style={[GlobalStyleSheet.flexalingjust, { height: 48, borderBottomWidth: 1, borderBottomColor: 'rgba(0, 0, 0, 0.10)', marginHorizontal: 15 }]}
                        >
                            <View style={GlobalStyleSheet.flexaling}>
                                <Text style={[GlobalStyleSheet.textfont, { fontSize: 15, marginLeft: 10, }]}>{data.text}</Text>
                            </View>
                            <Image
                                style={[GlobalStyleSheet.image2, { height: 12, width: 12, resizeMode: 'contain' }]}
                                source={IMAGES.rigtharrow}
                            />
                        </TouchableOpacity>
                    </View>
                )
            })}
        </View>
    );
};



export default LanguageoptionSheet;