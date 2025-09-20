import React from 'react';
import { useRoute } from '@react-navigation/native';
import { View, Text, SafeAreaView, Image, TextInput, KeyboardAvoidingView, Platform, Keyboard } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Header from '../../layout/Header';
import { IMAGES, SIZES } from '../../constants/theme';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { ScrollView } from 'react-native-gesture-handler';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { useDispatch } from "react-redux";
import { setLastCreatedPost } from "../../../features/posts/postSlice";
import { RadioButton } from 'react-native-paper';
import Loader from '../../components/Custom/loader';
import { useCreatePostMutation } from "../../../features/posts/postApi";


type NextpageProps = StackScreenProps<RootStackParamList, 'Nextpage'>;

const Nextpage = ({ route }: NextpageProps) => {
    const [inputHeight, setInputHeight] = React.useState(300); // grande hauteur par défaut
    React.useEffect(() => {
        const showSub = Keyboard.addListener('keyboardDidShow', () => {
            setInputHeight(150); // petite hauteur quand le clavier est affiché
        });
        const hideSub = Keyboard.addListener('keyboardDidHide', () => {
            setInputHeight(300); // grande hauteur quand le clavier est baissé
        });
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);

    const theme = useTheme();
    const { colors } : {colors : any} = theme;
    const { selectedImages} = route.params;
 // récupération des élements du post
    const [color, setcolor] = React.useState<any>(null);
    const [postType, setChecked] = React.useState('BOOSTER');
    const [content, setContent] = React.useState('');
    const [mode, setMode] = React.useState('MEDIA');
    const [createPost, { isLoading, isSuccess }] = useCreatePostMutation();
    const dispatch = useDispatch();

    const handleCreatePost = async () => {  
        try {
            
            const formData = new FormData();
            selectedImages.forEach((uri, idx) => {
                // Détection du type MIME selon l'extension
                let mimeType = 'image/jpeg';
                if (uri.endsWith('.png')) mimeType = 'image/png';
                else if (uri.endsWith('.jpg') || uri.endsWith('.jpeg')) mimeType = 'image/jpeg';
                else if (uri.endsWith('.gif')) mimeType = 'image/gif';
                // Ajoute le fichier avec le bon type
                                        // Nettoyer le nom du fichier pour éviter les caractères spéciaux
                                        let ext = '';
                                        const match = uri.match(/\.([a-zA-Z0-9]+)$/);
                                        if (match && match[1]) {
                                            ext = '.' + match[1];
                                        } else {
                                            ext = '.jpg'; // fallback si aucune extension trouvée
                                        }
                                        let cleanName = `photo_${idx}_${Date.now()}${ext}`;
                                        console.log('Nom du fichier envoyé:', cleanName);
                                        formData.append('images', {
                                                uri,
                                                type: mimeType,
                                                name: cleanName
                                        } as any);
            });
            
            // Forcer les champs en String pour multer
            formData.append('postType', String(postType));
            formData.append('mode', String(mode));
            formData.append('content', String(content));
            formData.append('backgroundColor', String('#fff'));
            
            // Si pas d'images, ajouter un champ vide pour forcer multer
            if (!selectedImages?.length)
              formData.append('images', '');
            console.log('FormData:', formData);
            const newPost = await createPost(formData).unwrap();
            dispatch(setLastCreatedPost(newPost));
            setContent("");
            return true;
            
        } catch (err: any) {
            console.error("Erreur création post :", err?.data ?? err);
            return false;
        }
    };


  return (
    <SafeAreaView style={{backgroundColor:colors.card,flex:1}}>
          <Header
              title="New Post"
              post={true}
              onPostPress={handleCreatePost}
          />
        <KeyboardAvoidingView
          style={{flex: 1}}
          //behavior={Platform.OS === 'ios' ? 'padding' : ''}
        >
                <View>
                    <View style={{flexDirection: 'row', flexWrap: 'wrap' , paddingVertical: 15, backgroundColor: 'rgba(71,90,119,.25)' }}>

                        {selectedImages.map(uri => (

                             <View
                                key={uri}
                                style={{ width: '33%', height: SIZES.width / 3, padding: 2}}
                            >
                               
                                    <Image
                                        style={{width:'100%',height:'100%', borderRadius: 10 }}
                                        source={{ uri }} 
                                    />
                            </View>

                         ))}
                    </View>
                </View>
           
                  <View style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: 'rgba(0, 0, 0, 0.10)', paddingVertical: 10, paddingLeft: 15, marginBottom: 5, marginLeft: 10}}>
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
                {/* <ScrollView
                    showsVerticalScrollIndicator={true}
                > */}
                    <View style={[GlobalStyleSheet.container]}>
                        <Text style={[GlobalStyleSheet.inputlable, { color: colors.title, opacity: .6 }]}>Ecrire un mot</Text>
                        <View
                            style={[
                                GlobalStyleSheet.inputBox, {
                                    borderColor: colors.border,
                                    borderWidth: 1,
                                    paddingLeft: 20,
                                    height: 'auto'
                                },
                            ]}
                        >
                           
                             <TextInput
                                multiline
                                scrollEnabled
                                value={content}
                                onChangeText={setContent}
                                style={[GlobalStyleSheet.input, { color: colors.title, height: inputHeight, paddingTop: 10, paddingRight: 10, paddingBottom:10, textAlignVertical: 'top' }]}
                                // La hauteur s'ajuste automatiquement selon l'état du clavier
                            />
                        </View>   
                    </View>
                {/* </ScrollView> */}

        </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default Nextpage