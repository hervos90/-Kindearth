import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity, 
  ScrollView, 
  Button,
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
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useCreateDailyMessageMutation } from "../../../features/daily-message/dailyMessageApi";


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

  //--------------création d'un message---------------------

 // on précise le type : Date ou null (null = non sélectionnée)
  const [date, setDate] = useState<Date | null>(null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);
  // on précise le type du paramètre
  const handleConfirm = (selectedDate: Date) => {
    setDate(selectedDate);
    hideDatePicker();
  };


  // éléments à envoyer pour la création d'un message
  const [createMessage] = useCreateDailyMessageMutation();
  //création d'un nouvel objet commentaire
  const handleCreateMessage = async () => {
        try
        {
          // utilise la valeur du formulaire (source de vérité)
          console.log("Content:", form.content);
          console.log("dateSend (state):", date);
          // CreateDailyMessage expects a Date; if no date selected, use current date
          const dateToSend: Date = date ?? new Date();
          console.log("dateSend (to send):", dateToSend);
            const saveMessage = await createMessage({ dateSend: dateToSend, content: form.content }).unwrap();
            // vider le champ dans le form
            setForm(prev => ({ ...prev, content: '' }));

            return true;
        } catch (err: any) {
            console.error("Erreur création d'un message :", err?.data ?? err);
            return false;
        }
    };

//--------------fin création d'un commentaire---------------------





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
          {/* <View style={styles.section}>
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
          </View> */}
          <View style={styles.section}>
           
            <View style={{ marginTop: 5, padding: 20 }}>
              <Button title="Choisir la date d'envoi du message" onPress={showDatePicker} />
             <View style={styles.dateCard}>
                  <Text style={styles.dateLabel}>📅 Date sélectionnée</Text>
                  <Text style={styles.dateText}>
                    {date ? date.toLocaleDateString('fr-FR') : 'Aucune'}
                  </Text>
                  {date && (
                    <Text style={styles.dateDetail}>
                      {date.toLocaleDateString('fr-FR', { 
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </Text>
                  )}
                </View>
               <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="date"
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
              />
            </View>
          </View>


          {/* Contenu du message */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Message *
              </Text>
              {/* <TouchableOpacity 
                style={styles.templateButton}
                onPress={() => {
                  // Afficher les templates
                 
                }}
              > */}
                {/* <Icon name="content-paste" size={16} color="#007AFF" />
                <Text style={styles.templateText}>Modèles</Text> */}
              <Text style={styles.charCount}>
              {form.content.length}/200 caractères
            </Text>
              {/* </TouchableOpacity> */}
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
              onChangeText={(text) => {
                // setContent;
                setForm(prev => ({ ...prev, content: text }));
                
              }}
              multiline
              textAlignVertical="top"
              numberOfLines={10}
              maxLength={200}
            />
           
          </View>


          {/* Pied de page avec actions */}
          <View style={styles.footer}>
            <TouchableOpacity 
              style={[styles.button, styles.draftButton]}
              // onPress={handleSaveDraft}
              disabled={loading}
            >
              <Icon name="delete" size={20} color="#060606ff" />
              <Text style={styles.draftButtonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, styles.saveButton]}
              disabled={false}
              onPress={async () => {
                setLoading(true);
                const success = await handleCreateMessage()
                }}
            >
              {/* {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <> */}
                  <Icon name="send" size={20} color="#FFFFFF" />
                  <Text style={styles.saveButtonText}>Save</Text>
                {/* </>
              )} */}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
   dateCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  dateLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  dateDetail: {
    fontSize: 14,
    color: '#8E8E93',
    fontStyle: 'italic',
  },

  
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

  tagInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
    // backgroundColor: '#F2F2F7',
    backgroundColor: '#E5E5EA',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  saveButton: {
    backgroundColor: '#007AFF',
  },
  draftButtonText: {
    color: '#070707ff',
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