import {createContext, ReactNode, useContext, useState} from 'react';
import {getRefreshToken, setRefreshToken} from "@/app/(auth)/auth";
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";

type AuthContextType = {
    accessToken: string | null;
    refreshToken: Promise<string | null>;
    userId: number | null;
    isLoggedIn: boolean;
    loading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    loginWithRefreshToken: () => Promise<boolean>;
    loginWithGoogle: () => Promise<void>;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({children}: { children: ReactNode }) {
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [userId, setUserId] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const backendBase = process.env.EXPO_PUBLIC_BACKEND_URL;
    const redirectUri = Linking.createURL("auth/google/callback");

    const login = async (email: string, password: string) => {
        try {
            const res = await fetch(`${backendBase}/v1/users/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                return false
            }

            setAccessToken(data.access_token);
            await setRefreshToken(data.refresh_token);
            setUserId(data.user_id);
            setLoading(false);
        } catch (err) {
            console.error(err);
            return false;
        }

        return true;
    };

    const loginWithGoogle = async () => {
        WebBrowser.maybeCompleteAuthSession();

        const authUrl =
            `${backendBase}/v1/users/google/login`;

        const result = await WebBrowser.openAuthSessionAsync(
            authUrl,
            redirectUri
        );

        if (result.type === "success" && result.url) {
            const {queryParams} = Linking.parse(result.url);

            const accessToken = queryParams?.accessToken as string;
            const refreshToken = queryParams?.refreshToken as string;
            const userId = queryParams?.user_id
                ? Number(queryParams.user_id)
                : null;

            console.log("accessToken:", accessToken);
            console.log("refreshToken:", refreshToken);
            console.log("userId:", userId);

            setAccessToken(accessToken);
            setRefreshToken(refreshToken);
            setUserId(userId);
        }

        console.log("RESULT:", result);
    };

    const loginWithRefreshToken = async () => {
        try {
            const res = await fetch(`${backendBase}/v1/users/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    refresh_token: await getRefreshToken(),
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                return false
            }

            setAccessToken(data.access_token);
            await setRefreshToken(data.refresh_token);
            setUserId(data.user_id);
        } catch (err) {
            console.error(err);
            return false;
        }

        return true;
    }

    const logout = () => {
        setAccessToken(null);
        setUserId(null);
        setRefreshToken("")
    };

    return (
        <AuthContext.Provider
            value={{
                accessToken: accessToken,
                refreshToken: getRefreshToken(),
                userId: userId,
                isLoggedIn: userId !== null,
                loading,
                login,
                loginWithRefreshToken,
                loginWithGoogle,
                logout,
            }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used inside an AuthProvider');
    }

    return context;
}