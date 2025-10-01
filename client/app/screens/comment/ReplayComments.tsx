import React, { useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS, IMAGES } from '../../constants/theme';
import { useTheme } from '@react-navigation/native';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { TextInput } from 'react-native-gesture-handler';
import Collapsible from 'react-native-collapsible';
import LikeBtn from '../../components/likebtn/LikeBtn';
import { useNavigation } from '@react-navigation/native';
import ActionSheet2 from '../components/ActionSheet2';
import { useCreateCommentMutation } from "../../../features/comments/commentApi";
import { useDispatch } from "react-redux";
import { setLastCreatedComment } from "../../../features/comments/commentSlice";
import { CreateCommentRequest, Comment} from "../../../features/comments/commentTypes";
import { ca, is, se } from 'date-fns/locale';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { useGetCommentByIdQuery } from '../../../features/comments/commentApi';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useCreateLikeMutation } from "../../../features/likes/likeApi";
import { Like } from "../../../features/likes/likeTypes";


const Item = ({  handleCreateLike, setIsLike, islike, id, postId, title, image, time, comment, like, commentNumber, replies, sheetRef, hasStory, navigation }: any) => {

    const [show, setshow] = React.useState(true);
    const theme = useTheme();

    const { colors } : {colors : any} = theme;

    return (
    
        <View
            style={[GlobalStyleSheet.container,{marginTop:0}]}
        >
            <View style={{ marginBottom: 20 }}>
                <View style={{ flexDirection: 'row' }}>
                    <View style={{marginTop:10}}>
                        <TouchableOpacity
                            onPress={() => {
                                hasStory == false ?
                                navigation.navigate('status', {
                                    name: title,
                                    image: image,
                                    statusData: [IMAGES.profilepic11, IMAGES.profilepic12]
                                })
                                :
                                navigation.navigate('AnotherProfile')
                            }}
                        >
                            {
                                hasStory == false ?
                                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                        <Image
                                            style={{ width: 42, height: 42, borderRadius: 50 }}
                                            source={image}
                                        />
                                        <Image
                                            style={{ width: 50, height: 50, position: 'absolute',resizeMode:'contain' }}
                                            source={IMAGES.cricle}
                                        />
                                    </View>
                                    :
                                    <View>
                                        <Image
                                            style={{ width: 42, height: 42, borderRadius: 50 }}
                                            source={image}
                                        />
                                    </View>
                            }
                            
                        </TouchableOpacity>
                    </View>
                    <View style={{ marginLeft: 10, flex: 1 }}>
                        <View style={[GlobalStyleSheet.flexaling,{gap: 10 }]}>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('AnotherProfile')}
                            >
                                <Text style={[GlobalStyleSheet.textfont,{ marginBottom: 5,color:colors.title }]}>{title}</Text>
                            </TouchableOpacity>
                            <View style={{ width: 6, height: 6, borderRadius: 100, backgroundColor: colors.placeholder, opacity: .5 }} />
                            <Text style={{ ...FONTS.fontSm, ...FONTS.fontMedium, color: colors.text, opacity: .5 }}>{time}</Text>
                        </View>
                        <View>
                            <Text style={{ ...FONTS.font, ...FONTS.fontMedium, color: colors.title, marginBottom: 10 }}>{comment}</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                            <TouchableOpacity>
                                <LikeBtn
                                    color={colors.title}
                                    isLike={islike}
                                    onPress={() => {
                                        handleCreateLike(id, islike);
                                    }}
                                    sizes={'xm'}
                                />
                            </TouchableOpacity>
                            <Text style={[GlobalStyleSheet.textfont,{color:colors.title}]}>{like}</Text>
                           
                           
                        </View>
                    </View>
                    <View>
                        <TouchableOpacity
                             onPress={() => sheetRef.current.openSheet('Chatoption')}
                        >
                            <Image
                                style={{ width: 15, height: 15, resizeMode: 'contain', marginTop: 15,tintColor:colors.title }}
                                source={IMAGES.more}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
                {replies && replies.length > 0 &&
                    <View
                        style={{
                            marginLeft: 46
                        }}
                    >
                        {/* <TouchableOpacity> */}
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                                {/* <Text style={[GlobalStyleSheet.textfont, {color:colors.text}]}>Replay</Text>
                                <Text style={[GlobalStyleSheet.textfont, { color: COLORS.text }]}>{commentNumber}</Text> */}
                                {/* <Image
                                    style={{ width: 15, height: 15, tintColor: colors.text, transform: [{ rotate: show == true ? '0deg':'-180deg' }], }}
                                    source={IMAGES.downarrow}
                                /> */}

                            </View>
                        {/* </TouchableOpacity> */}


                            <View style={{ marginTop: 10,paddingLeft:10 }}>
                                {replies.map((data:any, index:any) => (
                                    <View style={{ flexDirection: 'row', marginBottom: 10 }} key={index}>
                                        <View>
                                            <TouchableOpacity
                                                onPress={() => {
                                                    data.hasStory == false ?
                                                        navigation.navigate('status', {
                                                            name: title,
                                                            image: image,
                                                            statusData: [IMAGES.profilepic11, IMAGES.profilepic12]
                                                        })
                                                        :
                                                        navigation.navigate('AnotherProfile')
                                                }}
                                            >
                                                {
                                                    data.hasStory == false ?
                                                        <View>
                                                            <Image
                                                                style={{ width: 40, height: 40, borderRadius: 50 }}
                                                                source={data.user.profilePicture ? { uri: `http://localhost:3000/uploads/${data.user.profilePicture}` } : IMAGES.defaultprofile }
                                                            />
                                                            <Image
                                                                style={{ width: 48, height: 48, position: 'absolute', bottom: -4, right:-4,resizeMode:'contain' }}
                                                                source={IMAGES.cricle}
                                                            />
                                                        </View>
                                                        :
                                                        <View>
                                                            <Image
                                                                style={{ width: 40, height: 40, borderRadius: 50 }}
                                                                source={data.user.profilePicture ? { uri: `http://localhost:3000/uploads/${data.user.profilePicture}` } : IMAGES.defaultprofile }
                                                            />
                                                        </View>
                                                }

                                            </TouchableOpacity>
                                        </View>
                                        <View style={{ marginLeft: 10, flex: 1 }}>
                                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                                                <TouchableOpacity
                                                    onPress={() => navigation.navigate('AnotherProfile')}
                                                >
                                                    <Text style={[GlobalStyleSheet.textfont,{ marginBottom: 5,color:colors.title }]}>{data.user.userName}</Text>
                                                </TouchableOpacity>
                                                <View style={{ width: 6, height: 6, borderRadius: 100, backgroundColor: colors.placeholder, opacity: .5 }} />
                                                <Text style={{ ...FONTS.fontSm, ...FONTS.fontMedium, color: colors.text, opacity: .5 }}>{formatDistanceToNow(new Date(data.createdAt), {
                                                                addSuffix: true,
                                                                locale: fr,
                                                              }).replace('environ ', '')}</Text>
                                            </View>
                                            <View>
                                                <Text style={{ ...FONTS.font, ...FONTS.fontMedium, color: colors.title, marginBottom: 10 }}>{data.content}</Text>
                                            </View>
                                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                                <TouchableOpacity>
                                                   <LikeBtn
                                                        color={colors.title}
                                                        isLike={data.like.length > 0 ? data.like[0].isLike : false}
                                                        onPress={() => {
                                                            handleCreateLike(data.id, data.like.length > 0 ? data.like[0].isLike : false);
                                                        }}
                                                        sizes={'xm'}
                                                    />
                                                </TouchableOpacity>
                                               
                                                <Text style={[GlobalStyleSheet.textfont,{fontSize:12,color:colors.title}]}>{data._count.like}</Text>
                                            </View>
                                        </View>
                                        <View>
                                            <TouchableOpacity
                                               onPress={() => sheetRef.current.openSheet('Chatoption')}
                                            >
                                                <Image
                                                    style={{ width: 15, height: 15, resizeMode: 'contain', marginTop: 15 }}
                                                    source={IMAGES.more}
                                                />
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                ))}
                            </View>
                    </View>
                }
            </View>
        </View>
    )
};




