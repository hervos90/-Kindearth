import React, { useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Header from '../../layout/Header';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import Icon from 'react-native-vector-icons/MaterialIcons';

type DailyMessageScreenProps = StackScreenProps<RootStackParamList, 'DailyMessage'>;

// Types pour les messages
type MessageType = 
  | 'announcement'
  | 'event'
  | 'reminder'
  | 'update'
  | 'warning'
  | 'success'
  | 'info'
  | 'task'
  | 'default';

type ActionType = 'like' | 'comment' | 'share';

interface Message {
  id: string;
  type: MessageType;
  title: string;
  content: string;
  timestamp: string;
  sender?: string;
  isUnread: boolean;
  isPinned: boolean;
  attachments?: number;
  actions?: ActionType[];
}

const projectMessages: Message[] = [
  {
    id: 'p1',
    type: 'task',
    title: 'Review des maquettes UI',
    content: 'Les nouvelles maquettes pour le module utilisateur sont disponibles sur Figma. Deadline pour les retours : vendredi.',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    sender: 'UX Team',
    isUnread: true,
    isPinned: false,
    attachments: 1,
    actions: ['comment']
  },
  {
    id: 'p2',
    type: 'update',
    title: 'Déploiement staging réussi',
    content: 'La version 2.1.0 a été déployée avec succès sur l\'environnement de staging. Tests de régression en cours.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    sender: 'DevOps Team',
    isUnread: true,
    isPinned: false,
    attachments: 0,
    actions: ['like']
  },
  {
    id: 'p3',
    type: 'warning',
    title: 'Vulnérabilité sécurité détectée',
    content: 'Une vulnérabilité critique a été identifiée dans la librairie d\'authentification. Mise à jour urgente requise.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    sender: 'Security Team',
    isUnread: false,
    isPinned: true,
    attachments: 2,
    actions: ['comment']
  }
];

const DailyMessage: React.FC<DailyMessageScreenProps> = ({ route, navigation }) => {
  const { colors } = useTheme();
  const [messages, setMessages] = useState<Message[]>(projectMessages);

  const getMessageIcon = (type: MessageType): string => {
    const icons: Record<MessageType, string> = {
      announcement: 'announcement',
      event: 'event',
      reminder: 'notifications',
      update: 'update',
      warning: 'warning',
      success: 'check-circle',
      info: 'info',
      task: 'assignment',
      default: 'chat'
    };
    return icons[type] || icons.default;
  };

  const getIconColor = (type: MessageType): string => {
    const colors: Record<MessageType, string> = {
      announcement: '#FF6B35',
      event: '#4ECDC4',
      reminder: '#FFD166',
      update: '#118AB2',
      warning: '#FF9E1F',
      success: '#06D6A0',
      info: '#118AB2',
      task: '#7209B7',
      default: '#8E8E93'
    };
    return colors[type] || colors.default;
  };

  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `Il y a ${minutes} min`;
    if (hours < 24) return `Il y a ${hours} h`;
    if (days === 1) return 'Hier';
    if (days < 7) return `Il y a ${days} j`;
    
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'short' 
    });
  };

  const handleMessagePress = (message: Message): void => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === message.id ? { ...msg, isUnread: false } : msg
      )
    );
    console.log('Message pressed:', message.title);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Header
        title="Messages du Jour"
        leftIcon="arrow-left"
        onPressLeft={() => navigation.goBack()}
        rightIcon="more-vert"
      />
      
      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {messages.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Icon name="chat" size={64} color="#E5E5EA" />
            <Text style={styles.emptyText}>Aucun message</Text>
          </View>
        ) : (
          messages.map((message, index) => (
            <TouchableOpacity
              key={message.id}
              style={[
                styles.messageCard,
                message.isUnread && styles.unreadCard
              ]}
              onPress={() => handleMessagePress(message)}
              activeOpacity={0.7}
            >
              {/* Icone et ligne de timeline */}
              <View style={styles.timelineSection}>
                <View 
                  style={[
                    styles.iconContainer,
                    { backgroundColor: getIconColor(message.type) + '20' }
                  ]}
                >
                  <Icon 
                    name={getMessageIcon(message.type)} 
                    size={20} 
                    color={getIconColor(message.type)} 
                  />
                </View>
                {index < messages.length - 1 && <View style={styles.timelineLine} />}
              </View>

              {/* Contenu du message */}
              <View style={styles.messageContent}>
                {/* En-tête */}
                <View style={styles.header}>
                  <View style={styles.titleSection}>
                    <Text style={styles.title} numberOfLines={1}>
                      {message.title}
                    </Text>
                    {message.isPinned && (
                      <Icon name="push-pin" size={14} color="#FF6B35" />
                    )}
                  </View>
                  <View style={styles.metaInfo}>
                    <Text style={styles.time}>
                      {formatTime(message.timestamp)}
                    </Text>
                    {message.isUnread && <View style={styles.unreadDot} />}
                  </View>
                </View>

                {/* Corps du message */}
                <Text style={styles.message} numberOfLines={2}>
                  {message.content}
                </Text>

                {/* Pied de message */}
                <View style={styles.footer}>
                 {message.sender ? (
                    <View style={styles.sender}>
                        <Icon name="person" size={12} color="#8E8E93" />
                        {message.sender ? <Text style={styles.senderText}>{message.sender}</Text> : null}
                    </View>
                    ) : null}
                  
                    {message.attachments && message.attachments > 0 ? (
                    <View style={styles.attachment}>
                        <Icon name="attach-file" size={12} color="#8E8E93" />
                        <Text style={styles.attachmentText}>
                        {message.attachments} pièce{message.attachments > 1 ? 's' : ''}
                        </Text>
                    </View>
                    ) : null}

                  {message.actions && message.actions.length > 0 && (
                    <View style={styles.actions}>
                        {message.actions.includes('like') && (
                            <Icon name="favorite-border" size={16} color="#8E8E93" style={{ marginRight: 12 }} />
                        )}
                        {message.actions.includes('comment') && (
                            <Icon name="comment" size={16} color="#8E8E93" style={{ marginRight: 12 }} />
                        )}
                        {message.actions.includes('share') && (
                            <Icon name="share" size={16} color="#8E8E93" />
                        )}
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  contentContainer: {
    paddingVertical: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 16,
  },
  messageCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    backgroundColor: '#F8F9FF',
  },
  timelineSection: {
    alignItems: 'center',
    marginRight: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E5E5EA',
    marginTop: 8,
    minHeight: 20,
  },
  messageContent: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginRight: 6,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 12,
    color: '#8E8E93',
    marginRight: 6,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  message: {
    fontSize: 14,
    color: '#48484A',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sender: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  senderText: {
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 4,
  },
  attachment: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attachmentText: {
    fontSize: 12,
    color: '#8E8E93',
    marginLeft: 4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    // gap: 12,
  },
});

export default DailyMessage;