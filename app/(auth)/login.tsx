import Google from '@/assets/icons/Google_icon.svg';
import {ThemedText} from '@/components/themed-text';
import {useEffect, useState} from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import {useAuth} from '../(auth)/authContext';
import {styles} from './auth-styles';
import * as WebBrowser from "expo-web-browser";
import * as Linking from "expo-linking";

type LoginProps = {
    toRegister: () => void;
}

type Errors = {
    email?: string;
    password?: string;
};

export function Login({toRegister}: LoginProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<Errors>({});
    const {login, loginWithRefreshToken, loginWithGoogle} = useAuth();

    useEffect(() => {
        loginWithRefreshToken()

        return () => {

        };
    }, []);

    const googleLogin = async () => {
        await loginWithGoogle()
    };

    const handleLogin = async () => {
        const newErrors: Errors = {};

        if (!email) newErrors.email = "Bitte Email eingeben";
        if (!password) newErrors.password = "Bitte Passwort eingeben";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        if (await login(email, password)) {
            return;
        }

        setErrors({
            email: "Email oder Passwort ungültig.",
            password: "Email oder Passwort ungültig.",
        });
    };

    return (
        <View style={styles.loginPanel}>
            <View style={styles.titleArea}>
                <ThemedText type='title'>Login</ThemedText>
            </View>

            <TouchableOpacity onPress={googleLogin} style={styles.googleButton}>
                <Google width={24} height={24}></Google>
                <ThemedText type='googleText'>Continue with Google</ThemedText>
            </TouchableOpacity>
            <View style={styles.inputBlock}>
                <ThemedText type='subtitle'>Email:</ThemedText>
                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Email eingeben ..."
                    autoCapitalize="none"
                />
                {errors.email && (
                    <ThemedText style={{alignSelf: "center"}} type="error">
                        {errors.email}
                    </ThemedText>
                )}
            </View>
            <View style={styles.inputBlock}>
                <ThemedText type='subtitle'>Passwort:</ThemedText>
                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Passwort eingeben ..."
                    autoCapitalize="none"
                />
                {errors.password && (
                    <ThemedText style={{alignSelf: "center"}} type="error">
                        {errors.password}
                    </ThemedText>
                )}
            </View>
            <TouchableOpacity onPress={handleLogin} style={styles.commitButton}>
                <ThemedText>Login</ThemedText>
            </TouchableOpacity>
            <View style={styles.switchArea}>
                <ThemedText>Noch keinen Account?</ThemedText>
                <TouchableOpacity onPress={toRegister} style={styles.switchButton}>
                    <ThemedText type="link">Registrier dich einfach!</ThemedText>
                </TouchableOpacity>
            </View>
        </View>
    )
}