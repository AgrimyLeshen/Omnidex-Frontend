import { Profil } from '@/app/types/profile';
import { Text } from '@react-navigation/elements';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';


export default function Profile({xp, name, backgroundPic}: Profil ) {
    return(
    <View style={style.wrapper}>
        <View style={style.progressContainer}>
            <AnimatedCircularProgress
                size={140}
                width={10}
                fill={xp ?? 0}
                backgroundWidth={2}
                lineCap='round'
                tintColor="#6ebc25"
                onAnimationComplete={() => console.log('onAnimationComplete')}
                backgroundColor="#a3a3a3"
                rotation={0}
            />
            <Image
                source={backgroundPic}
                style={style.picture}
            />
        </View>
        <Text style={style.name}>{name}</Text>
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
        width: 100,            
        height: 100,
        position: 'absolute',
    },
    name: {
        marginTop: 8,
        fontSize: 16,
        fontWeight: 'bold',
    }
});