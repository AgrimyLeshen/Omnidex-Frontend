import { ThemedText } from '@/components/themed-text';
import { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../(auth)/authContext';
import { styles } from './auth-styles';

type LoginProps = {
    toLogin: () => void;
}

export function Register({toLogin}:LoginProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const { login } = useAuth();

    const testUsername = "test"
    const testPassword = "test"
    const testEmail = "test"
    
    const handleLogin = async () => {
        // Später kommt hier der Fetch zum Backend hin.
        
        if(username === testUsername && password === testPassword && email === testEmail) {
            const fakeToken = "123456789abcdef";

            login(fakeToken);
        }
        else {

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
            </View>
            <TouchableOpacity onPress={handleLogin} style={styles.commitButton}>
                <ThemedText>Registrieren</ThemedText>
            </TouchableOpacity>
            <View style={styles.switchArea}>
                <ThemedText>Du hast schon einen Account?</ThemedText>
                <TouchableOpacity onPress={toLogin} style={styles.switchButton}>
                    <ThemedText type="link">Logge dich hier ein!</ThemedText>
                </TouchableOpacity>
            </View>
        </View>
    )
}