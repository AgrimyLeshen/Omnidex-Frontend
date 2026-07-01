import { useState } from "react";
import { View } from 'react-native';
import { styles } from './auth-styles';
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