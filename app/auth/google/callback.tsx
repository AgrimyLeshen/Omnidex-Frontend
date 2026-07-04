import {useEffect} from "react";
import {useLocalSearchParams, useRouter} from "expo-router";
import {setRefreshToken} from "@/app/(auth)/auth";

export default function GoogleCallback() {
    const router = useRouter();
    const params = useLocalSearchParams();

    useEffect(() => {
        const refreshToken = params.refreshToken as string;

        if (refreshToken) {
            router.replace("/home");
        }
    }, [params]);

    return null;
}