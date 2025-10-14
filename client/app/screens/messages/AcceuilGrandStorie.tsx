import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  StatusBar,
  FlatList,
  Dimensions,
  Animated
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

// Types TypeScript
interface User {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
  storyImage: string;
}

interface Status {
  id: string;
  userId: string;
  user: User;
  image: string;
  text: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked: boolean;
}

// Données mockées adaptées à la bienveillance
const users: User[] = [
  {
    id: '1',
    name: 'Marie',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    storyImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400',
    isOnline: true
  },
  {
    id: '2',
    name: 'Thomas',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    storyImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    isOnline: false
  },
  {
    id: '3',
    name: 'Sophie',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    storyImage: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400',
    isOnline: true
  },
  {
    id: '4',
    name: 'Lucas',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    storyImage: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400',
    isOnline: true
  },
  {
    id: '5',
    name: 'Emma',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    storyImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400',
    isOnline: false
  }
];

const initialStatuses: Status[] = [
  {
    id: '1',
    userId: '1',
    user: users[0],
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400',
    text: 'Prendre le temps de respirer et de se reconnecter avec soi-même. La nature nous offre tant de beauté 🌿 #meditation #bienveillance',
    likes: 24,
    comments: 5,
    timestamp: '2h',
    isLiked: false
  },
  {
    id: '2',
    userId: '2',
    user: users[1],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    text: 'Chaque montagne à gravir nous rend plus fort. Aujourd\'hui, je célèbre les petits progrès 🏔️ #positivite #inspiration',
    likes: 18,
    comments: 3,
    timestamp: '4h',
    isLiked: true
  },
  {
    id: '3',
    userId: '3',
    user: users[2],
    image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400',
    text: 'Partager un sourire, écouter sans juger, être présent pour les autres. Ces petits gestes changent tout ✨ #bienveillance #entraide',
    likes: 32,
    comments: 8,
    timestamp: '6h',
    isLiked: false
  },
  {
    id: '4',
    userId: '4',
    user: users[3],
    image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400',
    text: 'La gratitude transforme ce que nous avons en assez. Merci pour cette belle journée 🙏 #gratitude #mindfulness',
    likes: 15,
    comments: 2,
    timestamp: '8h',
    isLiked: false
  }
];

