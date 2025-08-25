import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { IMAGES } from '../../constants/theme';
import { useTheme } from '@react-navigation/native';

const ChatoptionSheet = (props:any) => {
    
    const theme = useTheme();
    const { colors } : {colors : any} = theme;


    return (
        <View style={[GlobalStyleSheet.container,{paddingTop:30}]}>
            <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}>
                <Image
                    style={GlobalStyleSheet.image}
                    source={IMAGES.info}
                />
                <Text style={GlobalStyleSheet.text}>Report</Text>
            </TouchableOpacity>

            {props.block === false ?
                null
                :
                <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}>
                    <Image
                        style={GlobalStyleSheet.image}
                        source={IMAGES.block}
                    />
                    <Text style={GlobalStyleSheet.text}>Block</Text>
                </TouchableOpacity>
            }
            
            {props.deleteChat === false ?
                null
                :
                <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}>
                    <Image
                        style={[GlobalStyleSheet.image,{tintColor:colors.title}]}
                        source={IMAGES.delete}
                        />
                    <Text style={[GlobalStyleSheet.text,{color:colors.title}]}>Delete chat</Text>
                </TouchableOpacity>
            }
        </View>
    );
};



export default ChatoptionSheet;