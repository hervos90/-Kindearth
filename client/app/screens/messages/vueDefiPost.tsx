import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Modal,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

const { width: screenWidth } = Dimensions.get('window');

// Types
type ChallengeCategory = 'personal' | 'professional' | 'health' | 'family' | 'creative' | 'academic' | 'other';
type SupportType = 'encouragement' | 'advice' | 'empathy' | 'celebration';

interface User {
  id: string;
  name: string;
  avatar?: string;
  isVerified?: boolean;
}

interface SupportMessage {
  id: string;
  user: User;
  message: string;
  type: SupportType;
  timestamp: string;
  likes: number;
  isLiked: boolean;
}

interface ChallengePost {
  id: string;
  user: User;
  title: string;
  content: string;
  category: ChallengeCategory;
  images?: string[];
  timestamp: string;
  supportCount: number;
  supportMessages: SupportMessage[];
  isSupported?: boolean;
}

// Données de test
const TEST_USER: User = {
  id: 'user1',
  name: 'Sarah Martin',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
  isVerified: true,
};

const TEST_SUPPORT_MESSAGES: SupportMessage[] = [
  {
    id: '1',
    user: {
      id: 'user2',
      name: 'Thomas Dubois',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    },
    message: 'Courage Sarah ! Tu as déjà surmonté tant d\'obstacles, celui-ci ne fera pas exception. Je crois en toi ! 💪',
    type: 'encouragement',
    timestamp: 'Il y a 2 heures',
    likes: 8,
    isLiked: false,
  },
  {
    id: '2',
    user: {
      id: 'user3',
      name: 'Marie Laurent',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      isVerified: true,
    },
    message: 'Je suis passée par là aussi. Prends le temps qu\'il te faut, chaque petit pas compte. Tu n\'es pas seule ! 🌟',
    type: 'empathy',
    timestamp: 'Il y a 1 heure',
    likes: 12,
    isLiked: true,
  },
  {
    id: '3',
    user: {
      id: 'user4',
      name: 'Alexandre Petit',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    },
    message: 'N\'oublie pas de célébrer chaque petite victoire ! Même les plus petits progrès méritent d\'être reconnus. 🎉',
    type: 'celebration',
    timestamp: 'Il y a 30 minutes',
    likes: 5,
    isLiked: false,
  },
];

