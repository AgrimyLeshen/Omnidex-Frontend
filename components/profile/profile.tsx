import { Profil } from '../../lib/types/profile';
import { Fonts } from '@/constants/fonts';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { ThemedText } from '../themed-text';


export default function Profile({xp, name, profilePic, level}: Profil ) {
    
    const safeXp = xp ?? 0;
    const safeLevel = level ?? 0;
    const safeName = name?.trim() || 'Unknown';

    return(
    <View style={style.wrapper}>
        <View style={style.progressContainer}>
            <AnimatedCircularProgress
                size={140}
                width={10}
                fill={safeXp}
                backgroundWidth={2}
                lineCap='round'
                tintColor="#6ebc25"
                onAnimationComplete={() => console.log('onAnimationComplete')}
                backgroundColor="#ffffff"
                rotation={0}
            />
            <Image
                source={profilePic}
                style={style.picture}
            />
        </View>

        <ThemedText style={style.name}>
            {safeName}
        </ThemedText>
        <View>
            <ThemedText>Level {safeLevel}</ThemedText>
        </View>
        
    </View>
)
}

const style = StyleSheet.create({
    wrapper: {
        alignItems: 'center',  
    },
    progressContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    picture: {
        borderRadius: 100,
        width: 110,            
        height: 110,
        position: 'absolute',
    },
    name: {
        marginTop: 8,
        fontSize: 20,
        fontFamily: Fonts.bold,
        
    }
});