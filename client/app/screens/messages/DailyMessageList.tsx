import React, { useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { View, Image, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, ActionSheetIOS, Platform, Alert, Animated } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Header from '../../layout/Header';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { COLORS, FONTS, IMAGES } from '../../constants/theme';
import { useGetDailyMessagesQuery } from "../../../features/daily-message/dailyMessageApi";

type DailyMessageListScreenProps = StackScreenProps<RootStackParamList, 'DailyMessageList'>;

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
  // type: MessageType;
  dateSend: Date;
  content: string;
  createdAt: string;
  sender?: string;
  isUnread: boolean;
  // isPinned: boolean;
  // attachments?: number;
  // actions?: ActionType[];
  // isSelected?: boolean;
}


// const projectMessages: Message[] = [
//   {
//     id: 'p1',
//     type: 'task',
//     title: 'Review des maquettes UI',
//     content: 'Les nouvelles maquettes pour le module utilisateur sont disponibles sur Figma. Deadline pour les retours : vendredi.',
//     timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
//     sender: 'UX Team',
//     isUnread: true,
//     isPinned: false,
//     attachments: 1,
//     actions: ['comment']
//   },
//   {
//     id: 'p2',
//     type: 'update',
//     title: 'Déploiement staging réussi',
//     content: 'La version 2.1.0 a été déployée avec succès sur l\'environnement de staging. Tests de régression en cours.',
//     timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
//     sender: 'DevOps Team',
//     isUnread: true,
//     isPinned: false,
//     attachments: 0,
//     actions: ['like']
//   },
//   {
//     id: 'p3',
//     type: 'warning',
//     title: 'Vulnérabilité sécurité détectée',
//     content: 'Une vulnérabilité critique a été identifiée dans la librairie d\'authentification. Mise à jour urgente requise.',
//     timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
//     sender: 'Security Team',
//     isUnread: false,
//     isPinned: true,
//     attachments: 2,
//     actions: ['comment']
//   }
// ];

const projectMessages: Message[] = [];