type ReplayCommentsScreenProps = StackScreenProps<RootStackParamList, 'ReplayComments'>;
const ReplayComments = ({ route } : ReplayCommentsScreenProps) => {
    
    const theme = useTheme();
    const dispatch = useDispatch();
    const { colors } : {colors : any} = theme;

    const sheetRef = React.useRef<any>(null);
    const navigation = useNavigation<any>();


    //--------------création d'un commentaire---------------------
    //élements à envoyer pour la création d'un commentaire
    const { postId, parentId} = route.params;
    const [content, setContent] = React.useState("");
    const [createComment] = useCreateCommentMutation();

    //création d'un nouvel objet commentaire
    const newComment: CreateCommentRequest  = {content, parentId: parentId ? parentId : null, postId}; 
    const handleCreateComment = async () => {
        try
        {
            const saveComment = await createComment(newComment).unwrap();
            setContent(""); 
            return true;
        } catch (err: any) {
            console.error("Erreur création d'un commentaire :", err?.data ?? err);
            return false;
        }
    };

    //récupération des commentaires et des réponses aux commentaire
    const { data:comment, isLoading, error } = useGetCommentByIdQuery(parentId, {
        skip: !parentId, // en'envoie pas de requête si pas de postId
    });
    // definition d'un referentiel de flatlist pour le scroll
    const flatListRef = React.useRef<FlatList<Comment>>(null);
    //--------------fin création d'un commentaire---------------------


    //--------------debutgestion des likes---------------------
        const [isLike, setIsLike] = React.useState(false);
        const [isReplay, seIsReplay] = React.useState(false);
        //appel de la methode Api de création d'un nouveau like
        const [createLike] = useCreateLikeMutation();
    
        //création d'un nouveau like
        const handleCreateLike = async (commentId:number, isLike:boolean) => {
            try
            {
                console.log("islike à envoyer ", isLike);
                
                console.log("test commentaire ", commentId);
                const saveLike = await createLike({commentId, parentId:parentId, isLike:!isLike, isReplay:true, postId, isPost:false, isComment:true}).unwrap();
                console.log("retour  ", commentId);
                return true;
            } catch (err: any) {
                console.error("Erreur création d'un commentaire :", err?.data ?? err);
                return false;
            }
        };
    //--------------fin gestion des likes---------------------
    


    // Scroll quand le nombre de replies change
    useEffect(() => {
        if (comment?.replies && comment.replies.length > 0) {
        flatListRef.current?.scrollToEnd({ animated: true});
        }
    }, [comment?.replies?.length]);

 

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: colors.card,
            }}
        >
            <View style={GlobalStyleSheet.container}>
                <View style={{ height: 50, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                        >
                            <Image
                                style={{ width: 18, height: 18,tintColor:colors.title }}
                                source={IMAGES.arrowleft}
                            />
                        </TouchableOpacity>
                        <View>
                            <Text style={{ ...FONTS.fontMedium, fontSize: 16, color: colors.title, marginLeft: 20 }}>Comments</Text>
                        </View>
                    </View>
                    <View>
                        <Text style={{ ...FONTS.fontMedium, fontSize: 16, color: colors.title }}>365</Text>
                    </View>
                </View>
                <View style={{ marginBottom: 10 }}>
                    <TouchableOpacity
                        style={{
                            zIndex: 1,
                            position: 'absolute',
                            top: 13,
                            left: 15
                        }}
                    >
                        <Image
                            style={{
                                tintColor: colors.text,
                                width: 20,
                                height: 20,
                            }}
                            source={IMAGES.happy}
                        />
                    </TouchableOpacity>
                    <TextInput
                        value={content} 
                        onChangeText={setContent}
                        placeholder='Send your comment...'
                        placeholderTextColor={colors.placeholder}
                        style={[
                            GlobalStyleSheet.inputBox, {
                                backgroundColor: colors.input,
                            },
                        ]}
                    />
                    <TouchableOpacity
                        style={{
                            zIndex: 1,
                            position: 'absolute',
                            top: 13,
                            right: 15
                        }}
                        onPress={handleCreateComment}
                    >
                        <Image
                            style={{
                                tintColor: colors.primary,
                                width: 20,
                                height: 20,
                            }}
                            source={IMAGES.send}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            <KeyboardAvoidingView
                style={{flex: 1}}
                behavior={Platform.OS === "ios" ? "padding" : "height"} // iOS vs Android
            >
                <FlatList
                    ref={flatListRef}
                    showsVerticalScrollIndicator={false}
                    data={comment?[comment]:[]} 
                    renderItem={({ item }) => <Item
                        postId={postId}
                        title={item.user.userName}
                        image={item.user.profilePicture ? { uri: `http://localhost:3000/uploads/${item.user.profilePicture}` } : IMAGES.defaultprofile  }
                        id={item.id}
                        time={formatDistanceToNow(new Date(item.createdAt), {
                                                                addSuffix: true,
                                                                locale: fr,
                                                              }).replace('environ ', '')}
                        comment={item.content}
                        like={item._count.like}
                        islike={item.like.length > 0 ? item.like[0].isLike : false}
                        commentNumber={item._count.replies}
                        //counter={item.counter}
                        replies={item.replies}
                        sheetRef={sheetRef}
                        hasStory={true}
                        navigation={navigation}
                        theme={theme}
                        handleCreateLike={handleCreateLike} 
                    />
                    }
                    contentContainerStyle={{ paddingBottom: 50 }} 
                    keyExtractor={item => item.id.toString()}
                />
            </KeyboardAvoidingView>
            <ActionSheet2
                ref={sheetRef}
                deleteChat={false}
            />
        </SafeAreaView>
    )
}

export default ReplayComments;