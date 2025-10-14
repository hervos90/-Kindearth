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
  Dimensions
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

// Données mockées
const users: User[] = [
  {
    id: '1',
    name: 'Marie',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    storyImage: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400',
    isOnline: true
  },
  {
    id: '2',
    name: 'Thomas',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    storyImage: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=400',
    isOnline: false
  },
  {
    id: '3',
    name: 'Sophie',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    storyImage: 'https://images.unsplash.com/photo-1682687221038-404670f1d135?w=400',
    isOnline: true
  },
  {
    id: '4',
    name: 'Lucas',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    storyImage: 'https://images.unsplash.com/photo-1682695794947-17061dc284dd?w=400',
    isOnline: true
  },
  {
    id: '5',
    name: 'Emma',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    storyImage: 'https://images.unsplash.com/photo-1682687220506-69f5d47da54f?w=400',
    isOnline: false
  }
];

const initialStatuses: Status[] = [
  {
    id: '1',
    userId: '1',
    user: users[0],
    image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400',
    text: 'Une belle journée pour se ressourcer 🌿 #bienveillance',
    likes: 24,
    comments: 5,
    timestamp: '2h',
    isLiked: false
  },
  {
    id: '2',
    userId: '2',
    user: users[1],
    image: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=400',
    text: 'Petite pause méditation du matin 🧘‍♂️ #zen',
    likes: 18,
    comments: 3,
    timestamp: '4h',
    isLiked: true
  },
  {
    id: '3',
    userId: '3',
    user: users[2],
    image: 'https://images.unsplash.com/photo-1682687221038-404670f1d135?w=400',
    text: 'Partageons plus de positivité autour de nous ✨',
    likes: 32,
    comments: 8,
    timestamp: '6h',
    isLiked: false
  },
  {
    id: '4',
    userId: '4',
    user: users[3],
    image: 'https://images.unsplash.com/photo-1682695794947-17061dc284dd?w=400',
    text: 'Un moment de gratitude pour les petites choses de la vie 🙏',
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

  const renderUserStory = ({ item }: { item: User }) => (
    <TouchableOpacity style={styles.storyContainer}>
      <View style={styles.storyRectangle}>
        <Image source={{ uri: item.storyImage }} style={styles.storyImage} />
        <View style={styles.storyOverlay}>
          <View style={[styles.avatarContainer, item.isOnline && styles.online]}>
            <Image source={{ uri: item.avatar }} style={styles.storyAvatar} />
          </View>
          <Text style={styles.storyName} numberOfLines={1}>
            {item.name}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderStatus = ({ item }: { item: Status }) => (
    <View style={styles.statusCard}>
      {/* En-tête du statut */}
      <View style={styles.statusHeader}>
        <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.user.name}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <TouchableOpacity style={styles.menuButton}>
          <Icon name="dots-horizontal" size={20} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Image du statut */}
      <Image source={{ uri: item.image }} style={styles.statusImage} />

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={() => handleLike(item.id)} style={styles.actionButton}>
            <Icon 
              name={item.isLiked ? "heart" : "heart-outline"} 
              size={24} 
              color={item.isLiked ? "#FF3040" : "#333"} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="comment-outline" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="send-outline" size={24} color="#333" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.actionButton}>
          <Icon name="bookmark-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Métriques */}
      <View style={styles.metrics}>
        <Text style={styles.likes}>{item.likes} j'aime</Text>
        <Text style={styles.comments}>{item.comments} commentaires</Text>
      </View>

      {/* Texte du statut */}
      <View style={styles.statusTextContainer}>
        <Text style={styles.statusText}>
          <Text style={styles.userNameInline}>{item.user.name} </Text>
          {item.text}
        </Text>
      </View>

      {/* Ajouter un commentaire */}
      <View style={styles.addComment}>
        <TextInput
          placeholder="Ajouter un commentaire..."
          style={styles.commentInput}
          placeholderTextColor="#999"
        />
        <TouchableOpacity>
          <Text style={styles.postButton}>Publier</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bienveillance</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="plus-box-outline" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="heart-outline" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Icon name="facebook-messenger" size={24} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          placeholder="Rechercher des amis..."
          value={searchText}
          onChangeText={setSearchText}
          style={styles.searchInput}
          placeholderTextColor="#999"
        />
      </View>

      {/* Stories Rectangulaires */}
      <View style={styles.storiesSection}>
        <Text style={styles.sectionTitle}>Stories</Text>
        <FlatList
          data={users}
          renderItem={renderUserStory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesList}
        />
      </View>

      {/* Séparateur */}
      <View style={styles.separator} />

      {/* Statuts */}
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
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: '#333',
  },
  storiesSection: {
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 16,
    marginBottom: 12,
    color: '#333',
  },
  storiesList: {
    paddingHorizontal: 12,
  },
  storyContainer: {
    marginHorizontal: 6,
  },
  storyRectangle: {
    width: 100,
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f8f8f8',
    position: 'relative',
  },
  storyImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  storyOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FFF',
    marginBottom: 4,
  },
  online: {
    borderColor: '#4CAF50',
  },
  storyAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  storyName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFF',
    textAlign: 'center',
  },
  separator: {
    height: 8,
    backgroundColor: '#f8f8f8',
    marginVertical: 8,
  },
  statusList: {
    paddingBottom: 20,
  },
  statusCard: {
    backgroundColor: '#FFF',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  menuButton: {
    padding: 4,
  },
  statusImage: {
    width: width,
    height: width,
    resizeMode: 'cover',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  leftActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginRight: 16,
  },
  metrics: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  likes: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  comments: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  statusTextContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  statusText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 18,
  },
  userNameInline: {
    fontWeight: '600',
  },
  addComment: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  commentInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    paddingVertical: 6,
  },
  postButton: {
    color: '#4A90E2',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default HomeScreen;