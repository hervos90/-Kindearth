import React from 'react';
import { View, Text, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import Header from '../../layout/Header';
import { FONTS, COLORS, IMAGES } from '../../constants/theme';
import { TextInput } from 'react-native-gesture-handler';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { RadioButton } from 'react-native-paper';
import Loader from '../../components/Custom/loader';
import { useCreatePostMutation } from "../../../features/posts/postApi";
import { useDispatch } from "react-redux";
import { setLastCreatedPost } from "../../../features/posts/postSlice";
import { ca, se } from 'date-fns/locale';

const ColoesData = [
    {
        id: '1',
        backgroundColor:COLORS.primary
    },
    {
        id: '2',
        backgroundColor: '#f151a7'
    },
    {
        id: '3',
        backgroundColor: '#00abc5'
    },
    {
        id: '4',
        backgroundColor: '#8c55e2'
    },
    {
        id: '5',
        backgroundColor: '#050020'
    },
];



const WriteCaption = () => {

    // récupération des élements du post
    const [color, setcolor] = React.useState<any>(COLORS.primary);
    const [postType, setChecked] = React.useState('BOOSTER');
    const [caption, setCaption] = React.useState('');
    const [mode, setMode] = React.useState('TEXT');
    const [createPost, { isLoading, isSuccess }] = useCreatePostMutation();
    const dispatch = useDispatch();
    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    []

    const handleCreatePost = async () => {
        
        try {
            const formData = new FormData();
            formData.append('backgroundColor', String(color));
            formData.append('postType', String(postType));
            formData.append('mode', String(mode));
            formData.append('caption', String(caption));
            formData.append('images', ''); // Force multer à parser le body même sans fichier
            const newPost = await createPost(formData).unwrap();

            dispatch(setLastCreatedPost(newPost));
            setCaption("");
            return true;
        } catch (err: any) {
            console.error("Erreur création post :", err?.data ?? err);
            return false;
        }
    };


  return (
    <SafeAreaView style={{backgroundColor:colors.card,flex:1}}>
          <Header
              title="Write Caption"
              post={true}
              onPostPress={handleCreatePost}
          />
        <KeyboardAvoidingView
          style={{flex: 1}}
          //behavior={Platform.OS === 'ios' ? 'padding' : ''}
        >
            <Loader loading={isLoading} />
              <View style={{
                  width: '100%',
                  flex:1,
                  backgroundColor:color,
                  justifyContent:'center',
                  paddingVertical:30
              }}>
                  <TextInput
                      multiline
                      value={caption} onChangeText={setCaption}
                      placeholderTextColor={'rgba(255,255,255,.5)'}
                      placeholder='Write a Caption'
                      style={{ ...FONTS.h3,textAlignVertical:'center',color: '#fff', width: '100%', height: '100%', textAlign: 'center', paddingHorizontal: 20}}
                  />
              </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: 'rgba(0, 0, 0, 0.10)', paddingVertical: 10, paddingLeft: 15, marginBottom: 10, marginLeft: 10}}>
             <RadioButton.Android
                value="BOOSTER"
                status={ postType === 'BOOSTER' ? 'checked' : 'unchecked' }
                onPress={() => setChecked('BOOSTER')}
                 color="#6200ee"
                    uncheckedColor="#aaa"
                    // taille du cercle
                />
                <Text style={{ marginRight: 15}}>Booster</Text>
                <RadioButton.Android
                value="EMOTION"
                status={ postType === 'EMOTION' ? 'checked' : 'unchecked' }
                onPress={() => setChecked('EMOTION')}
                color="#6200ee"
                    uncheckedColor="#aaa"
                    // taille du cercle
                />
                <Text style={{ marginRight: 15}}>Emotion</Text>
                <RadioButton.Android
                value="GRATITUDE"
                status={ postType === 'GRATITUDE' ? 'checked' : 'unchecked' }
                onPress={() => setChecked('GRATITUDE')}
                color="#6200ee"
                uncheckedColor="#aaa"
                    // taille du cercle
                    
                />
                <Text style={{ marginRight: 15}}>Gratitude</Text>

          </View>
          <Text style={[GlobalStyleSheet.headerstyle, { ...FONTS.fontMedium, ...FONTS.h5,paddingVertical: 10, paddingLeft: 15, marginBottom: 10, backgroundColor:colors.card,borderBottomColor:colors.border,color:colors.title }]}>Colors</Text>

          <View style={[GlobalStyleSheet.flexaling,{paddingHorizontal:15,paddingBottom:30}]}>
            {ColoesData.map((data,index) => {
                return (
                    <View key={index}>
                        <TouchableOpacity
                            onPress={() => {
                                setcolor(data.backgroundColor)
                            }}
                        >
                            <View style={{ backgroundColor: data.backgroundColor, height: 30, width: 30, borderRadius: 50, marginRight: 10,alignItems:'center',justifyContent:'center' }}>
                                {data.backgroundColor == color &&
                                    <Image
                                        style={[GlobalStyleSheet.image2, { tintColor: COLORS.white, width: 18, height: 18 }]}
                                        source={IMAGES.check}
                                    />
                                }
                                </View>
                        </TouchableOpacity>
                    </View>     
                )
            })}   
          </View>
        </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default WriteCaption;