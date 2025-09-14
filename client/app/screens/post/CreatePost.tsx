import React, { useEffect, useState } from 'react';
import { PermissionsAndroid, StyleSheet, FlatList, View, Text, SafeAreaView, Image, TouchableOpacity, Platform, Dimensions, Alert  } from 'react-native';
import Header from '../../layout/Header';
import { COLORS, FONTS, IMAGES, SIZES } from '../../constants/theme';
import { ScrollView } from 'react-native-gesture-handler';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { useTheme } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { CameraRoll, PhotoIdentifier, Album, GetPhotosParams } from '@react-native-camera-roll/camera-roll';

const postimage = [
    {
        id: "1",
        image: IMAGES.profilepic1
    },
    {
        id: "2",
        image: IMAGES.profilepic2
    },
    {
        id: "3",
        image: IMAGES.profilepic3
    },
    {
        id: "4",
        image: IMAGES.profilepic4
    },
    {
        id: "5",
        image: IMAGES.storypic2
    },
    {
        id: "6",
        image: IMAGES.storypic3
    },
    {
        id: "7",
        image: IMAGES.storypic4
    },
    {
        id: "8",
        image: IMAGES.storypic1
    },
    {
        id: "9",
        image: IMAGES.profilepic5
    },
    {
        id: "10",
        image: IMAGES.profilepic6
    },
    {
        id: "11",
        image: IMAGES.profilepic7
    },
    {
        id: "12",
        image: IMAGES.profilepic8
    },
    {
        id: "13",
        image: IMAGES.profilepic9
    },
    {
        id: "14",
        image: IMAGES.profilepic10
    },
    {
        id: "15",
        image: IMAGES.profilepic11
    },
    {
        id: "16",
        image: IMAGES.profile2
    },
];


interface AlbumWithCover extends Album {
    coverPhotoUri: string | null;
}

type CreatePostScreenProps = StackScreenProps<RootStackParamList, 'createpost'>;

