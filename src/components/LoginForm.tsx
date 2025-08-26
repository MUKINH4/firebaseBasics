import { signInWithEmailAndPassword, User, onAuthStateChanged, signOut } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { Button, TextInput, View } from "react-native";
import { auth } from "../../firebaseConfig";

const LoginForm = () => {

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [firebaseUser, setFirebaseUser] = useState<User | null>();

    const doLogin = async () => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch(e) {
            console.error(e);
        }
    }

    const doSignOut = async () => {
        signOut(auth);
    }

    useEffect(() => {
        onAuthStateChanged(auth, (user) => {
            setFirebaseUser(user);
        });
    }, [])

    console.log(firebaseUser);

    return (
        <View>
            <TextInput placeholder="email" value={email} onChangeText={setEmail}/>
            <TextInput placeholder="password" value={password} onChangeText={setPassword} secureTextEntry/>
            {
                firebaseUser ? <Button title="Sair" onPress={doSignOut}/> : <Button title="Entrar" onPress={doLogin}/>
            }

            
        </View>
    )
}

export default LoginForm;