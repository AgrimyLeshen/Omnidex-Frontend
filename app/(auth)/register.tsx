import Google from '@/assets/icons/Google_icon.svg';
import { ThemedText } from '@/components/themed-text';
import { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../(auth)/authContext';
import { styles } from './auth-styles';

type LoginProps = {
    toLogin: () => void;
}

type Errors = {
  username?: string;
  email?: string;
  password?: string;
};

export function Register({toLogin}:LoginProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState<Errors>({});
    const { login } = useAuth();

    const testUsername = "test"
    const testPassword = "test"
    const testEmail = "test"

    const googleLogin = async () => {
        login("fake-token");
    };

    const handleRegister = async () => {
        const newErrors: Errors = {};

        if (!username) newErrors.username = "Bitte Username eingeben";
        if (!email) newErrors.email = "Bitte Email eingeben";
        if (!password) newErrors.password = "Bitte Passwort eingeben";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        if (username === testUsername && email === testEmail && password === testPassword) {
            //hier müsste dann euer fetch rein
            //plus minus anpassen und errors von fetch usw
            
            login("fake-token");
        }

        if (email === testEmail) {
            setErrors({ email: "Email ist bereits vergeben." });
            return;
        }
    };

    return (
        <View style={styles.loginPanel}>
            <View style={styles.titleArea}>
                <ThemedText type='title'>Registrieren</ThemedText>
            </View>
            
             <TouchableOpacity onPress={googleLogin} style={styles.googleButton}>
                <Google width={24} height={24}></Google>
                <ThemedText type='googleText'>Continue with Google</ThemedText>
            </TouchableOpacity>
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
                    <ThemedText style={{ alignSelf: "center" }} type="error">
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
                    <ThemedText style={{ alignSelf: "center" }} type="error">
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
                    <ThemedText style={{ alignSelf: "center" }} type="error">
                        {errors.password}
                    </ThemedText>
                )}
            </View>
            <TouchableOpacity onPress={handleRegister} style={styles.commitButton}>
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