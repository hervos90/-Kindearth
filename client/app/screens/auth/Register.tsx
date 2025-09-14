import { useEffect, useState } from 'react'; 
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, SafeAreaView, KeyboardAvoidingView, StyleSheet, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import axios from 'axios';
import { COLORS, FONTS, IMAGES } from '../../constants/theme';
import { useTheme } from '@react-navigation/native';
import { GlobalStyleSheet } from '../../constants/styleSheet';
import Button from '../../components/button/Button';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList } from '../../Navigations/RootStackParamList';
import { useDispatch, useSelector } from "react-redux";
import Loader from '../../components/Custom/loader';
// import { handleRegister } from '../../api/auth';
import {RootState} from '../../store'
import {register} from '../../../features/auth/authAPI'
import { setError } from "../../../features/auth/authSlice";
import { LogBox } from 'react-native';

LogBox.ignoreAllLogs(false);

type RegisterScreenProps = StackScreenProps<RootStackParamList, 'Register'>;

const Register = ({ navigation } : RegisterScreenProps) => {
    // const [error, setError] = React.useState("");
    const theme = useTheme();
    const { colors } : {colors : any} = theme;

    const [show, setshow] = useState(true);

    const [inputFocus, setFocus] = useState({
        onFocus1: false,
        onFocus2: false,
        onFocus3: false,
    })

    //récupération par le store des propriétés définies dans le slice 
    const { userId, otpRequired, loading, error, token } = useSelector((state: RootState) => state.auth);
    const dispatch = useDispatch();
    //création des propriétés des paramètres de création de compte
    const [userName, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegisterPress = async () => {
        await register(userName, email, password);
    };

    useEffect(() => {
        
        if (otpRequired && userId != null) {
            navigation.navigate("Otp", { userId });
            // navigation.navigate("Otp", { userId: userId }); 
        }
    }, [otpRequired, userId, navigation]);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <Loader loading={loading} />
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
                            <Text style={GlobalStyleSheet.formtitle}>Create an Account</Text>
                            <Text style={GlobalStyleSheet.forndescription}>Please enter your credentials to access your account and detail</Text>
                        </View>
                        <View style={[GlobalStyleSheet.loginarea, { backgroundColor: colors.card }]}>
                            {error ? <Text style={styles.errorText}>{error}</Text> : null}
                            <Text style={[GlobalStyleSheet.inputlable, { color: colors.title }]}>Usename</Text>
                            <View
                                style={[
                                    GlobalStyleSheet.inputBox, {
                                        backgroundColor: colors.input,
                                    },
                                    inputFocus.onFocus1 && {
                                        borderColor: COLORS.primary,
                                    }
                                ]}
                            >
                                <Image
                                    style={[
                                        GlobalStyleSheet.inputimage,
                                        {
                                            tintColor: theme.dark ? colors.title : colors.text,
                                        }
                                    ]}
                                    source={IMAGES.usename}
                                />

                                <TextInput
                                    value={userName} onChangeText={setUsername}
                                    style={[GlobalStyleSheet.input, { color: colors.title }]}
                                    placeholder='Enter your usename'
                                    placeholderTextColor={colors.placeholder}
                                    onFocus={() => setFocus({ ...inputFocus, onFocus1: true })}
                                    onBlur={() => setFocus({ ...inputFocus, onFocus1: false })}
                                />
                            </View>

                            <Text style={[GlobalStyleSheet.inputlable, { color: colors.title }]}>Email</Text>
                            <View
                                style={[
                                    GlobalStyleSheet.inputBox, {
                                        backgroundColor: colors.input,
                                    },
                                    inputFocus.onFocus2 && {
                                        borderColor: COLORS.primary,
                                    }
                                ]}
                            >
                                <Image
                                    style={[
                                        GlobalStyleSheet.inputimage,
                                        {
                                            tintColor: theme.dark ? colors.title : colors.text,
                                        }
                                    ]}
                                    source={IMAGES.email}
                                />

                                <TextInput
                                    value={email} onChangeText={setEmail}
                                    style={[GlobalStyleSheet.input, { color: colors.title }]}
                                    placeholder='Enter your email'
                                    placeholderTextColor={colors.placeholder}
                                    onFocus={() => setFocus({ ...inputFocus, onFocus2: true })}
                                    onBlur={() => setFocus({ ...inputFocus, onFocus2: false })}
                                />
                            </View>

                            <Text style={[GlobalStyleSheet.inputlable, { color: colors.title }]}>Password</Text>
                            <View
                                style={[
                                    GlobalStyleSheet.inputBox, {
                                        backgroundColor: colors.input,
                                    },
                                    inputFocus.onFocus3 && {
                                        borderColor: COLORS.primary,
                                    }
                                ]}
                            >
                                <Image
                                    style={[
                                        GlobalStyleSheet.inputimage,
                                        {
                                            tintColor: theme.dark ? colors.title : colors.text,
                                        }
                                    ]}
                                    source={IMAGES.lock}
                                />

                                <TextInput
                                    value={password} onChangeText={setPassword}
                                    style={[GlobalStyleSheet.input, { color: colors.title }]}
                                    placeholder='Enter your password'
                                    placeholderTextColor={colors.placeholder}
                                    secureTextEntry={show}
                                    keyboardType='number-pad'
                                    onFocus={() => setFocus({ ...inputFocus, onFocus3: true })}
                                    onBlur={() => setFocus({ ...inputFocus, onFocus3: false })}
                                />
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row',
                                        position: 'absolute',
                                        right: 15,

                                    }}
                                    onPress={() => {
                                        setshow(!show)
                                    }}
                                >
                                    <Image
                                        style={[GlobalStyleSheet.inputSecureIcon, {
                                            tintColor: theme.dark ? colors.title : colors.text,
                                        }]}
                                        source={
                                            show
                                                ?
                                                IMAGES.eyeclose
                                                :
                                                IMAGES.eyeopen
                                        }
                                    />
                                </TouchableOpacity>
                            </View>
                            
                            <View style={{ marginTop: 10 }}>
                                <Button title="Register"
                                    onPress={() => {
                                        handleRegisterPress()
                                        dispatch(setError(null))
                                    }}
                                />
                            </View>

                            <View style={{ flex: 1 }}></View>
                            <View style={{ flexDirection: 'row', justifyContent: 'center',marginTop:15 }}>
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
};const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 8, borderRadius: 6 },
  inputError: { borderColor: "red" },
  errorText: { color: "red", fontSize: 14, marginBottom: 10 },
});

export default Register;