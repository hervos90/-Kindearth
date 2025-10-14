import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

const { width: screenWidth } = Dimensions.get('window');

// Types
type PostType = 'compliment' | 'challenge' | 'achievement' | 'inspiration';
type UserStatus = 'active' | 'grateful' | 'inspired' | 'supportive' | 'celebrating';

interface User {
  id: string;
  name: string;
  avatar: string;
  isVerified?: boolean;
  status?: UserStatus;
  statusEmoji?: string;
}

interface Post {
  id: string;
  type: PostType;
  user: User;
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  colorTheme: string;
}

// Données de test
const CURRENT_USER: User = {
  id: 'me',
  name: 'Vous',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
  status: 'active',
  statusEmoji: '💫'
};

const SAMPLE_USERS: User[] = [
  {
    id: '1',
    name: 'Marie',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    status: 'grateful',
    statusEmoji: '🙏',
    isVerified: true,
  },
  {
    id: '2',
    name: 'Thomas',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    status: 'inspired',
    statusEmoji: '🌟',
  },
  {
    id: '3',
    name: 'Sophie',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    status: 'supportive',
    statusEmoji: '🤗',
    isVerified: true,
  },
  {
    id: '4',
    name: 'Alex',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    status: 'celebrating',
    statusEmoji: '🎉',
  },
  {
    id: '5',
    name: 'Léa',
    avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150',
    status: 'grateful',
    statusEmoji: '🌺',
  },
];