const DailyMessageList: React.FC<DailyMessageListScreenProps> = ({ route, navigation }) => {
  const { colors } = useTheme();
      // éléments à envoyer pour la création d'un message
  const { data, isLoading, error } = useGetDailyMessagesQuery();
  
    // helper: normalize API messages -> ensure dateSend is a Date and createdAt exists
    const normalizeApiMessages = (raw: any[]): Message[] => {
      if (!raw || !Array.isArray(raw)) return [];
      return raw.map((m: any) => {
        const id = m.id ? String(m.id) : `msg-${Date.now()}`;
        const dateSend = m.dateSend ? new Date(m.dateSend) : (m.createdAt ? new Date(m.createdAt) : new Date());
        const createdAt = m.createdAt ? String(m.createdAt) : new Date().toISOString();
        const content = m.content ?? (m.body ?? '');
        const sender = m.user?.userName ?? m.sender ?? '';
        const isUnread = new Date(m.dateSend).getTime() > Date.now();
        return { id, dateSend, content, createdAt, sender, isUnread } as Message;
      });
    };

    // initialiser messages soit depuis l'API soit depuis le jeu de données local
    const [messages, setMessages] = useState<Message[]>(() => (data ? normalizeApiMessages(data as any) : projectMessages));
  console.log('Fetched messages:', messages);
  // const [messages, setMessages] = useState<Message[]>(projectMessages);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedMessages, setSelectedMessages] = useState<string[]>([]);

  // Animation pour les nouveaux messages
  const pulseAnimations = React.useRef(new Map()).current;
  
  // Animation pour le bouton flottant
  const floatAnim = React.useRef(new Animated.Value(0)).current;

  // Update local messages when API `data` changes
  React.useEffect(() => {
    if (data) {
      console.log('Fetched messages data:', data);
      const normalized = normalizeApiMessages(data as any);
      setMessages(normalized);
      // start pulse animations for unread
      normalized.forEach(msg => {
        if (msg.isUnread) startPulseAnimation(msg.id);
      });
    }

    return () => {
      // Nettoyer les animations
      pulseAnimations.forEach((anim, messageId) => {
        try { anim.stopAnimation(); } catch (e) {}
      });
      try { floatAnim.stopAnimation(); } catch (e) {}
    };
  }, [data]);


  // Animation de pulsation pour les messages non lus
  const getPulseAnimation = (messageId: string) => {
    if (!pulseAnimations.has(messageId)) {
      pulseAnimations.set(messageId, new Animated.Value(1));
    }
    return pulseAnimations.get(messageId);
  };

  const startPulseAnimation = (messageId: string) => {
    const anim = getPulseAnimation(messageId);
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopPulseAnimation = (messageId: string) => {
    const anim = pulseAnimations.get(messageId);
    if (anim) {
      anim.stopAnimation();
      anim.setValue(1);
    }
  };

  const handleMessagePress = (message: Message): void => {
    if (selectionMode) {
      // En mode sélection, toggle la sélection
      toggleMessageSelection(message.id);
    } else {
      // Mode normal, marquer comme lu et potentiellement ouvrir le détail
      setMessages(prev => 
        prev.map(msg => 
          msg.id === message.id ? { ...msg, isUnread: false } : msg
        )
      );
      stopPulseAnimation(message.id);
      // console.log('Message pressed:', message.title);
    }
  };

  const handleLongPress = (message: Message) => {
    if (!selectionMode) {
      setSelectionMode(true);
      toggleMessageSelection(message.id);
    }
  };

  const toggleMessageSelection = (messageId: string) => {
    setSelectedMessages(prev => {
      if (prev.includes(messageId)) {
        const newSelection = prev.filter(id => id !== messageId);
        if (newSelection.length === 0) {
          setSelectionMode(false);
        }
        return newSelection;
      } else {
        return [...prev, messageId];
      }
    });
  };





  const markAsRead = (messageIds: string[]) => {
    setMessages(prev => 
      prev.map(msg => 
        messageIds.includes(msg.id) ? { ...msg, isUnread: false } : msg
      )
    );
    messageIds.forEach(id => stopPulseAnimation(id));
    if (selectionMode) {
      exitSelectionMode();
    }
  };

  const markAsUnread = (messageIds: string[]) => {
    setMessages(prev => 
      prev.map(msg => 
        messageIds.includes(msg.id) ? { ...msg, isUnread: true } : msg
      )
    );
    messageIds.forEach(id => startPulseAnimation(id));
    if (selectionMode) {
      exitSelectionMode();
    }
  };

  // const togglePin = (messageId: string) => {
  //   setMessages(prev => 
  //     prev.map(msg => 
  //       msg.id === messageId ? { ...msg, isPinned: !msg.isPinned } : msg
  //     )
  //   );
  // };

  const deleteMessage = (messageId: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId));
    stopPulseAnimation(messageId);
    if (selectionMode) {
      exitSelectionMode();
    }
  };

  const exitSelectionMode = () => {
    setSelectionMode(false);
    setSelectedMessages([]);
  };

  const handleSelectAll = () => {
    if (selectedMessages.length === messages.length) {
      setSelectedMessages([]);
    } else {
      setSelectedMessages(messages.map(msg => msg.id));
    }
  };

 
  // Header en mode sélection
  const getSelectionHeaderTitle = () => {
    return `${selectedMessages.length} sélectionné${selectedMessages.length > 1 ? 's' : ''}`;
  };

  // Animation pour le bouton flottant
  const floatButtonScale = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.05],
  });

  const floatButtonShadow = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 8],
  });

  return (
    <SafeAreaView style={{backgroundColor:colors.card,flex:1}}>
      <Header
        title={selectionMode ? getSelectionHeaderTitle() : "Messages du Jour"}
        leftIcon={selectionMode ? "close" : "arrow-left"}
        onPressLeft={() => selectionMode ? exitSelectionMode() : navigation.goBack()}
        rightIcon={selectionMode ? "check" : "more-vert"}
        onPressRight={selectionMode ? handleSelectAll : undefined}
      />

      {/* Barre d'actions en mode sélection */}
      {selectionMode && (
        <View style={styles.selectionToolbar}>
          <TouchableOpacity 
            style={styles.toolbarButton}
            onPress={() => markAsRead(selectedMessages)}
          >
            <Icon name="mark-email-read" size={20} color="#007AFF" />
            <Text style={styles.toolbarButtonText}>Lu</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.toolbarButton}
            onPress={() => markAsUnread(selectedMessages)}
          >
            <Icon name="mark-email-unread" size={20} color="#007AFF" />
            <Text style={styles.toolbarButtonText}>Non lu</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.toolbarButton}
            onPress={() => {
              // selectedMessages.forEach(id => togglePin(id));
              exitSelectionMode();
            }}
          >
            <Icon name="push-pin" size={20} color="#007AFF" />
            <Text style={styles.toolbarButtonText}>Épingler</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.toolbarButton}
            onPress={() => {
              selectedMessages.forEach(id => deleteMessage(id));
            }}
          >
            <Icon name="delete" size={20} color="#FF3B30" />
            <Text style={[styles.toolbarButtonText, { color: '#FF3B30' }]}>Supprimer</Text>
          </TouchableOpacity>
        </View>
      )}
      
      <ScrollView 
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {messages.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Icon name="chat" size={64} color="#E5E5EA" />
            <Text style={styles.emptyText}>Aucun message</Text>
            <Text style={styles.emptySubtext}>Créez votre premier message !</Text>
          </View>
        ) : (
          <View style={styles.timelineContainer}>
            {/* Ligne de timeline verticale principale */}
            <View style={styles.mainTimelineLine} />
            
            {messages.map((message, index) => (
              <View key={message.id} style={styles.timelineItem}>
                {/* Section timeline avec icône */}
                <View style={styles.timelineSection}>
                  <Animated.View 
                    style={[
                      styles.iconContainer,
                      { 
                        backgroundColor: "#7209B7" + '20',
                        transform: [{ scale: getPulseAnimation(message.id) }]
                      }
                    ]}
                  >
                     <Image
                          style={{ width: 40, height: 40, borderRadius: 50 }}
                          source={IMAGES.storypic2}
                      />
                  </Animated.View>
                  
                  {/* Point bleu pour les messages non lus */}
                  {message.isUnread && (
                    <Animated.View 
                      style={[
                        styles.unreadIndicator,
                        {
                          transform: [{ scale: getPulseAnimation(message.id) }]
                        }
                      ]}
                    />
                  )}
                </View>

                {/* Carte de message */}
                <TouchableOpacity
                  style={[
                    styles.messageCard,
                    message.isUnread && styles.unreadCard,
                    selectedMessages.includes(message.id) && styles.selectedCard
                  ]}
                  onPress={() => handleMessagePress(message)}
                  onLongPress={() => handleLongPress(message)}
                  delayLongPress={500}
                  activeOpacity={0.7}
                >
                  {/* Checkbox de sélection */}
                  {selectionMode && (
                    <View style={styles.checkboxContainer}>
                      <View style={[
                        styles.checkbox,
                        selectedMessages.includes(message.id) && styles.checkboxSelected
                      ]}>
                        {selectedMessages.includes(message.id) && (
                          <Icon name="check" size={16} color="#fff" />
                        )}
                      </View>
                    </View>
                  )}

                  {/* Contenu du message */}
                  <View style={styles.messageContent}>
                    {/* En-tête */}
                    <View style={styles.header}>
                      <View style={styles.titleSection}>
                        <Text style={styles.title} numberOfLines={1}>
                          {message.dateSend.toLocaleDateString('fr-FR', { 
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </Text>
                      </View>
                      <View style={styles.metaInfo}>
                       
                        {message.isUnread && (
                          <Animated.View 
                            style={[
                              styles.unreadDot,
                              {
                                transform: [{ scale: getPulseAnimation(message.id) }]
                              }
                            ]} 
                          />
                        )}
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

                       <Text style={styles.time}>
                          {formatDistanceToNow(new Date(message.createdAt), {
                                          addSuffix: true,
                                          locale: fr,
                                        }).replace('environ ', '')}
                        </Text>

                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Bouton flottant pour créer un message */}
      <Animated.View 
        style={[
          styles.floatingButtonContainer,
          {
            transform: [{ scale: floatButtonScale }],
            shadowOpacity: floatButtonShadow.interpolate({
              inputRange: [0, 8],
              outputRange: [0.3, 0.5],
            }),
          }
        ]}
      >
        <TouchableOpacity 
          style={styles.floatingButton}
          // onPress={handleCreateMessage}
           onPress={() => navigation.navigate('DailyMessage')}
          // onPress={navigation.navigate('DailyMessage')} // Navigation vers l'écran de création
          activeOpacity={0.8}
        >
          <Icon name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </Animated.View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F2F2F7',
  },
  contentContainer: {
    paddingVertical: 16,
  },
  timelineContainer: {
    position: 'relative',
    paddingLeft: 40, // Espace pour la timeline
  },
  mainTimelineLine: {
    position: 'absolute',
    left: 27, // Au centre des icônes (40 - 26/2)
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: '#E5E5EA',
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    position: 'relative',
  },
  timelineSection: {
    position: 'absolute',
    left: -40, // Positionné à gauche du conteneur principal
    top: 16, // Aligné avec le haut de la carte
    width: 40,
    alignItems: 'center',
    zIndex: 2,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#F2F2F7', // Même couleur que le fond
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  unreadIndicator: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#007AFF',
    borderWidth: 2,
    borderColor: '#F2F2F7',
  },
  messageCard: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginLeft: 16,
    marginRight: 16,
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
    minHeight: 120, // Hauteur minimale pour mieux aligner avec l'icône
  },
  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    backgroundColor: '#F8F9FF',
  },
  selectedCard: {
    backgroundColor: '#E3F2FD',
    borderLeftColor: '#007AFF',
    borderLeftWidth: 4,
  },
  checkboxContainer: {
    marginRight: 12,
    justifyContent: 'center',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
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
  },
  selectionToolbar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4,
  },
  toolbarButton: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  toolbarButtonText: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4,
    fontWeight: '500',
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
  emptySubtext: {
    fontSize: 14,
    color: '#C7C7CC',
    marginTop: 8,
  },
  // Styles pour le bouton flottant
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowRadius: 8,
    elevation: 8,
  },
  floatingButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
});

export default DailyMessageList;