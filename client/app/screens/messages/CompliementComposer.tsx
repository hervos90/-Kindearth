import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

type ComplimentCategory = 
  | 'creativity' 
  | 'kindness' 
  | 'intelligence' 
  | 'energy' 
  | 'humor' 
  | 'leadership' 
  | 'support';

interface ComplimentTemplate {
  id: string;
  title: string;
  message: string;
  category: ComplimentCategory;
  emoji: string;
}

const COMPLIMENT_TEMPLATES: ComplimentTemplate[] = [
  {
    id: '1',
    title: 'Créativité',
    message: 'Ta créativité est tout simplement inspirante ! La façon dont tu abordes les problèmes avec des solutions innovantes est remarquable.',
    category: 'creativity',
    emoji: '🎨'
  },
  {
    id: '2',
    title: 'Bienveillance',
    message: 'Ta bienveillance naturelle rend chaque interaction plus agréable. Merci de répandre autant de positivité autour de toi.',
    category: 'kindness',
    emoji: '💝'
  },
  {
    id: '3',
    title: 'Intelligence',
    message: 'Ton intelligence et ta perspicacité impressionnent tout le monde. Tes idées brillantes éclairent nos discussions.',
    category: 'intelligence',
    emoji: '🌟'
  },
  {
    id: '4',
    title: 'Énergie',
    message: 'Ton énergie positive est contagieuse ! Tu arrives à motiver toute l\'équipe rien qu\'avec ta présence.',
    category: 'energy',
    emoji: '⚡'
  },
  {
    id: '5',
    title: 'Humor',
    message: 'Ton sens de l\'humour apporte tellement de légèreté dans nos journées. Merci pour tous ces moments de bonne humeur !',
    category: 'humor',
    emoji: '😄'
  }
];

