import React, { useEffect, useState } from 'react';
import { PermissionsAndroid, StyleSheet, FlatList, View, Text, SafeAreaView, Image, TouchableOpacity, Platform, Dimensions, Alert } from 'react-native';
import Header from '../../layout/Header';
import { COLORS, FONTS, IMAGES, SIZES } from '../../constants/theme';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { useTheme } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { CameraRoll, PhotoIdentifier, Album } from '@react-native-camera-roll/camera-roll';


interface AlbumWithCover extends Album {
    coverPhotoUri: string | null;
}

type CreatePostScreenProps = StackScreenProps<RootStackParamList, 'createpost'>;

// Composants optimisés avec React.memo()
const AlbumItem = React.memo(({ item, onPress }: { item: AlbumWithCover, onPress: (title: string) => void }) => (
    <TouchableOpacity
        onPress={() => onPress(item.title)}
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
));

const PhotoItem = React.memo(({ item, onPress, isSelected }: { item: PhotoIdentifier, onPress: (uri: string) => void, isSelected: boolean }) => (
    <TouchableOpacity
        onPress={() => onPress(item.node.image.uri)}
        style={[styles.photoItem, isSelected && styles.selectedImageBorder]}
    >
        <Image
            source={{ uri: item.node.image.uri }}
            style={styles.image}
        />
        {isSelected && (
            <View style={styles.checkmarkContainer}>
                <Text style={styles.checkmarkText}>✓</Text>
            </View>
        )}
    </TouchableOpacity>
));


const CreatePost = ({ navigation }: CreatePostScreenProps) => {
    const [albums, setAlbums] = useState<AlbumWithCover[]>([]);
    const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
    const [photos, setPhotos] = useState<PhotoIdentifier[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // Nouvel état pour gérer la sélection multiple
    const [selectedImages, setSelectedImages] = useState<string[]>([]);
    
    // États pour le défilement infini
    const [endCursor, setEndCursor] = useState<string | null>(null);
    const [hasNextPage, setHasNextPage] = useState<boolean>(true);
    const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);

    const theme = useTheme();
    const { colors }: { colors: any } = theme;

    async function requestPermission() {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                Platform.Version >= 33
                    ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
                    : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
            );
            if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                Alert.alert("Permission requise", "Veuillez accorder l'accès à votre galerie pour continuer.");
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
                albumsWithCovers.push({ ...album, coverPhotoUri: coverPhotoUri });
            }
            setAlbums(albumsWithCovers);
        } catch (error) {
            console.error('Erreur lors du chargement des albums avec couvertures:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const loadPhotosFromAlbum = async (albumName: string, afterCursor: string | null = null) => {
        if (!hasNextPage && afterCursor !== null) return;
        
        setIsFetchingMore(true);

        // Convertir null en undefined pour la requête
        const cursor = afterCursor === null ? undefined : afterCursor;
        
        try {
            const result = await CameraRoll.getPhotos({
                first: 150,
                assetType: 'Photos',
                groupName: albumName,
                after: cursor,
            });

            // Ajouter les nouvelles photos à la liste existante
            setPhotos(prevPhotos => [...prevPhotos, ...result.edges]);
            
            // Convertir la valeur du curseur en null si undefined
            const newEndCursor = result.page_info.end_cursor === undefined ? null : result.page_info.end_cursor;
            setEndCursor(newEndCursor);

            setHasNextPage(result.page_info.has_next_page);
            setSelectedAlbum(albumName);

        } catch (error) {
            console.error('Erreur lors du chargement des photos:', error);
        } finally {
            setIsFetchingMore(false);
        }
    };

    useEffect(() => {
        loadAlbumsWithCovers();
    }, []);

    // Fonction pour gérer le défilement infini
    const handleLoadMore = () => {
        if (!isFetchingMore && hasNextPage && selectedAlbum) {
            loadPhotosFromAlbum(selectedAlbum, endCursor);
        }
    };

    // Fonction pour ajouter/retirer une image de la sélection
    const toggleImageSelection = (uri: string) => {
        if (selectedImages.includes(uri)) {
            setSelectedImages(selectedImages.filter(item => item !== uri));
        } else {
            setSelectedImages([...selectedImages, uri]);
        }
    };
    
    const renderAlbumItem = ({ item }: { item: AlbumWithCover }) => (
        <AlbumItem item={item} onPress={loadPhotosFromAlbum} />
    );

    const renderPhotoItem = ({ item }: { item: PhotoIdentifier }) => (
        <PhotoItem
            item={item}
            onPress={toggleImageSelection}
            isSelected={selectedImages.includes(item.node.image.uri)}
        />
    );
    // Créez une fonction de suppression dans votre composant CreatePost
    const removeImage = (uri: string) => {
        setSelectedImages(selectedImages.filter(item => item !== uri));
    };
    return (
        <SafeAreaView style={{ backgroundColor: colors.card, flex: 1 }}>
            <Header
                title="New Post"
                selectedImages={selectedImages}
                // Vous pouvez passer la sélection à l'écran suivant ici

                next={true}
            />
            
            <View style={{ height: 250, backgroundColor: 'rgba(71,90,119,.25)' }}>
                <FlatList
                    data={selectedImages}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                        <View style={styles.selectedImageWrapper}>
                            <Image
                                source={{ uri: item }}
                                style={{ width: 150, height: 200, margin: 5, resizeMode: 'cover', borderRadius: 10 }}
                            />
                            <TouchableOpacity 
                                onPress={() => removeImage(item)} 
                                style={styles.deleteButton}
                            >
                                <Text style={styles.deleteButtonText}>✕</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                    style={{ flex: 1 }} // Ajoutez ce style
                    ListEmptyComponent={() => (
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', width: Dimensions.get('window').width }}>
                            <Text style={{ color: colors.text }}>Aucune image sélectionnée</Text>
                        </View>
                    )}
                />
            </View>
             <View style={[GlobalStyleSheet.flexaling,{paddingHorizontal:15},{borderBottomWidth: 1}]}>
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
                    {selectedAlbum ? `Album: ${selectedAlbum}` : ''}
                </Text>
                {selectedAlbum && (
                    <TouchableOpacity onPress={() => setSelectedAlbum(null)}>
                        <Text style={styles.back}>← Retour</Text>
                    </TouchableOpacity>
                )}
            </View>

            {isLoading ? (
                <View style={styles.loadingContainer}>
                    <Text>Chargement des photos...</Text>
                </View>
            ) : selectedAlbum ? (
                <FlatList
                    key="photo-grid"
                    data={photos}
                    numColumns={3}
                    keyExtractor={(item) => item.node.image.uri}
                    renderItem={renderPhotoItem}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5}
                    style={styles.photoGrid}
                    ListFooterComponent={isFetchingMore ? <Text style={{ textAlign: 'center' }}>Chargement...</Text> : null}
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
        </SafeAreaView>
    );
};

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
        width: Dimensions.get('window').width / 3 - 2,
        height: Dimensions.get('window').width / 3 - 2,
        resizeMode: 'cover',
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
    selectedImageBorder: {
        borderColor: '#00abc5',
        borderWidth: 3,
    },
    checkmarkContainer: {
        position: 'absolute',
        top: 5,
        right: 5,
        backgroundColor: '#00abc5',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkmarkText: {
        color: 'white',
        fontSize: 12,
    },


    //bouton de suppression
     selectedImageWrapper: {
        position: 'relative',
        width: 150,
        height: 200,
        margin: 5,
    },
    selectedImageThumbnail: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    deleteButton: {
        position: 'absolute',
        top: 5,
        right: 5,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 15,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default CreatePost;