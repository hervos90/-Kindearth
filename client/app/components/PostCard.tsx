import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Modal, Dimensions } from 'react-native';
import { COLORS, FONTS, IMAGES, SIZES } from '../constants/theme';
import Swiper from 'react-native-swiper';
import { useNavigation } from '@react-navigation/native';
import LikeBtn from './likebtn/LikeBtn';
import { GlobalStyleSheet } from '../constants/styleSheet';
import { useTheme } from '@react-navigation/native';
import Video from 'react-native-video';
import ImageViewer from "react-native-image-zoom-viewer";
import ImageResizer from '@bam.tech/react-native-image-resizer';
import FastImage from '@d11/react-native-fast-image';
import { red } from 'react-native-reanimated/lib/typescript/Colors';

import { useCreateLikeMutation } from "../../features/likes/likeApi";
import { Like } from "../../features/likes/likeTypes";


const PostCard = ({ postId, isLike, name, profileimage, date, postimage, like, comment, posttitle, posttag, sheetRef, optionSheet, hasStory, reelsvideo, caption, background, visibleBoxes } : any) => {

    const navigation = useNavigation<any>();
    const theme = useTheme();
    const { colors } : {colors : any} = theme;
    const [isShow, setIsShow] = useState(false);
    const [show, setshow] = React.useState(true);
    const [mute, setmute] = React.useState(false);
    const { width: screenWidth } = Dimensions.get("window");
    //permet de redimensionner les images pour ne pas dépasser une certaine taille (ici 800px de large max)
    const [imageHeight, setImageHeight] = useState(200); // hauteur par défaut
    //permet de savoir si l'image est prête
    const [ready, setReady] = useState(false);
    useEffect(() => {
        if (postimage.length > 0) {
            const firstImage = postimage[0].image; // on prend la 1ère image pour la taille
            Image.getSize(
                firstImage,
                (w, h) => {
                const ratio = h / w;
                setImageHeight(screenWidth * ratio); // ajuste hauteur proportionnellement
                setReady(true);
                },
                (err) => console.log("Erreur chargement image", err)
            );
        }
    }, [postimage]);


  //--------------debutgestion des likes---------------------
        // const [isLike, setIsLike] = React.useState(false);
        const [isReplay, seIsReplay] = React.useState(false);
        //appel de la methode Api de création d'un nouveau like
        const [createLike] = useCreateLikeMutation();
    
        //création d'un nouveau like
        const handleCreateLike = async (postId:number, isLike:boolean) => {
            try
            {
                console.log("islike à envoyer ", isLike);
                
                console.log("test commentaire ", postId);
                const saveLike = await createLike({isLike:!isLike, postId:postId, isPost:true}).unwrap();
                console.log("retour  ", postId);
                return true;
            } catch (err: any) {
                console.error("Erreur création d'un commentaire :", err?.data ?? err);
                return false;
            }
        };
    //--------------fin gestion des likes---------------------

    return (
        <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border}}>
            <View style={[GlobalStyleSheet.flexalingjust, { paddingVertical: 10, paddingHorizontal: 15, paddingRight: 5 }]}>
                <View style={GlobalStyleSheet.flexaling}>
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                hasStory == false ?
                                    navigation.navigate('AnotherProfile')
                                    :
                                    navigation.navigate('status', {
                                        name: name,
                                        image: profileimage,
                                        statusData: [IMAGES.profilepic11, IMAGES.profilepic12]
                                    })
                            }}
                        >
                            {
                                hasStory == true ?
                                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                        <Image
                                            style={{ width: 40, height: 40, borderRadius: 50 }}
                                            source={profileimage}
                                        />
                                        <Image
                                            style={{ width: 48, height: 48, position: 'absolute', resizeMode: 'contain' }}
                                            source={IMAGES.cricle}
                                        />
                                    </View>
                                    :
                                    <View>
                                        <Image
                                            style={{ width: 40, height: 40, borderRadius: 50 }}
                                            source={profileimage}
                                        />
                                    </View>
                            }

                        </TouchableOpacity>
                    </View>
                    <View style={{ marginLeft: 10 }}>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('AnotherProfile')}
                        >
                            <Text style={{ ...FONTS.fontSm, ...FONTS.fontMedium, color: colors.title }}>{name}</Text>
                        </TouchableOpacity>
                        <Text style={{ ...FONTS.fontMedium, fontSize: 11, color: colors.text }}>{date}</Text>
                    </View>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity
                        onPress={() => sheetRef.current.openSheet('PostShare')}
                    >
                        <Image
                            style={{
                                width: 18,
                                height: 18,
                                margin: 10,
                                tintColor: colors.title,
                            }}
                            source={IMAGES.share}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => sheetRef.current.openSheet('Postoption')}
                    >
                        <Image
                            style={{ width: 18, height: 18, margin: 10, tintColor: colors.title, }}
                            source={IMAGES.more}
                        />
                    </TouchableOpacity>
                </View>
            </View>
            {reelsvideo ?
                <TouchableOpacity
                    style={{
                        height: SIZES.width - (SIZES.width * (0 / 100)),
                    }}

                    onPress={() => navigation.navigate('Reels')}
                >
                    <Video
                        resizeMode="cover"
                        style={{ width: '100%', height: '100%', }}
                        source={reelsvideo}
                        muted={mute}
                        repeat={true}
                        paused={visibleBoxes.includes(postId) ? false : true }
                        
                    />
                    <TouchableOpacity style={{ position: 'absolute', justifyContent: 'center', alignItems: 'center', bottom: 5, right: 5 }}
                        onPress={() => {
                            setmute(!mute)
                        }}
                    >
                        <View style={{
                            backgroundColor: 'rgba(0,0,0,.6)',
                            width: 30,
                            height: 30,
                            borderRadius: 50
                        }}></View>
                        <Image
                            style={[GlobalStyleSheet.image, { position: 'absolute', tintColor: COLORS.white }]}
                            source={mute ?
                                IMAGES.volumemute
                                :
                                IMAGES.volume
                            }
                        />
                    </TouchableOpacity>
                </TouchableOpacity>
                :

                caption ?

                    <View
                        style={{
                            height: SIZES.width - (SIZES.width * (20 / 100)),
                            backgroundColor: background,
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <View>
                            <Text style={[GlobalStyleSheet.textfont, { ...FONTS.h4, color: COLORS.white }]}>{caption}</Text>
                        </View>
                    </View>
                    :
                    <View>
                        <View style={{ paddingRight: 35, marginBottom: 10 }}>
                            <Text numberOfLines={isShow ? 0 : 2} style={{ ...FONTS.fontRegular, color: colors.title, fontSize: 14 }} onPress={() => setIsShow(prev => !prev)}>{posttitle}</Text>
                            {isShow === false &&
                                <TouchableOpacity
                                    onPress={() => setIsShow(true)}
                                    style={{ position: 'absolute', bottom: -4, right: 0 }}
                                >
                                    <Text style={{ ...FONTS.fontRegular, color: theme.dark ? 'rgba(255,255,255,0.5)' : 'rgba(71, 90, 119, 0.50)', fontSize: 13 }}>More</Text>
                                </TouchableOpacity>
                            }
                        </View>
                        <View style={{ height: imageHeight }} >
                            <Swiper
                                // height={width}
                                showsButtons={false}
                                loop={false}
                                paginationStyle={{
                                    bottom: 10,
                                }}
                                dotStyle={{
                                    width: 5,
                                    height: 5,
                                    backgroundColor: 'rgba(255, 255, 255, 0.40)'
                                }}
                                activeDotStyle={{
                                    width: 6,
                                    height: 6,
                                    backgroundColor: '#fff'
                                }}
                            >
                                {ready && 
                                    postimage.map((data:any, index:any) => {
                                        
                                        return (
                                            
                                            <FastImage
                                            key={index}
                                            style={{ width: "100%", height: imageHeight }}
                                            source={{ uri: data.image }}
                                            resizeMode="cover" // comme dans le feed Facebook
                                            />
                                            
                                        )
                                        
                                    })
                                }
                            </Swiper>
                        </View>
                    </View>
            }
            <View style={{ paddingHorizontal: 15, paddingBottom: 20, paddingRight: 5 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={[GlobalStyleSheet.flexaling, { gap: 22 }]}>
                        <View style={GlobalStyleSheet.flexaling}>
                            <TouchableOpacity>
                                <LikeBtn
                                    color={colors.title}
                                    isLike={isLike}
                                    onPress={() => {
                                        handleCreateLike(postId, isLike);
                                    }}
                                    sizes={'xm'}
                                />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('like')}
                            >
                                <Text style={[GlobalStyleSheet.postlike, { color: colors.title }]}>{like}</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Comments',{ postId })}
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Image
                                    style={{ width: 22, height: 22, resizeMode: 'contain', tintColor: colors.title }}
                                    source={IMAGES.comment}
                                />
                                <Text style={[GlobalStyleSheet.postlike, { color: colors.title }]}>{comment}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    <View>
                        <TouchableOpacity
                            onPress={() => {
                                setshow(!show)
                            }}
                        >
                            <Image
                                style={{ width: 18, height: 18, resizeMode: 'contain', margin: 10, tintColor: show ? colors.title : colors.primary }}
                                source={
                                    show
                                        ?
                                        IMAGES.save
                                        :
                                        IMAGES.save2
                                }
                            />
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={{ marginTop: 5 }}>
                    <Text style={{ ...FONTS.fontRegular, color: theme.dark ? 'rgba(255,255,255,0.4)' : '#475A77', fontSize: 13 }}>{posttag}</Text>
                </View>
            </View>
        </View>
    )
}

export default PostCard