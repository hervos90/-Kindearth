import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { IMAGES } from '../../constants/theme';
import { useTheme } from '@react-navigation/native';


const PostoptionSheet = (props : any, ref:any) => {

    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    return (
        <View style={[GlobalStyleSheet.container,{paddingTop:20}]}>
            <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}>
                <Image
                    style={GlobalStyleSheet.image}
                    source={IMAGES.info}
                />
                <Text style={GlobalStyleSheet.text}>Report</Text>
            </TouchableOpacity>
            <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}>
                <Image
                    style={[GlobalStyleSheet.image,{tintColor:colors.title}]}
                    source={IMAGES.share2}
                />
                <Text style={[GlobalStyleSheet.text,{color:colors.title}]}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}>
                <Image
                    style={[GlobalStyleSheet.image, { tintColor: colors.title }]}
                    source={IMAGES.copylink}
                />
                <Text style={[GlobalStyleSheet.text, { color: colors.title }]}>Copy link</Text>
            </TouchableOpacity>
            {props.hidePost === false ?
                null
                :
                <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}>
                    <Image
                        style={[GlobalStyleSheet.image, { tintColor: colors.title }]}
                        source={IMAGES.close}
                        />
                    <Text style={[GlobalStyleSheet.text, { color: colors.title }]}>Hide post</Text>
                </TouchableOpacity>
            }
        </View>
    );
};



export default PostoptionSheet;