const ComplimentComposer: React.FC = () => {
  const navigation = useNavigation();
  const [message, setMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ComplimentCategory>('kindness');
  const [characterCount, setCharacterCount] = useState(0);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleTemplateSelect = (template: ComplimentTemplate) => {
    setMessage(template.message);
    setSelectedCategory(template.category);
    setSelectedTemplate(template.id);
    setCharacterCount(template.message.length);
  };

  const handleMessageChange = (text: string) => {
    setMessage(text);
    setCharacterCount(text.length);
    setSelectedTemplate(null);
  };

  const handleSend = () => {
    if (!message.trim()) {
      Alert.alert('Message vide', 'Veuillez écrire un compliment avant d\'envoyer.');
      return;
    }

    if (message.length < 10) {
      Alert.alert('Message trop court', 'Votre compliment semble un peu court. Pensez à le développer !');
      return;
    }

    // Simulation d'envoi
    const complimentData = {
      id: Date.now().toString(),
      message: message.trim(),
      category: selectedCategory,
      isAnonymous,
      timestamp: new Date().toISOString(),
    };

    console.log('Compliment envoyé:', complimentData);
    
    Alert.alert(
      'Compliment envoyé !',
      'Votre message positif a été partagé avec succès. 🌟',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        }
      ]
    );
  };

  const getCategoryColor = (category: ComplimentCategory) => {
    const colors: Record<ComplimentCategory, string> = {
      creativity: '#667eea',
      kindness: '#f093fb',
      intelligence: '#4facfe',
      energy: '#ff9a9e',
      humor: '#ffd89b',
      leadership: '#43e97b',
      support: '#ffafbd',
    };
    return colors[category] || '#667eea';
  };

  const getCategoryIcon = (category: ComplimentCategory) => {
    const icons: Record<ComplimentCategory, string> = {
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

  const isSendDisabled = !message.trim() || message.length < 10;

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
              <Text style={styles.headerTitle}>Envoyer un Compliment</Text>
              <Text style={styles.headerSubtitle}>Partagez de la positivité</Text>
            </View>
            
            <TouchableOpacity 
              style={[styles.sendButton, isSendDisabled && styles.sendButtonDisabled]}
              onPress={handleSend}
              disabled={isSendDisabled}
            >
              <Icon name="send" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <ScrollView 
          style={styles.content}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Animated.View style={{ opacity: fadeAnim }}>
            
            {/* Section Inspiration */}
            <View style={styles.inspirationSection}>
              <Text style={styles.sectionTitle}>💡 Besoin d'inspiration ?</Text>
              <Text style={styles.sectionSubtitle}>
                Choisissez un modèle ou écrivez votre propre message
              </Text>
              
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.templatesContainer}
              >
                {COMPLIMENT_TEMPLATES.map((template) => (
                  <TouchableOpacity
                    key={template.id}
                    style={[
                      styles.templateCard,
                      selectedTemplate === template.id && styles.templateCardSelected,
                      { borderLeftColor: getCategoryColor(template.category) }
                    ]}
                    onPress={() => handleTemplateSelect(template)}
                  >
                    <Text style={styles.templateEmoji}>{template.emoji}</Text>
                    <Text style={styles.templateTitle}>{template.title}</Text>
                    <Text style={styles.templatePreview} numberOfLines={2}>
                      {template.message}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Éditeur de Message */}
            <View style={styles.editorSection}>
              <View style={styles.editorHeader}>
                <Text style={styles.sectionTitle}>✍️ Votre Compliment</Text>
                <View style={styles.characterCount}>
                  <Text style={[
                    styles.characterCountText,
                    characterCount > 400 && styles.characterCountWarning
                  ]}>
                    {characterCount}/500
                  </Text>
                </View>
              </View>

              <View style={styles.textInputContainer}>
                <TextInput
                  style={styles.textInput}
                  value={message}
                  onChangeText={handleMessageChange}
                  placeholder="Écrivez votre compliment ici... Soyez sincère et bienveillant !"
                  placeholderTextColor="#999"
                  multiline
                  textAlignVertical="top"
                  maxLength={500}
                  autoFocus
                />
                
                {/* Indicateur de longueur */}
                <View style={styles.lengthIndicator}>
                  <View 
                    style={[
                      styles.lengthBar,
                      { 
                        width: `${(characterCount / 500) * 100}%`,
                        backgroundColor: characterCount > 400 ? '#FF6B6B' : '#4ECDC4'
                      }
                    ]} 
                  />
                </View>
              </View>

              {/* Catégories */}
              <View style={styles.categoriesSection}>
                <Text style={styles.categoriesTitle}>Catégorie</Text>
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.categoriesContainer}
                >
                  {(['creativity', 'kindness', 'intelligence', 'energy', 'humor', 'leadership', 'support'] as ComplimentCategory[]).map((category) => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.categoryButton,
                        selectedCategory === category && [
                          styles.categoryButtonSelected,
                          { backgroundColor: getCategoryColor(category) }
                        ]
                      ]}
                      onPress={() => setSelectedCategory(category)}
                    >
                      <Icon 
                        name={getCategoryIcon(category)} 
                        size={16} 
                        color={selectedCategory === category ? '#fff' : getCategoryColor(category)} 
                      />
                      <Text style={[
                        styles.categoryText,
                        selectedCategory === category && styles.categoryTextSelected
                      ]}>
                        {category === 'creativity' ? 'Créativité' :
                         category === 'kindness' ? 'Bienveillance' :
                         category === 'intelligence' ? 'Intelligence' :
                         category === 'energy' ? 'Énergie' :
                         category === 'humor' ? 'Humor' :
                         category === 'leadership' ? 'Leadership' : 'Soutien'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              {/* Options */}
              <View style={styles.optionsSection}>
                <TouchableOpacity 
                  style={styles.optionButton}
                  onPress={() => setIsAnonymous(!isAnonymous)}
                >
                  <View style={styles.optionCheckbox}>
                    {isAnonymous && <Icon name="check" size={16} color="#fff" />}
                  </View>
                  <Text style={styles.optionText}>Envoyer anonymement</Text>
                </TouchableOpacity>

                <View style={styles.optionHint}>
                  <Icon name="info" size={14} color="#666" />
                  <Text style={styles.optionHintText}>
                    Votre compliment sera partagé sans révéler votre identité
                  </Text>
                </View>
              </View>

              {/* Conseils d'écriture */}
              <View style={styles.tipsSection}>
                <Text style={styles.tipsTitle}>💫 Conseils pour un beau compliment</Text>
                <View style={styles.tipsList}>
                  <View style={styles.tipItem}>
                    <Icon name="check-circle" size={16} color="#4ECDC4" />
                    <Text style={styles.tipText}>Soyez spécifique et authentique</Text>
                  </View>
                  <View style={styles.tipItem}>
                    <Icon name="check-circle" size={16} color="#4ECDC4" />
                    <Text style={styles.tipText}>Mettez en valeur une qualité particulière</Text>
                  </View>
                  <View style={styles.tipItem}>
                    <Icon name="check-circle" size={16} color="#4ECDC4" />
                    <Text style={styles.tipText}>Utilisez un ton positif et encourageant</Text>
                  </View>
                  <View style={styles.tipItem}>
                    <Icon name="check-circle" size={16} color="#4ECDC4" />
                    <Text style={styles.tipText}>Pensez à l'impact que vous voulez avoir</Text>
                  </View>
                </View>
              </View>
            </View>
          </Animated.View>
        </ScrollView>

        {/* Bouton d'envoi fixe */}
        <View style={styles.fixedActions}>
          <TouchableOpacity 
            style={[styles.sendActionButton, isSendDisabled && styles.sendActionButtonDisabled]}
            onPress={handleSend}
            disabled={isSendDisabled}
          >
            <LinearGradient
              colors={isSendDisabled ? ['#ccc', '#999'] : ['#667eea', '#764ba2']}
              style={styles.sendGradient}
            >
              <Icon name="send" size={20} color="#fff" />
              <Text style={styles.sendActionText}>
                Envoyer le Compliment
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  sendButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  content: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  inspirationSection: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 16,
  },
  templatesContainer: {
    paddingRight: 20,
  },
  templateCard: {
    width: 140,
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    borderLeftWidth: 4,
  },
  templateCardSelected: {
    backgroundColor: '#E3F2FD',
    transform: [{ scale: 1.02 }],
  },
  templateEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  templateTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 6,
  },
  templatePreview: {
    fontSize: 12,
    color: '#7f8c8d',
    lineHeight: 16,
  },
  editorSection: {
    backgroundColor: '#fff',
    marginTop: 8,
    padding: 20,
  },
  editorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  characterCount: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  characterCountText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#7f8c8d',
  },
  characterCountWarning: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
  textInputContainer: {
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
  },
  textInput: {
    minHeight: 150,
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
    color: '#2c3e50',
    backgroundColor: '#fff',
  },
  lengthIndicator: {
    height: 4,
    backgroundColor: '#e9ecef',
  },
  lengthBar: {
    height: '100%',
  },
  categoriesSection: {
    marginBottom: 24,
  },
  categoriesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
  },
  categoriesContainer: {
    paddingRight: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  categoryButtonSelected: {
    borderColor: 'transparent',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#7f8c8d',
    marginLeft: 6,
  },
  categoryTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  optionsSection: {
    marginBottom: 24,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  optionCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#667eea',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  optionText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  optionHint: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginLeft: 32,
  },
  optionHintText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
    flex: 1,
    lineHeight: 16,
  },
  tipsSection: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
  },
  tipsList: {
    gap: 8,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipText: {
    fontSize: 12,
    color: '#7f8c8d',
    marginLeft: 8,
    flex: 1,
  },
  fixedActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  sendActionButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  sendActionButtonDisabled: {
    opacity: 0.6,
  },
  sendGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  sendActionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default ComplimentComposer;