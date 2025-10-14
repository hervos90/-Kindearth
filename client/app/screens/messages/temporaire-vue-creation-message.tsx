import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity, 
  ScrollView, 
  TextInput,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ActivityIndicator
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import Header from '../../layout/Header';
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

interface MessageForm {
  type: MessageType;
  title: string;
  content: string;
  sender: string;
  attachments: number;
  isPinned: boolean;
  isUrgent: boolean;
  tags: string[];
}

const CreateDailyMessage: React.FC<DailyMessageScreenProps> = ({ route, navigation }) => {
  const { colors } = useTheme();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<MessageForm>({
    type: 'default',
    title: '',
    content: '',
    sender: 'Moi',
    attachments: 0,
    isPinned: false,
    isUrgent: false,
    tags: []
  });

  const [tagInput, setTagInput] = useState('');

  // Types de messages disponibles
  const messageTypes: { type: MessageType; label: string; icon: string; color: string }[] = [
    { type: 'announcement', label: 'Annonce', icon: 'campaign', color: '#FF6B35' },
    { type: 'event', label: 'Événement', icon: 'event', color: '#4ECDC4' },
    { type: 'reminder', label: 'Rappel', icon: 'notifications', color: '#FFD166' },
    { type: 'update', label: 'Mise à jour', icon: 'update', color: '#118AB2' },
    { type: 'warning', label: 'Alerte', icon: 'warning', color: '#FF9E1F' },
    { type: 'success', label: 'Succès', icon: 'check-circle', color: '#06D6A0' },
    { type: 'info', label: 'Information', icon: 'info', color: '#118AB2' },
    { type: 'task', label: 'Tâche', icon: 'assignment', color: '#7209B7' },
    { type: 'default', label: 'Message', icon: 'chat', color: '#8E8E93' },
  ];

  // Fonction pour enregistrer le message en base de données

  // Fonction pour sauvegarder comme brouillon
  const handleSaveDraft = async () => {
    if (!form.title.trim() && !form.content.trim()) {
      Alert.alert('Info', 'Aucun contenu à sauvegarder');
      return;
    }

    try {
      const draftData = {
        ...form,
        is_draft: true,
        status: 'draft'
      };


      Alert.alert('Brouillon sauvegardé', 'Votre message a été sauvegardé comme brouillon.');
      
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de sauvegarder le brouillon.');
    }
  };

  // Fonction pour ajouter un tag
  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  // Fonction pour supprimer un tag
  const removeTag = (tagToRemove: string) => {
    setForm(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  // Raccourcis de contenu prédéfinis
  const quickTemplates = [
    {
      title: 'Point quotidien',
      content: '📊 **Point du jour**\n\n✅ **Accomplissements :**\n\n🎯 **Objectifs du jour :**\n\n🚧 **Blocages :**\n\n💡 **Remarques :**'
    },
    {
      title: 'Annonce importante',
      content: '📢 **Annonce Importante**\n\nCher équipe,\n\nJe souhaite vous informer que...\n\nN\'hésitez pas à me faire part de vos questions.'
    },
    {
      title: 'Rappel de réunion',
      content: '📅 **Rappel de Réunion**\n\nDate : [Date]\nHeure : [Heure]\nLieu : [Lieu/Lien]\n\nOrdre du jour :\n• Point 1\n• Point 2\n• Point 3'
    }
  ];

  const applyTemplate = (template: typeof quickTemplates[0]) => {
    setForm(prev => ({
      ...prev,
      title: template.title,
      content: template.content
    }));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header
        title="Nouveau Message"
        leftIcon="arrow-left"
        onPressLeft={() => navigation.goBack()}
        rightIcon={loading ? undefined : "save"}
      />

      <KeyboardAvoidingView 
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Sélection du type de message */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Type de message
            </Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.typeScroll}
            >
              {messageTypes.map((item) => (
                <TouchableOpacity
                  key={item.type}
                  style={[
                    styles.typeButton,
                    form.type === item.type && styles.typeButtonSelected,
                    { borderColor: item.color }
                  ]}
                  onPress={() => setForm(prev => ({ ...prev, type: item.type }))}
                >
                  <View style={[styles.typeIcon, { backgroundColor: item.color }]}>
                    <Icon name={item.icon} size={20} color="#FFFFFF" />
                  </View>
                  <Text style={[
                    styles.typeLabel,
                    form.type === item.type && styles.typeLabelSelected
                  ]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Titre du message */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Titre *
            </Text>
            <TextInput
              style={[styles.titleInput, { 
                backgroundColor: colors.card,
                color: colors.text,
                borderColor: colors.border
              }]}
              placeholder="Saisissez le titre de votre message..."
              placeholderTextColor="#8E8E93"
              value={form.title}
              onChangeText={(text) => setForm(prev => ({ ...prev, title: text }))}
              maxLength={100}
            />
            <Text style={styles.charCount}>
              {form.title.length}/100 caractères
            </Text>
          </View>

          {/* Contenu du message */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Message *
              </Text>
              <TouchableOpacity 
                style={styles.templateButton}
                onPress={() => {
                  // Afficher les templates
                 
                }}
              >
                <Icon name="content-paste" size={16} color="#007AFF" />
                <Text style={styles.templateText}>Modèles</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              style={[styles.contentInput, { 
                backgroundColor: colors.card,
                color: colors.text,
                borderColor: colors.border
              }]}
              placeholder="Rédigez votre message ici... Vous pouvez utiliser le format Markdown."
              placeholderTextColor="#8E8E93"
              value={form.content}
              onChangeText={(text) => setForm(prev => ({ ...prev, content: text }))}
              multiline
              textAlignVertical="top"
              numberOfLines={10}
              maxLength={2000}
            />
            <Text style={styles.charCount}>
              {form.content.length}/2000 caractères
            </Text>
          </View>

          {/* Options supplémentaires */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Options
            </Text>
            
            <View style={styles.optionsRow}>
              <TouchableOpacity 
                style={styles.optionButton}
                onPress={() => setForm(prev => ({ ...prev, isPinned: !prev.isPinned }))}
              >
                <View style={[
                  styles.checkbox,
                  form.isPinned && styles.checkboxChecked
                ]}>
                  {form.isPinned && <Icon name="check" size={16} color="#FFFFFF" />}
                </View>
                <Text style={[styles.optionLabel, { color: colors.text }]}>
                  Épingler le message
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.optionButton}
                onPress={() => setForm(prev => ({ ...prev, isUrgent: !prev.isUrgent }))}
              >
                <View style={[
                  styles.checkbox,
                  form.isUrgent && [styles.checkboxChecked, { backgroundColor: '#FF3B30' }]
                ]}>
                  {form.isUrgent && <Icon name="check" size={16} color="#FFFFFF" />}
                </View>
                <Text style={[styles.optionLabel, { color: colors.text }]}>
                  Message urgent
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Tags */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Tags
            </Text>
            <View style={styles.tagInputContainer}>
              <TextInput
                style={[styles.tagInput, { 
                  backgroundColor: colors.card,
                  color: colors.text,
                  borderColor: colors.border
                }]}
                placeholder="Ajouter un tag..."
                placeholderTextColor="#8E8E93"
                value={tagInput}
                onChangeText={setTagInput}
                onSubmitEditing={addTag}
              />
              <TouchableOpacity style={styles.addTagButton} onPress={addTag}>
                <Icon name="add" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            
            {form.tags.length > 0 && (
              <View style={styles.tagsContainer}>
                {form.tags.map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                    <TouchableOpacity onPress={() => removeTag(tag)}>
                      <Icon name="close" size={16} color="#8E8E93" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Pied de page avec actions */}
          <View style={styles.footer}>
            <TouchableOpacity 
              style={[styles.button, styles.draftButton]}
              onPress={handleSaveDraft}
              disabled={loading}
            >
              <Icon name="archive" size={20} color="#8E8E93" />
              <Text style={styles.draftButtonText}>Brouillon</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, styles.saveButton]}
              
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <Icon name="send" size={20} color="#FFFFFF" />
                  <Text style={styles.saveButtonText}>Publier</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  typeScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  typeButton: {
    alignItems: 'center',
    padding: 12,
    marginRight: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    backgroundColor: '#FFFFFF',
    minWidth: 80,
  },
  typeButtonSelected: {
    backgroundColor: '#F0F8FF',
    borderWidth: 2,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#8E8E93',
    textAlign: 'center',
  },
  typeLabelSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  titleInput: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  contentInput: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    minHeight: 150,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'right',
    marginTop: 4,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  optionLabel: {
    fontSize: 14,
    flex: 1,
  },
  tagInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tagInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    marginRight: 8,
  },
  addTagButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
    color: '#007AFF',
    marginRight: 4,
  },
  templateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  templateText: {
    fontSize: 12,
    color: '#007AFF',
    marginLeft: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    minWidth: 120,
  },
  draftButton: {
    backgroundColor: '#F2F2F7',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  saveButton: {
    backgroundColor: '#007AFF',
  },
  draftButtonText: {
    color: '#8E8E93',
    fontWeight: '600',
    marginLeft: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default CreateDailyMessage;