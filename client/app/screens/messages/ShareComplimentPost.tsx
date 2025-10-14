import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Share,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

// Types
interface User {
  id: string;
  name: string;
  avatar?: string;
  isVerified?: boolean;
}

interface ComplimentPost {
  id: string;
  message: string;
  sender: User;
  receiver: User;
  timestamp: string;
  category: string;
  likes: number;
  isLiked: boolean;
  shares: number;
  colorTheme: string;
}

interface ShareComplimentPostProps {
  post: ComplimentPost;
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
  onPressSender?: (userId: string) => void;
}

// Données de test
const TEST_POST: ComplimentPost = {
  id: '1',
  message: 'Je voulais te dire à quel point ton soutien m\'a été précieux cette semaine. Ta bienveillance et tes conseils avisés ont fait toute la différence pour moi. Merci d\'être une personne aussi incroyable !',
  sender: {
    id: 'user1',
    name: 'Marie Laurent',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    isVerified: true,
  },
  receiver: {
    id: 'user2', 
    name: 'Thomas Dubois',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    isVerified: false,
  },
  timestamp: 'Il y a 2 heures',
  category: 'support',
  likes: 24,
  isLiked: false,
  shares: 8,
  colorTheme: 'purple',
};

const ShareComplimentPost: React.FC<ShareComplimentPostProps> = ({ 
  post = TEST_POST,
  onLike,
  onComment,
  onShare,
  onPressSender,
}) => {
  const handleLike = () => {
    onLike?.(post.id);
  };

  const handleComment = () => {
    onComment?.(post.id);
  };

  const handleSharePost = async () => {
    try {
      await Share.share({
        message: `🌟 "${post.message}" - Un beau compliment partagé par ${post.sender.name}`,
        title: 'Compliment Partagé',
      });
      onShare?.(post.id);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de partager ce compliment');
    }
  };

  const handlePressSender = () => {
    onPressSender?.(post.sender.id);
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      creativity: 'palette',
      kindness: 'favorite',
      intelligence: 'school',
      energy: 'flash-on',
      humor: 'mood',
      leadership: 'star',
      support: 'group',
    };
    return icons[category] || 'star';
  };

  const getGradientColors = (theme: string) => {
    const gradients: Record<string, string[]> = {
      purple: ['#667eea', '#764ba2'],
      pink: ['#f093fb', '#f5576c'],
      orange: ['#ff9a9e', '#fecfef'],
      blue: ['#4facfe', '#00f2fe'],
      green: ['#43e97b', '#38f9d7'],
      gold: ['#ffd89b', '#19547b'],
      coral: ['#ffafbd', '#ffc3a0'],
    };
    return gradients[theme] || gradients.purple;
  };

  return (
    <View style={styles.container}>
      {/* En-tête avec informations de partage */}
      <View style={styles.header}>
        <View style={styles.shareInfo}>
          <Icon name="share" size={16} color="#666" />
          <Text style={styles.shareText}>Partagé un compliment</Text>
          <Text style={styles.timestamp}>{post.timestamp}</Text>
        </View>
      </View>

      {/* Carte du compliment */}
      <LinearGradient
        colors={getGradientColors(post.colorTheme)}
        style={styles.complimentCard}
      >
        {/* En-tête de la carte */}
        <View style={styles.cardHeader}>
          <TouchableOpacity 
            style={styles.senderInfo}
            onPress={handlePressSender}
          >
            {post.sender.avatar ? (
              <Image 
                source={{ uri: post.sender.avatar }} 
                style={styles.avatar}
              />
            ) : (
              <View style={[styles.avatar, styles.avatarPlaceholder]}>
                <Text style={styles.avatarText}>
                  {post.sender.name.charAt(0)}
                </Text>
              </View>
            )}
            <View style={styles.senderDetails}>
              <View style={styles.nameContainer}>
                <Text style={styles.senderName}>{post.sender.name}</Text>
                {post.sender.isVerified && (
                  <Icon name="verified" size={14} color="#4facfe" />
                )}
              </View>
              <Text style={styles.senderRole}>a envoyé un compliment à</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Récepteur */}
        <View style={styles.receiverContainer}>
          <View style={styles.receiverInfo}>
            {post.receiver.avatar ? (
              <Image 
                source={{ uri: post.receiver.avatar }} 
                style={styles.receiverAvatar}
              />
            ) : (
              <View style={[styles.receiverAvatar, styles.avatarPlaceholder]}>
                <Text style={styles.avatarText}>
                  {post.receiver.name.charAt(0)}
                </Text>
              </View>
            )}
            <View style={styles.receiverDetails}>
              <Text style={styles.receiverName}>{post.receiver.name}</Text>
              {post.receiver.isVerified && (
                <Icon name="verified" size={12} color="#4facfe" />
              )}
            </View>
          </View>
        </View>

        {/* Message du compliment */}
        <View style={styles.messageContainer}>
          <View style={styles.quoteMarkTop}><Text style={{ fontSize: 24, color: 'rgba(255,255,255,0.6)' }}>❝</Text></View>
          <Text style={styles.complimentMessage}>
            {post.message}
          </Text>
          <View style={styles.quoteMarkBottom}><Text style={{ fontSize: 24, color: 'rgba(255,255,255,0.6)' }}>❝</Text></View>
        </View>

        {/* Catégorie */}
        <View style={styles.categoryContainer}>
          <Icon 
            name={getCategoryIcon(post.category)} 
            size={14} 
            color="#fff" 
          />
          <Text style={styles.categoryText}>
            {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
          </Text>
        </View>
      </LinearGradient>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleLike}
        >
          <Icon 
            name={post.isLiked ? "favorite" : "favorite-border"} 
            size={20} 
            color={post.isLiked ? '#ff4757' : '#666'} 
          />
          <Text style={[
            styles.actionText,
            { color: post.isLiked ? '#ff4757' : '#666' }
          ]}>
            {post.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleComment}
        >
          <Icon name="chat-bubble-outline" size={20} color="#666" />
          <Text style={styles.actionText}>Commenter</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={handleSharePost}
        >
          <Icon name="share" size={20} color="#666" />
          <Text style={styles.actionText}>{post.shares}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="bookmark-border" size={20} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Statistiques d'engagement */}
      <View style={styles.engagementStats}>
        <Text style={styles.statsText}>
          {post.likes} mentions j'aime • {post.shares} partages
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#f8f9fa',
  },
  shareInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  shareText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
    marginLeft: 'auto',
  },
  complimentCard: {
    margin: 0,
    padding: 20,
  },
  cardHeader: {
    marginBottom: 12,
  },
  senderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  avatarPlaceholder: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  senderDetails: {
    flex: 1,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  senderName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  senderRole: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  receiverContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  receiverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  receiverAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  receiverDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  receiverName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  quoteMarkTop: {
    fontSize: 24,
    color: 'rgba(255,255,255,0.6)',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  quoteMarkBottom: {
    fontSize: 24,
    color: 'rgba(255,255,255,0.6)',
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  complimentMessage: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: '#fff',
    fontWeight: '500',
    fontStyle: 'italic',
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'center',
    gap: 6,
  },
  categoryText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '500',
  },
  engagementStats: {
    padding: 16,
  },
  statsText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
});

export default ShareComplimentPost;