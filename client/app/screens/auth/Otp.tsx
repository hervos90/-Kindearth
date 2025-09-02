import React from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, SafeAreaView, KeyboardAvoidingView, StyleSheet , Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, FONTS, IMAGES, SIZES } from '../../constants/theme';
import { useTheme } from '@react-navigation/native';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import Button from '../../components/button/Button';
import OTPTextInput from 'react-native-otp-textinput';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { handleVerify2factor} from '../../api/auth';

type OtpScreenProps = StackScreenProps<RootStackParamList, 'Otp'>;

const Otp = ({ navigation, route } : OtpScreenProps) => {
    const [error, setError] = React.useState("");
    const { userId } = route.params;
    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    const [show, setshow] = React.useState(true);

    const [inputFocus, setFocus] = React.useState({
        onFocus1: false,
        onFocus2: false
    })

    const [twoFactorCode, setTwoFactorCode] = React.useState("");

    // Création de la référence vers le composant OTP
    const otpRef = React.useRef<OTPTextInput>(null);
      const handleClearOtp = () => {
        setTwoFactorCode(""); // reset state
        otpRef.current?.clear(); // efface le champ OTP
    };

     const handleVerify2factorPress = async () => {
        const resultVerify2Factor =  await  handleVerify2factor({userId, twoFactorCode});
        if ('error' in resultVerify2Factor &&  resultVerify2Factor.error) {
            handleClearOtp();
            setError(resultVerify2Factor.error); // affiche l'erreur     
        } else {
        setError("");
            navigation.navigate("Home");
            handleClearOtp();
        }
        // if('token' in resultVerify2Factor && resultVerify2Factor.token)
        //     navigation.navigate("Home");  
    };
    
    return (
        <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{flex: 1}}
          //behavior={Platform.OS === 'ios' ? 'padding' : ''}
        >
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={{ backgroundColor: COLORS.secondary, flex: 1 }}>
                    <View style={{ alignItems: 'center' }}>
                        <LinearGradient colors={['rgba(255, 255, 255, 0.00)', 'rgba(255, 255, 255, 0.08)']} style={GlobalStyleSheet.cricleGradient1}>
                        </LinearGradient>
                        <LinearGradient colors={['rgba(255, 255, 255, 0.00)', 'rgba(255, 255, 255, 0.08)']} style={GlobalStyleSheet.cricleGradient2}>
                        </LinearGradient>
                        <View
                            style={{
                                paddingTop: 40,
                                paddingBottom: 20
                            }}
                        >
                            <Image
                                style={{ width: 80, height: 80 }}
                                source={IMAGES.logo}
                            />
                        </View>
                        <Text style={GlobalStyleSheet.formtitle}>Enter Code</Text>
                        <Text style={GlobalStyleSheet.forndescription}>Please enter your credentials to access your account and detail</Text>
                    </View>
                    <View style={[GlobalStyleSheet.loginarea, { backgroundColor: colors.card }]}>
                        
                        <View style={{alignItems:'center',marginBottom:20}}>
                            <OTPTextInput 
                                ref={otpRef}
                                handleTextChange={(code: string) => {
                                    setTwoFactorCode(code),
                                    setError("")
                                }} 
                                tintColor={colors.background}
                                inputCount={4}
                                textInputStyle={{
                                    borderBottomWidth:0,
                                    height:48,
                                    width:48,
                                    borderRadius:SIZES.radius,
                                    backgroundColor:colors.input,
                                    //color:colors.title,
                                }}
                            />
                        </View> 
                        {error ? <Text style={styles.errorText}>{error}</Text> : null}
                        <View style={{ marginTop: 10 }}>
                            <Button title="Next"
                                onPress={() => handleVerify2factorPress()}
                            />
                        </View>

                        <View style={{ flex: 1 }}></View>
                        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 15 }}>
                            <Text style={{ ...FONTS.font, color: colors.text }}>Already have an account
                            </Text>
                            <TouchableOpacity
                                onPress={() => navigation.navigate('Login')}
                            >
                                <Text style={{ ...FONTS.font, color: COLORS.primary, textDecorationLine: 'underline', textDecorationColor: '#2979F8', marginLeft: 5 }}>Sign In</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 8, borderRadius: 6 },
  inputError: { borderColor: "red" },
  errorText: { color: "red", fontSize: 14, marginBottom: 10 },
});
export default Otp;