const HomeScreen: React.FC = () => {
  const [statuses, setStatuses] = useState<Status[]>(initialStatuses);
  const [searchText, setSearchText] = useState<string>('');

  const handleLike = (statusId: string) => {
    setStatuses(prevStatuses =>
      prevStatuses.map(status =>
        status.id === statusId
          ? {
              ...status,
              likes: status.isLiked ? status.likes - 1 : status.likes + 1,
              isLiked: !status.isLiked
            }
          : status
      )
    );
  };

  const extractHashtags = (text: string) => {
    const words = text.split(' ');
    return words.filter(word => word.startsWith('#'));
  };

  const renderUserStory = ({ item }: { item: User }) => (
    <TouchableOpacity style={styles.storyContainer}>
      <View style={styles.storyRectangle}>
        <Image source={{ uri: item.storyImage }} style={styles.storyImage} />
        <View style={styles.storyContent}>
          <View style={styles.storyUserInfo}>
            <View style={[styles.avatarContainer, item.isOnline && styles.online]}>
              <Image source={{ uri: item.avatar }} style={styles.storyAvatar} />
            </View>
            <Text style={styles.storyName}>{item.name}</Text>
          </View>
          <View style={styles.storyOverlay} />
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderStatus = ({ item }: { item: Status }) => {
    const hashtags = extractHashtags(item.text);
    const mainText = item.text.replace(/#\w+/g, '').trim();

    return (
      <View style={styles.statusCard}>
        {/* En-tête du statut */}
        <View style={styles.statusHeader}>
          <View style={styles.userContainer}>
            <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{item.user.name}</Text>
              <View style={styles.timestampContainer}>
                <Icon name="clock-outline" size={12} color="#7E8E9F" />
                <Text style={styles.timestamp}>{item.timestamp}</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.menuButton}>
            <Icon name="heart-outline" size={20} color="#7E8E9F" />
          </TouchableOpacity>
        </View>

        {/* Image du statut */}
        <View style={styles.statusImageContainer}>
          <Image source={{ uri: item.image }} style={styles.statusImage} />
        </View>

        {/* Actions bienveillantes */}
        <View style={styles.actions}>
          <View style={styles.leftActions}>
            <TouchableOpacity 
              onPress={() => handleLike(item.id)} 
              style={styles.actionButton}
            >
              <Icon 
                name={item.isLiked ? "heart" : "heart-outline"} 
                size={26} 
                color={item.isLiked ? "#FF6B8B" : "#7E8E9F"} 
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="message-outline" size={26} color="#7E8E9F" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="share-outline" size={26} color="#7E8E9F" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="bookmark-outline" size={26} color="#7E8E9F" />
          </TouchableOpacity>
        </View>

        {/* Métriques */}
        <View style={styles.metrics}>
          <Text style={styles.likes}>{item.likes} soutiens</Text>
          <Text style={styles.comments}>{item.comments} messages d'encouragement</Text>
        </View>

        {/* Texte du statut */}
        <View style={styles.statusTextContainer}>
          <Text style={styles.statusText}>
            <Text style={styles.userNameInline}>{item.user.name} </Text>
            {mainText}
          </Text>
          {hashtags.length > 0 && (
            <View style={styles.hashtagsContainer}>
              {hashtags.map((hashtag, idx) => (
                <Text key={idx} style={styles.hashtag}>
                  {hashtag}
                </Text>
              ))}
            </View>
          )}
        </View>

        {/* Zone de commentaire bienveillante */}
        <View style={styles.addComment}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' }} 
            style={styles.commentAvatar} 
          />
          <TextInput
            placeholder="Partagez un message d'encouragement..."
            style={styles.commentInput}
            placeholderTextColor="#A0AEC0"
          />
          <TouchableOpacity style={styles.postButton}>
            <Icon name="send" size={20} color="#4FD1C5" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header bienveillant */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>💝 Compassion</Text>
          <Text style={styles.headerSubtitle}>Réseau bienveillant</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="plus-circle-outline" size={26} color="#4FD1C5" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="bell-outline" size={26} color="#4FD1C5" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Barre de recherche douce */}
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color="#4FD1C5" style={styles.searchIcon} />
        <TextInput
          placeholder="Rechercher des inspirations..."
          value={searchText}
          onChangeText={setSearchText}
          style={styles.searchInput}
          placeholderTextColor="#A0AEC0"
        />
      </View>

      {/* Stories bienveillantes - Pleine largeur */}
      <View style={styles.storiesSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Inspirations du jour</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>Tout voir</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={users}
          renderItem={renderUserStory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesList}
        />
      </View>

      {/* Séparateur doux */}
      <View style={styles.separatorMain}>
        <Icon name="heart" size={16} color="#FF6B8B" />
        <Text style={styles.separatorText}>Partages bienveillants</Text>
        <Icon name="heart" size={16} color="#FF6B8B" />
      </View>

      {/* Liste des statuts */}
      <FlatList
        data={statuses}
        renderItem={renderStatus}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.statusList}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4FD1C5',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#718096',
    marginTop: 2,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    margin: 16,
    marginTop: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#4FD1C5',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2D3748',
  },
  storiesSection: {
    paddingVertical: 8,
    backgroundColor: '#FFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D3748',
  },
  seeAllText: {
    fontSize: 14,
    color: '#4FD1C5',
    fontWeight: '600',
  },
  storiesList: {
    paddingHorizontal: 16,
  },
  storyContainer: {
    marginRight: 12,
  },
  storyRectangle: {
    width: width * 0.8, // Prend 80% de la largeur de l'écran
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F7FAFC',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  storyImage: {
    width: '100%', // Prend toute la largeur du rectangle
    height: '100%', // Prend toute la hauteur du rectangle
    resizeMode: 'cover',
  },
  storyContent: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  storyUserInfo: {
    padding: 16,
    zIndex: 2,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    borderColor: '#FFF',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  online: {
    borderColor: '#48BB78',
  },
  storyAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 19,
  },
  storyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  storyOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  separatorMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: '#F7FAFC',
  },
  separatorText: {
    fontSize: 14,
    color: '#718096',
    marginHorizontal: 8,
    fontWeight: '500',
  },
  statusList: {
    paddingBottom: 20,
  },
  statusCard: {
    backgroundColor: '#FFF',
    marginBottom: 16,
    borderRadius: 16,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3748',
  },
  timestampContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  timestamp: {
    fontSize: 12,
    color: '#718096',
    marginLeft: 4,
  },
  menuButton: {
    padding: 8,
  },
  statusImageContainer: {
    position: 'relative',
  },
  statusImage: {
    width: '100%',
    height: width - 32,
    resizeMode: 'cover',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    marginRight: 20,
    padding: 4,
  },
  metrics: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  likes: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 2,
  },
  comments: {
    fontSize: 14,
    color: '#718096',
  },
  statusTextContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  statusText: {
    fontSize: 15,
    color: '#4A5568',
    lineHeight: 20,
  },
  userNameInline: {
    fontWeight: '700',
    color: '#2D3748',
  },
  hashtagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  hashtag: {
    fontSize: 14,
    color: '#4FD1C5',
    fontWeight: '600',
    marginRight: 12,
    marginBottom: 4,
  },
  addComment: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    backgroundColor: '#F7FAFC',
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 12,
  },
  commentInput: {
    flex: 1,
    fontSize: 14,
    color: '#2D3748',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#FFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  postButton: {
    marginLeft: 12,
    padding: 8,
  },
});

export default HomeScreen;