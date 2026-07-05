import * as SecureStore from "expo-secure-store";
import { useState } from "react";
import { StyleSheet, View } from 'react-native';
import { Login } from './login';
import { Register } from './register';

export function Auth() {
    const [toLogin, setLogin] = useState(true);

    const changeOutput = () => {
        if(!toLogin) {
            setLogin(true)
        }
        else setLogin(false)
    }

    return (
        <View style={styles.container}>
            {toLogin ? (
                <Login toRegister={changeOutput}></Login>
            ) : (
                <Register toLogin={changeOutput}></Register>
            )}
        </View>
    )
}

const TOKEN_KEY = "refresh_token";

export async function setRefreshToken(token: string): Promise<void> {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function getRefreshToken(): Promise<string | null> {
    return await SecureStore.getItemAsync(TOKEN_KEY);
}

export async function removeRefreshToken(): Promise<void> {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 50,
    }
})