import { ThemedText } from '@/components/themed-text';
import { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../(auth)/authContext';

type LoginProps = {
    toLogin: () => void;
}

type Errors = {
    username?: string;
    email?: string;
    password?: string;
};

export function Register({toLogin}: LoginProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState<Errors>({});
    const {login} = useAuth();
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;

    const handleRegister = async () => {
        const newErrors: Errors = {};
        console.log("Registering user with email: ", email)

        if (!username) newErrors.username = "Bitte Username eingeben";
        if (!email) newErrors.email = "Bitte Email eingeben";
        if (!password) newErrors.password = "Bitte Passwort eingeben";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const res = await fetch(`${backendBase}/v1/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: username,
                email,
                password,
            }),
        });

        console.log("Register response: ", res.status, res)
        if (res.status === 201) {
            await login(email, password);
            return
        } else if (res.status === 400) {
            setErrors({email: "Email ist bereits vergeben. Oder keine valide Email"});
            return;
        }
    };

    return (
        <View style={styles.loginPanel}>
            <View style={styles.titleArea}>
                <ThemedText type='title'>Registrieren</ThemedText>
            </View>

            <View style={styles.inputBlock}>
                <ThemedText type='subtitle'>Username</ThemedText>
                <TextInput
                    style={styles.input}
                    value={username}
                    onChangeText={setUsername}
                    placeholder="Username"
                    autoCapitalize="none"
                />
                {errors.username && (
                    <ThemedText style={{alignSelf: "center"}} type="error">
                        {errors.username}
                    </ThemedText>
                )}
            </View>
            <View style={styles.inputBlock}>
                <ThemedText type='subtitle'>Email</ThemedText>
                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Email"
                    autoCapitalize="none"
                />
                {errors.email && (
                    <ThemedText style={{alignSelf: "center"}} type="error">
                        {errors.email}
                    </ThemedText>
                )}
            </View>
            <View style={styles.inputBlock}>
                <ThemedText type='subtitle'>Passwort</ThemedText>
                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Passwort"
                    autoCapitalize="none"
                />
                {errors.password && (
                    <ThemedText style={{alignSelf: "center"}} type="error">
                        {errors.password}
                    </ThemedText>
                )}
            </View>
            <TouchableOpacity testID="register-button" onPress={handleRegister} style={styles.commitButton}>
                <ThemedText>Registrieren</ThemedText>
            </TouchableOpacity>
            <View style={styles.switchArea}>
                <ThemedText>Du hast schon einen Account?</ThemedText>
                <TouchableOpacity testID="login-button" onPress={toLogin} style={styles.switchButton}>
                    <ThemedText type="link">Logge dich hier ein!</ThemedText>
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