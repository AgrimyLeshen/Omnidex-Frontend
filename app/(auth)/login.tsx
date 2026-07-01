import { ThemedText } from '@/components/themed-text';
import { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../(auth)/authContext';
import { styles } from './auth-styles';

type LoginProps = {
    toRegister: () => void;
}

export function Login({toRegister}:LoginProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();

    const testUsername = "test"
    const testPassword = "test"
    
    const handleLogin = async () => {
        // Später kommt hier der Fetch zum Backend hin.
        
        if(username === testUsername && password === testPassword) {
            const fakeToken = "123456789abcdef";

            login(fakeToken);
        }
        else {

        }
    };

    return (
        <View style={styles.loginPanel}>
            <View style={styles.titleArea}>
                <ThemedText type='title'>Login</ThemedText>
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