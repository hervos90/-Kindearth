import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import {IMAGES } from '../../constants/theme';
import { useTheme } from '@react-navigation/native';

const SongoptionSheet = (props:any) => {

    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    const [show, setshow] = React.useState(true);

    return (
        <View style={[GlobalStyleSheet.container,{paddingTop:30}]}>
            <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}>
                <Image
                    style={GlobalStyleSheet.image}
                    source={IMAGES.info}
                />
                <Text style={GlobalStyleSheet.text}>Report audio</Text>
            </TouchableOpacity>

            {props.unseved === false ?
                <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}
                    onPress={() => {
                        setshow(!show)
                    }}
                >
                    <Image
                        style={[GlobalStyleSheet.image, { tintColor: colors.title }]}
                        source={
                            show
                                ?
                                IMAGES.save2
                                :
                                IMAGES.save
                        }
                    />
                    <Text style={[GlobalStyleSheet.text, { color: colors.title }]}>Unseved audio</Text>
                </TouchableOpacity>

                :

                <TouchableOpacity style={GlobalStyleSheet.TouchableOpacity}
                    onPress={() => {
                        setshow(!show)
                    }}
                >
                    <Image
                        style={[GlobalStyleSheet.image, { tintColor: colors.title }]}
                        source={
                            show
                                ?
                                IMAGES.save
                                :
                                IMAGES.save2
                        }
                    />
                    <Text style={[GlobalStyleSheet.text, { color: colors.title }]}>Save audio</Text>
                </TouchableOpacity>
            }
        </View>
    );
};



export default SongoptionSheet;