const ChallengePostScreen: React.FC = () => {
  const navigation = useNavigation();
  const [post, setPost] = useState<ChallengePost>({
    id: '1',
    user: TEST_USER,
    title: 'Défi professionnel important cette semaine',
    content: 'Cette semaine, je dois présenter un projet crucial devant toute la direction. Les enjeux sont énormes et l\'anxiété commence à monter. J\'ai travaillé dur pendant des mois, mais la peur de l\'échec est bien présente. J\'aurais vraiment besoin de vos mots d\'encouragement et de vos conseils pour garder confiance en moi !',
    category: 'professional',
    images: [
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400',
      'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    ],
    timestamp: 'Il y a 3 heures',
    supportCount: 24,
    supportMessages: TEST_SUPPORT_MESSAGES,
    isSupported: false,
  });

  const [newMessage, setNewMessage] = useState('');
  const [selectedSupportType, setSelectedSupportType] = useState<SupportType>('encouragement');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [isLiked, setIsLiked] = useState(false);

  const handleSendSupport = () => {
    if (!newMessage.trim()) {
      Alert.alert('Message vide', 'Veuillez écrire un message d\'encouragement.');
      return;
    }

    const newSupportMessage: SupportMessage = {
      id: Date.now().toString(),
      user: TEST_USER,
      message: newMessage.trim(),
      type: selectedSupportType,
      timestamp: 'À l\'instant',
      likes: 0,
      isLiked: false,
    };

    setPost(prev => ({
      ...prev,
      supportMessages: [newSupportMessage, ...prev.supportMessages],
      supportCount: prev.supportCount + 1,
      isSupported: true,
    }));

    setNewMessage('');
    Alert.alert('Merci !', 'Votre message d\'encouragement a été envoyé. ❤️');
  };

  const handleLikePost = () => {
    setIsLiked(!isLiked);
  };

  const handleLikeMessage = (messageId: string) => {
    setPost(prev => ({
      ...prev,
      supportMessages: prev.supportMessages.map(msg =>
        msg.id === messageId
          ? {
              ...msg,
              likes: msg.isLiked ? msg.likes - 1 : msg.likes + 1,
              isLiked: !msg.isLiked,
            }
          : msg
      ),
    }));
  };

  const getCategoryIcon = (category: ChallengeCategory) => {
    const icons: Record<ChallengeCategory, string> = {
      personal: 'person',
      professional: 'work',
      health: 'favorite',
      family: 'family-restroom',
      creative: 'palette',
      academic: 'school',
      other: 'help',
    };
    return icons[category];
  };

  const getCategoryColor = (category: ChallengeCategory) => {
    const colors: Record<ChallengeCategory, string> = {
      personal: '#FF6B6B',
      professional: '#4ECDC4',
      health: '#45B7D1',
      family: '#FFA07A',
      creative: '#DA70D6',
      academic: '#98D8C8',
      other: '#A0A0A0',
    };
    return colors[category];
  };

  const getCategoryLabel = (category: ChallengeCategory) => {
    const labels: Record<ChallengeCategory, string> = {
      personal: 'Personnel',
      professional: 'Professionnel',
      health: 'Santé',
      family: 'Famille',
      creative: 'Créatif',
      academic: 'Académique',
      other: 'Autre',
    };
    return labels[category];
  };

  const getSupportTypeIcon = (type: SupportType) => {
    const icons: Record<SupportType, string> = {
      encouragement: 'favorite',
      advice: 'lightbulb',
      empathy: 'psychology',
      celebration: 'celebration',
    };
    return icons[type];
  };

  const getSupportTypeColor = (type: SupportType) => {
    const colors: Record<SupportType, string> = {
      encouragement: '#FF6B6B',
      advice: '#4ECDC4',
      empathy: '#45B7D1',
      celebration: '#FFD166',
    };
    return colors[type];
  };

  const getSupportTypeLabel = (type: SupportType) => {
    const labels: Record<SupportType, string> = {
      encouragement: 'Encouragement',
      advice: 'Conseil',
      empathy: 'Soutien',
      celebration: 'Félicitations',
    };
    return labels[type];
  };

  const renderImageGrid = () => {
    if (!post.images || post.images.length === 0) return null;

    return (
      <View style={styles.imagesContainer}>
        {post.images.map((image, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.imageWrapper,
              post.images!.length === 1 && styles.singleImage,
              post.images!.length === 2 && styles.doubleImage,
              post.images!.length >= 3 && styles.multipleImage,
            ]}
            onPress={() => setSelectedImageIndex(index)}
          >
            <Image source={{ uri: image }} style={styles.image} />
            {post.images!.length > 3 && index === 2 && (
              <View style={styles.moreImagesOverlay}>
                <Text style={styles.moreImagesText}>+{post.images!.length - 3}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderSupportMessage = ({ item }: { item: SupportMessage }) => (
    <View style={styles.supportMessageCard}>
      <View style={styles.supportHeader}>
        <View style={styles.userInfo}>
          {item.user.avatar ? (
            <Image source={{ uri: item.user.avatar }} style={styles.userAvatar} />
          ) : (
            <View style={[styles.userAvatar, styles.avatarPlaceholder]}>
              <Text style={styles.avatarText}>{item.user.name.charAt(0)}</Text>
            </View>
          )}
          <View style={styles.userDetails}>
            <View style={styles.userNameContainer}>
              <Text style={styles.userName}>{item.user.name}</Text>
              {item.user.isVerified && (
                <Icon name="verified" size={14} color="#4ECDC4" />
              )}
            </View>
            <View style={styles.supportTypeBadge}>
              <Icon 
                name={getSupportTypeIcon(item.type)} 
                size={12} 
                color={getSupportTypeColor(item.type)} 
              />
              <Text style={[styles.supportTypeText, { color: getSupportTypeColor(item.type) }]}>
                {getSupportTypeLabel(item.type)}
              </Text>
            </View>
          </View>
        </View>
        <Text style={styles.supportTime}>{item.timestamp}</Text>
      </View>

      <Text style={styles.supportMessage}>{item.message}</Text>

      <View style={styles.supportActions}>
        <TouchableOpacity 
          style={styles.likeButton}
          onPress={() => handleLikeMessage(item.id)}
        >
          <Icon 
            name={item.isLiked ? "favorite" : "favorite-border"} 
            size={16} 
            color={item.isLiked ? '#FF6B6B' : '#666'} 
          />
          <Text style={[styles.likeCount, { color: item.isLiked ? '#FF6B6B' : '#666' }]}>
            {item.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.replyButton}>
          <Icon name="reply" size={16} color="#666" />
          <Text style={styles.replyText}>Répondre</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Icon name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            
            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>Soutien et Encouragements</Text>
              <Text style={styles.headerSubtitle}>Partagez votre solidarité</Text>
            </View>
            
            <TouchableOpacity style={styles.shareButton}>
              <Icon name="share" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <ScrollView 
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Carte du défi */}
          <View style={styles.challengeCard}>
            {/* En-tête utilisateur */}
            <View style={styles.userHeader}>
              <View style={styles.userInfo}>
                {post.user.avatar ? (
                  <Image source={{ uri: post.user.avatar }} style={styles.postUserAvatar} />
                ) : (
                  <View style={[styles.postUserAvatar, styles.avatarPlaceholder]}>
                    <Text style={styles.avatarText}>{post.user.name.charAt(0)}</Text>
                  </View>
                )}
                <View style={styles.userDetails}>
                  <View style={styles.userNameContainer}>
                    <Text style={styles.postUserName}>{post.user.name}</Text>
                    {post.user.isVerified && (
                      <Icon name="verified" size={16} color="#4ECDC4" />
                    )}
                  </View>
                  <Text style={styles.postTime}>{post.timestamp}</Text>
                </View>
              </View>

              <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(post.category) }]}>
                <Icon 
                  name={getCategoryIcon(post.category)} 
                  size={14} 
                  color="#fff" 
                />
                <Text style={styles.categoryText}>
                  {getCategoryLabel(post.category)}
                </Text>
              </View>
            </View>

            {/* Contenu du défi */}
            <Text style={styles.challengeTitle}>{post.title}</Text>
            <Text style={styles.challengeContent}>{post.content}</Text>

            {/* Images */}
            {renderImageGrid()}

            {/* Statistiques */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Icon name="favorite" size={16} color="#FF6B6B" />
                <Text style={styles.statText}>{post.supportCount} soutiens</Text>
              </View>
              <View style={styles.statItem}>
                <Icon name="chat" size={16} color="#4ECDC4" />
                <Text style={styles.statText}>{post.supportMessages.length} messages</Text>
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actionsContainer}>
              <TouchableOpacity 
                style={[styles.actionButton, isLiked && styles.actionButtonActive]}
                onPress={handleLikePost}
              >
                <Icon 
                  name={isLiked ? "favorite" : "favorite-border"} 
                  size={20} 
                  color={isLiked ? '#FF6B6B' : '#666'} 
                />
                <Text style={[styles.actionText, isLiked && styles.actionTextActive]}>
                  Soutenir
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Icon name="chat" size={20} color="#666" />
                <Text style={styles.actionText}>Encourager</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <Icon name="share" size={20} color="#666" />
                <Text style={styles.actionText}>Partager</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Section des encouragements */}
          <View style={styles.supportSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>💝 Messages de Soutien</Text>
              <Text style={styles.sectionSubtitle}>
                {post.supportMessages.length} message{post.supportMessages.length > 1 ? 's' : ''} d'encouragement
              </Text>
            </View>

            {/* Éditeur de message de soutien */}
            <View style={styles.supportComposer}>
              <Text style={styles.composerTitle}>Votre message d'encouragement</Text>
              
              {/* Types de soutien */}
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.supportTypesContainer}
              >
                {(['encouragement', 'advice', 'empathy', 'celebration'] as SupportType[]).map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.supportTypeButton,
                      selectedSupportType === type && [
                        styles.supportTypeButtonSelected,
                        { backgroundColor: getSupportTypeColor(type) }
                      ]
                    ]}
                    onPress={() => setSelectedSupportType(type)}
                  >
                    <Icon 
                      name={getSupportTypeIcon(type)} 
                      size={16} 
                      color={selectedSupportType === type ? '#fff' : getSupportTypeColor(type)} 
                    />
                    <Text style={[
                      styles.supportTypeButtonText,
                      selectedSupportType === type && styles.supportTypeButtonTextSelected
                    ]}>
                      {getSupportTypeLabel(type)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <TextInput
                style={styles.supportInput}
                value={newMessage}
                onChangeText={setNewMessage}
                placeholder={`Écrivez votre message d'${getSupportTypeLabel(selectedSupportType).toLowerCase()}...`}
                placeholderTextColor="#999"
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />

              <TouchableOpacity 
                style={[styles.sendButton, !newMessage.trim() && styles.sendButtonDisabled]}
                onPress={handleSendSupport}
                disabled={!newMessage.trim()}
              >
                <LinearGradient
                  colors={!newMessage.trim() ? ['#ccc', '#999'] : ['#FF6B6B', '#FF8E53']}
                  style={styles.sendGradient}
                >
                  <Icon name="send" size={18} color="#fff" />
                  <Text style={styles.sendButtonText}>
                    Envoyer {getSupportTypeLabel(selectedSupportType)}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Liste des messages de soutien */}
            <FlatList
              data={post.supportMessages}
              renderItem={renderSupportMessage}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.supportList}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Modal pour voir l'image en grand */}
      <Modal
        visible={selectedImageIndex !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setSelectedImageIndex(null)}
      >
        <View style={styles.imageModal}>
          <TouchableOpacity 
            style={styles.modalCloseButton}
            onPress={() => setSelectedImageIndex(null)}
          >
            <Icon name="close" size={28} color="#fff" />
          </TouchableOpacity>
          
          {selectedImageIndex !== null && post.images && (
            <Image 
              source={{ uri: post.images[selectedImageIndex] }} 
              style={styles.fullSizeImage}
              resizeMode="contain"
            />
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardAvoid: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 0 : 20,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  headerText: {
    alignItems: 'center',
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  shareButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  content: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  challengeCard: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  postUserAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  avatarPlaceholder: {
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 18,
  },
  userDetails: {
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
  postTime: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  categoryText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  challengeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 12,
    lineHeight: 28,
  },
  challengeContent: {
    fontSize: 16,
    lineHeight: 24,
    color: '#5d6d7e',
    marginBottom: 16,
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
    marginBottom: 16,
  },
  imageWrapper: {
    margin: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  singleImage: {
    width: screenWidth - 72,
    height: 200,
  },
  doubleImage: {
    width: (screenWidth - 88) / 2,
    height: 120,
  },
  multipleImage: {
    width: (screenWidth - 96) / 3,
    height: 100,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  moreImagesOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreImagesText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    gap: 6,
  },
  actionButtonActive: {
    backgroundColor: '#FFE5E5',
  },
  actionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  actionTextActive: {
    color: '#FF6B6B',
  },
  supportSection: {
    backgroundColor: '#fff',
    marginTop: 8,
  },
  sectionHeader: {
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  supportComposer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  composerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
  },
  supportTypesContainer: {
    paddingBottom: 12,
  },
  supportTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    gap: 6,
  },
  supportTypeButtonSelected: {
    borderColor: 'transparent',
  },
  supportTypeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#7f8c8d',
  },
  supportTypeButtonTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  supportInput: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    lineHeight: 20,
    color: '#2c3e50',
    minHeight: 100,
    marginBottom: 16,
    textAlignVertical: 'top',
  },
  sendButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  sendButtonDisabled: {
    opacity: 0.6,
  },
  sendGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 8,
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  supportList: {
    padding: 20,
  },
  supportMessageCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  supportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  // userInfo: {
  //   flexDirection: 'row',
  //   alignItems: 'flex-start',
  //   flex: 1,
  // },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  // userDetails: {
  //   flex: 1,
  // },
  // userNameContainer: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   marginBottom: 4,
  // },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginRight: 6,
  },
  supportTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.8)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'flex-start',
    gap: 4,
  },
  supportTypeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  supportTime: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  supportMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5d6d7e',
    marginBottom: 12,
  },
  supportActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  likeCount: {
    fontSize: 12,
    fontWeight: '500',
  },
  replyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  replyText: {
    fontSize: 12,
    color: '#666',
  },
  imageModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 40,
    right: 20,
    zIndex: 1,
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
  },
  fullSizeImage: {
    width: screenWidth - 40,
    height: screenWidth - 40,
  },
});

export default ChallengePostScreen;