import Google from '@/assets/icons/Google_icon.svg';
import { ThemedText } from '@/components/themed-text';
import { useEffect, useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../(auth)/authContext';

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

            <TouchableOpacity testID="google-login-button" onPress={googleLogin} style={styles.googleButton}>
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
            <TouchableOpacity testID="login-button" onPress={handleLogin} style={styles.commitButton}>
                <ThemedText>Login</ThemedText>
            </TouchableOpacity>
            <View style={styles.switchArea}>
                <ThemedText>Noch keinen Account?</ThemedText>
                <TouchableOpacity testID="register-button" onPress={toRegister} style={styles.switchButton}>
                    <ThemedText type="link">Registrier dich einfach!</ThemedText>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    loginPanel: {
        width: "80%",
        height: "auto",
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 20,
        borderRadius: 30,
        gap: 20,
    },
    titleArea: {
        height: "auto",
    },
    inputBlock: {
        width: "100%",
        paddingHorizontal: 20
    },
    commitButton: {
        width: "50%",
        height: "auto",
        padding: 10,
        backgroundColor: "#D9D9D9",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 25,
    },
    googleButton: {
        width: "auto",
        height: "auto",
        padding: 10,
        backgroundColor: "#000000",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 12,
        gap: 10,
    },
    switchArea: {
        flexDirection: 'column',
        gap: 4,
    },
    switchButton: {
        width: "auto",
        height: "auto",
        justifyContent: "center",
        alignItems: "center",
    },
    input: {
        width: '100%',
        height: 50,
        borderRadius: 12,
        paddingHorizontal: 16,
        backgroundColor: '#D9D9D9',
        fontSize: 16,
    },
})