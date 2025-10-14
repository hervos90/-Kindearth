import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import ShareComplimentPost from './ShareComplimentPost';

const FeedScreen: React.FC = () => {
  const [posts, setPosts] = useState([
    {
      id: '1',
      message: 'Je voulais te dire à quel point ton soutien m\'a été précieux cette semaine. Ta bienveillance et tes conseils avisés ont fait toute la différence pour moi.',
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
    },
    {
      id: '2',
      message: 'Ton énergie positive est tout simplement contagieuse ! Chaque interaction avec toi est un rayon de soleil dans ma journée.',
      sender: {
        id: 'user3',
        name: 'Sophie Martin',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        isVerified: false,
      },
      receiver: {
        id: 'user4',
        name: 'Alexandre Petit',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        isVerified: true,
      },
      timestamp: 'Il y a 5 heures',
      category: 'energy',
      likes: 42,
      isLiked: true,
      shares: 15,
      colorTheme: 'orange',
    }
  ]);

  const handleLike = (postId: string) => {
    setPosts(currentPosts =>
      currentPosts.map(post =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleComment = (postId: string) => {
    console.log('Ouvrir les commentaires pour:', postId);
  };

  const handleShare = (postId: string) => {
    setPosts(currentPosts =>
      currentPosts.map(post =>
        post.id === postId
          ? { ...post, shares: post.shares + 1 }
          : post
      )
    );
  };

  const handlePressSender = (userId: string) => {
    console.log('Voir le profil de:', userId);
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Compliments Partagés</Text>
          <Text style={styles.subtitle}>
            Découvrez les beaux messages échangés dans la communauté
          </Text>
        </View>

        {posts.map(post => (
          <ShareComplimentPost
            key={post.id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
            onShare={handleShare}
            onPressSender={handlePressSender}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
});

export default FeedScreen;