const SAMPLE_POSTS: Post[] = [
  {
    id: '1',
    type: 'compliment',
    user: SAMPLE_USERS[0],
    content: 'Je voulais remercier Thomas pour son soutien incroyable cette semaine. Sa bienveillance a fait toute la différence ! 💝',
    timestamp: 'Il y a 2 min',
    likes: 24,
    comments: 8,
    shares: 3,
    isLiked: true,
    colorTheme: 'pink',
  },
  {
    id: '2',
    type: 'challenge',
    user: SAMPLE_USERS[1],
    content: 'Je me lance un défi : méditer 10 minutes chaque matin pendant 30 jours. Des conseils pour bien commencer ? 🧘‍♂️',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
    timestamp: 'Il y a 1h',
    likes: 42,
    comments: 15,
    shares: 7,
    isLiked: false,
    colorTheme: 'blue',
  },
  {
    id: '3',
    type: 'achievement',
    user: SAMPLE_USERS[2],
    content: 'Petite victoire du jour : j\'ai enfin réussi à présenter mon projet sans stress ! Merci pour tous vos conseils. 🎯',
    timestamp: 'Il y a 3h',
    likes: 56,
    comments: 12,
    shares: 4,
    isLiked: true,
    colorTheme: 'green',
  },
  {
    id: '4',
    type: 'inspiration',
    user: SAMPLE_USERS[3],
    content: '« La plus grande gloire n\'est pas de ne jamais tomber, mais de se relever à chaque chute. » - Nelson Mandela ✨',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
    timestamp: 'Il y a 5h',
    likes: 89,
    comments: 6,
    shares: 22,
    isLiked: false,
    colorTheme: 'purple',
  },
];

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const [posts, setPosts] = useState<Post[]>(SAMPLE_POSTS);
  const [activeTab, setActiveTab] = useState<'for-you' | 'following'>('for-you');
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const handleLikePost = (postId: string) => {
    setPosts(prev => 
      prev.map(post => 
        post.id === postId 
          ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
          : post
      )
    );
  };

  const getStatusColor = (status: UserStatus) => {
    const colors: Record<UserStatus, string> = {
      active: '#667eea',
      grateful: '#4ECDC4',
      inspired: '#FFD166',
      supportive: '#FF6B6B',
      celebrating: '#DA70D6',
    };
    return colors[status] || '#667eea';
  };

  const getStatusLabel = (status: UserStatus) => {
    const labels: Record<UserStatus, string> = {
      active: 'Actif',
      grateful: 'Reconnaissant',
      inspired: 'Inspiré',
      supportive: 'Bienveillant',
      celebrating: 'Célèbre',
    };
    return labels[status];
  };

  const getPostTypeIcon = (type: PostType) => {
    const icons: Record<PostType, string> = {
      compliment: 'favorite',
      challenge: 'flag',
      achievement: 'emoji-events',
      inspiration: 'auto-awesome',
    };
    return icons[type];
  };

  const getPostTypeColor = (type: PostType) => {
    const colors: Record<PostType, string> = {
      compliment: '#FF6B6B',
      challenge: '#4ECDC4',
      achievement: '#FFD166',
      inspiration: '#DA70D6',
    };
    return colors[type];
  };

  const getPostTypeLabel = (type: PostType) => {
    const labels: Record<PostType, string> = {
      compliment: 'Compliment',
      challenge: 'Défi',
      achievement: 'Réussite',
      inspiration: 'Inspiration',
    };
    return labels[type];
  };

  const renderStatusItem = (user: User, isCurrentUser: boolean = false) => (
    <TouchableOpacity 
      style={styles.statusItem}
      onPress={() => isCurrentUser && navigation.navigate('StatusCreator' as never)}
    >
      <View style={styles.statusAvatarContainer}>
        <Image source={{ uri: user.avatar }} style={styles.statusAvatar} />
        {user.status && (
          <View 
            style={[
              styles.statusIndicator,
              { backgroundColor: getStatusColor(user.status) }
            ]}
          />
        )}
        {isCurrentUser && (
          <View style={styles.addStatusButton}>
            <Icon name="add" size={16} color="#fff" />
          </View>
        )}
      </View>
      <Text style={styles.statusName} numberOfLines={1}>
        {isCurrentUser ? 'Votre statut' : user.name}
      </Text>
      {user.status && !isCurrentUser && (
        <Text style={styles.statusEmoji}>{user.statusEmoji}</Text>
      )}
    </TouchableOpacity>
  );

  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.postCard}>
      {/* En-tête du post */}
      <View style={styles.postHeader}>
        <View style={styles.postUserInfo}>
          <Image source={{ uri: item.user.avatar }} style={styles.postAvatar} />
          <View style={styles.postUserDetails}>
            <View style={styles.userNameContainer}>
              <Text style={styles.postUserName}>{item.user.name}</Text>
              {item.user.isVerified && (
                <Icon name="verified" size={14} color="#4ECDC4" />
              )}
            </View>
            <View style={styles.postMeta}>
              <Text style={styles.postTime}>{item.timestamp}</Text>
              <View style={styles.postTypeBadge}>
                <Icon 
                  name={getPostTypeIcon(item.type)} 
                  size={12} 
                  color={getPostTypeColor(item.type)} 
                />
                <Text style={[styles.postTypeText, { color: getPostTypeColor(item.type) }]}>
                  {getPostTypeLabel(item.type)}
                </Text>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Icon name="more-horiz" size={20} color="#8E8E93" />
        </TouchableOpacity>
      </View>

      {/* Contenu du post */}
      <Text style={styles.postContent}>{item.content}</Text>

      {/* Image du post */}
      {item.image && (
        <Image source={{ uri: item.image }} style={styles.postImage} />
      )}

      {/* Actions du post */}
      <View style={styles.postActions}>
        <TouchableOpacity 
          style={styles.postAction}
          onPress={() => handleLikePost(item.id)}
        >
          <Icon 
            name={item.isLiked ? "favorite" : "favorite-border"} 
            size={20} 
            color={item.isLiked ? '#FF6B6B' : '#8E8E93'} 
          />
          <Text style={[styles.actionText, item.isLiked && styles.actionTextActive]}>
            {item.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.postAction}>
          <Icon name="chat-bubble-outline" size={20} color="#8E8E93" />
          <Text style={styles.actionText}>{item.comments}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.postAction}>
          <Icon name="share" size={20} color="#8E8E93" />
          <Text style={styles.actionText}>{item.shares}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.postAction}>
          <Icon name="bookmark-border" size={20} color="#8E8E93" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const QuickActionButton = ({ icon, label, color, onPress }: { icon: string; label: string; color: string; onPress: () => void }) => (
    <TouchableOpacity style={styles.quickAction} onPress={onPress}>
      <LinearGradient
        colors={[color, `${color}DD`]}
        style={styles.quickActionGradient}
      >
        <Icon name={icon} size={24} color="#fff" />
      </LinearGradient>
      <Text style={styles.quickActionLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header animé */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.headerGradient}
        >
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
              <Text style={styles.headerTitle}>Bienveillance</Text>
              <Text style={styles.headerSubtitle}>Réseau Positif</Text>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.headerButton}>
                <Icon name="notifications-none" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerButton}>
                <Icon name="search" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      <Animated.ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* Section des actions rapides */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Actions Rapides</Text>
          <View style={styles.quickActionsGrid}>
            <QuickActionButton
              icon="favorite"
              label="Compliment"
              color="#FF6B6B"
              onPress={() => navigation.navigate('ComplimentComposer' as never)}
            />
            <QuickActionButton
              icon="flag"
              label="Défi"
              color="#4ECDC4"
              onPress={() => navigation.navigate('ChallengeCreator' as never)}
            />
            <QuickActionButton
              icon="celebration"
              label="Célébrer"
              color="#FFD166"
              onPress={() => navigation.navigate('Celebration' as never)}
            />
            <QuickActionButton
              icon="groups"
              label="Communauté"
              color="#DA70D6"
              onPress={() => navigation.navigate('Community' as never)}
            />
          </View>
        </View>

        {/* Section des statuts */}
        <View style={styles.statusSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>États d'Esprit</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.statusList}
          >
            {renderStatusItem(CURRENT_USER, true)}
            {SAMPLE_USERS.map(user => renderStatusItem(user))}
          </ScrollView>
        </View>

        {/* Tabs de navigation */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'for-you' && styles.activeTab]}
            onPress={() => setActiveTab('for-you')}
          >
            <Text style={[styles.tabText, activeTab === 'for-you' && styles.activeTabText]}>
              Pour vous
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'following' && styles.activeTab]}
            onPress={() => setActiveTab('following')}
          >
            <Text style={[styles.tabText, activeTab === 'following' && styles.activeTabText]}>
              Abonnements
            </Text>
          </TouchableOpacity>
        </View>

        {/* Liste des posts */}
        <FlatList
          data={posts}
          renderItem={renderPost}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.postsList}
        />
      </Animated.ScrollView>

      {/* Menu de navigation fixe */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={24} color="#667eea" />
          <Text style={styles.navTextActive}>Accueil</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Icon name="explore" size={24} color="#8E8E93" />
          <Text style={styles.navText}>Découvrir</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Icon name="chat" size={24} color="#8E8E93" />
          <Text style={styles.navText}>Messages</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Icon name="person" size={24} color="#8E8E93" />
          <Text style={styles.navText}>Profil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  headerGradient: {
    // paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {},
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  headerButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    // marginTop: Platform.OS === 'ios' ? 100 : 80,
  },
  quickActionsSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    alignItems: 'center',
    flex: 1,
  },
  quickActionGradient: {
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#7f8c8d',
    textAlign: 'center',
  },
  statusSection: {
    backgroundColor: '#fff',
    paddingVertical: 20,
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#667eea',
    fontWeight: '500',
  },
  statusList: {
    paddingHorizontal: 12,
  },
  statusItem: {
    alignItems: 'center',
    marginHorizontal: 8,
    width: 70,
  },
  statusAvatarContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  statusAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: '#fff',
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#fff',
  },
  addStatusButton: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  statusName: {
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: '500',
    textAlign: 'center',
  },
  statusEmoji: {
    fontSize: 16,
    marginTop: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#667eea',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#7f8c8d',
  },
  activeTabText: {
    color: '#667eea',
    fontWeight: '600',
  },
  postsList: {
    paddingBottom: 100,
  },
  postCard: {
    backgroundColor: '#fff',
    marginBottom: 8,
    padding: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  postUserInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  postUserDetails: {
    flex: 1,
  },
  userNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  postUserName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginRight: 6,
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  postTime: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  postTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 4,
  },
  postTypeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  moreButton: {
    padding: 4,
  },
  postContent: {
    fontSize: 16,
    lineHeight: 22,
    color: '#5d6d7e',
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
  },
  postAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
  actionTextActive: {
    color: '#FF6B6B',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  navText: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  navTextActive: {
    color: '#667eea',
    fontWeight: '600',
  },
});

export default HomeScreen;