const CreatePost = ({ navigation } : CreatePostScreenProps) => {




    //-----------album et photos----------------
    const [albums, setAlbums] = useState<AlbumWithCover[]>([]);
    const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
    const [photos, setPhotos] = useState<PhotoIdentifier[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    //  const [photos, setPhotos] = useState<PhotoIdentifier[]>([]);
    const [endCursor, setEndCursor] = useState<string | null>(null);
    const [hasNextPage, setHasNextPage] = useState<boolean>(true);
    const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);

    async function requestPermission() {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
            Platform.Version >= 33
                ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
                : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
            {
                title: "Accès aux photos",
                message: "L'application a besoin d'accéder à vos photos",
                buttonNeutral: "Demander plus tard",
                buttonNegative: "Annuler",
                buttonPositive: "OK",
            }
            );
            if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            console.log("Permission refusée !");
            return false;
            }
        }
        return true;
    }


    const loadAlbumsWithCovers = async () => {
        setIsLoading(true);
        const hasPermission = await requestPermission();
        if (!hasPermission) {
            setIsLoading(false);
            return;
        }
        try {
            const fetchedAlbums = await CameraRoll.getAlbums();
            const albumsWithCovers: AlbumWithCover[] = [];

            for (const album of fetchedAlbums) {
                const photos = await CameraRoll.getPhotos({
                    first: 1,
                    groupName: album.title,
                    assetType: 'Photos',
                });
                const coverPhotoUri = photos.edges.length > 0 ? photos.edges[0].node.image.uri : null;
                albumsWithCovers.push({
                    ...album,
                    coverPhotoUri: coverPhotoUri,
                });
            }
            setAlbums(albumsWithCovers);
        } catch (error) {
            console.error('Error loading albums with covers:', error);
        } finally {
            setIsLoading(false);
        }
    };


    // const loadPhotosFromAlbum = async (albumName: string) => {
    //     setIsLoading(true);
    //     const hasPermission = await requestPermission();
    //     if (!hasPermission) {
    //         setIsLoading(false);
    //         return;
    //     }

    //     try {
    //         const result = await CameraRoll.getPhotos({
    //             first: 50,
    //             assetType: 'Photos',
    //             groupName: albumName,
    //         });
    //         setPhotos(result.edges);
    //         setSelectedAlbum(albumName);
    //     } catch (error) {
    //         console.error('Error loading photos from album:', error);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };



     const loadPhotosFromAlbum = async (albumName: string, afterCursor: string | null = null) => {
        if (!hasNextPage && afterCursor !== null) return;
        
        setIsFetchingMore(true);
        const cursor = afterCursor === null ? undefined : afterCursor;
        try {
            const result = await CameraRoll.getPhotos({
                first: 50,
                assetType: 'Photos',
                groupName: albumName,
                after: cursor, // Utilisez le curseur pour le défilement infini
            });

            // Mettez à jour les photos en ajoutant les nouvelles à la liste existante
            setPhotos(prevPhotos => [...prevPhotos, ...result.edges]);
            
            // Stockez le nouveau curseur et l'état de la pagination
             // Correction : si end_cursor est undefined, on le convertit en null
            const newEndCursor = result.page_info.end_cursor === undefined ? null : result.page_info.end_cursor;
            setEndCursor(newEndCursor);
            // setEndCursor(result.page_info.end_cursor);
            setHasNextPage(result.page_info.has_next_page);
            setSelectedAlbum(albumName);

        } catch (error) {
            console.error('Erreur lors du chargement des photos:', error);
        } finally {
            setIsFetchingMore(false);
        }
    };
    
    // Fonction pour charger la page suivante
    const handleLoadMore = () => {
        if (!isFetchingMore && hasNextPage) {
            loadPhotosFromAlbum(selectedAlbum!, endCursor);
        }
    };

    useEffect(() => {
        loadAlbumsWithCovers();
    }, []);

 const [imageUrl, setImageUrl] = React.useState(IMAGES.profilepic1);

    const renderAlbumItem = ({ item }: { item: AlbumWithCover }) => (
        <TouchableOpacity
            onPress={() => loadPhotosFromAlbum(item.title)}
            style={styles.albumBlock}
        >
            {item.coverPhotoUri ? (
                <Image source={{ uri: item.coverPhotoUri }} style={styles.coverImage} />
            ) : (
                <View style={styles.noCover} />
            )}
            <View style={styles.albumTextContainer}>
                <Text style={styles.albumTitle}>{item.title}</Text>
                <Text style={styles.albumCount}>({item.count})</Text>
            </View>
        </TouchableOpacity>
    );

    const renderPhotoItem = ({ item }: { item: PhotoIdentifier }) => (
        <TouchableOpacity onPress={() => setImageUrl({ uri: item.node.image.uri })} style={styles.photoItem}>
            <Image
                source={{ uri: item.node.image.uri }}
                style={styles.image}
            />
        </TouchableOpacity>
    );



    const [imageurl, setimageurl] = React.useState(IMAGES.profilepic1);
    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    return (
        <SafeAreaView style={{ backgroundColor: colors.card, flex: 1 }}>
            <Header
                title="New Post"
                next={true}
            />
            <View>
                <View style={{ paddingVertical: 30, backgroundColor: 'rgba(71,90,119,.25)' }}>
                    <Image
                        style={{
                            height: SIZES.width - (SIZES.width * (20 / 100)),
                            width: '100%',
                            resizeMode: 'contain'
                        }}
                        source={imageUrl}
                    />
                </View>
            </View>
             <View style={[GlobalStyleSheet.flexaling,{paddingHorizontal:15}]}>
                <Text style={{ flex: 1, ...FONTS.fontMedium, ...FONTS.h5, color: colors.title }}>Gallery</Text>
                <TouchableOpacity
                    onPress={() => navigation.navigate('WriteCaption')}
                    style={{padding:10}}
                >
                    <Image
                        style={{ height: 24, width: 24, tintColor: colors.title }}
                        source={IMAGES.write}
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    style={{padding:10}}
                >
                    <Image
                        style={{height:24,width:24,tintColor:colors.title}}
                        source={IMAGES.camera}
                    />
                </TouchableOpacity>
            </View>
            <View style={[GlobalStyleSheet.flexaling, { paddingHorizontal: 15 }]}>
                <Text style={{ flex: 1, ...FONTS.fontMedium, ...FONTS.h5, color: colors.title }}>
                    {selectedAlbum ? `Album: ${selectedAlbum}` : 'Albums disponibles'}
                </Text>
                {selectedAlbum && (
                    <TouchableOpacity onPress={() => setSelectedAlbum(null)}>
                        <Text style={styles.back}>← Retour</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* <View style={{ flexDirection: 'row', flexWrap: 'wrap', flex: 1 }}> */}
                {isLoading ? (
                    <View style={styles.loadingContainer}>
                        <Text>Chargement des photos...</Text>
                    </View>
                ) : selectedAlbum ? (
                    <FlatList
                        key="photo-grid"
                        data={photos}
                        numColumns={4}
                        onEndReached={handleLoadMore} // Détecte la fin de la liste
                        onEndReachedThreshold={0.5} // Charge 50% avant la fin de la liste
                        ListFooterComponent={isFetchingMore ? <Text>Chargement...</Text> : null}
                        keyExtractor={(item) => item.node.image.uri}
                        renderItem={renderPhotoItem}
                        style={styles.photoGrid}
                    />
                ) : (
                    <FlatList
                        key="album-grid"
                        data={albums}
                        keyExtractor={(item) => item.title}
                        renderItem={renderAlbumItem}
                        numColumns={2}
                        style={styles.albumList}
                    />
                )}
            {/* </View> */}
        </SafeAreaView>
    )
}


// const styles = StyleSheet.create({
//     albumList: {
//         flex: 1,
//     },
//     albumBlock: {
//         flex: 1,
//         margin: 5,
//         alignItems: 'center',
//     },
//     coverImage: {
//         width: Dimensions.get('window').width / 2 - 15,
//         height: 150,
//         borderRadius: 8,
//     },
//     noCover: {
//         width: Dimensions.get('window').width / 2 - 15,
//         height: 150,
//         backgroundColor: '#ccc',
//         borderRadius: 8,
//     },
//     albumTextContainer: {
//         marginTop: 5,
//         alignItems: 'center',
//     },
//     albumTitle: {
//         fontSize: 14,
//         fontWeight: 'bold',
//         textAlign: 'center',
//     },
//     albumCount: {
//         fontSize: 12,
//         color: '#666',
//         textAlign: 'center',
//     },
//     photoGrid: {
//         flex: 1,
//     },
//     image: {
//         width: Dimensions.get('window').width / 4 - 2,
//         height: Dimensions.get('window').width / 4 - 2,
//         // width: '25%', height: SIZES.width / 4, padding: 1 
//         margin: 1,
//     },
//     back: {
//         color: '#FF3B30',
//         fontSize: 14,
//         padding: 10,
//     },
//     loadingContainer: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
// });

const styles = StyleSheet.create({
    albumList: {
        flex: 1,
    },
    albumBlock: {
        flex: 1,
        margin: 5,
        alignItems: 'center',
    },
    coverImage: {
        width: Dimensions.get('window').width / 2 - 15,
        height: 150,
        borderRadius: 8,
    },
    noCover: {
        width: Dimensions.get('window').width / 2 - 15,
        height: 150,
        backgroundColor: '#ccc',
        borderRadius: 8,
    },
    albumTextContainer: {
        marginTop: 5,
        alignItems: 'center',
    },
    albumTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    albumCount: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
    },
    photoGrid: {
        flex: 1,
    },
    photoItem: {
        width: Dimensions.get('window').width / 4 - 2,
        height: Dimensions.get('window').width / 4 - 2,
        margin: 1,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    back: {
        color: '#FF3B30',
        fontSize: 14,
        padding: 10,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default CreatePost;