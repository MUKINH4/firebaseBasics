import { addDoc, collection } from 'firebase/firestore';
import { createUserWithEmailAndPassword, onAuthStateChanged, User } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import { Button, TextInput, View } from 'react-native';
import { firestore, auth } from '../../firebaseConfig';
import { UserProps } from '../types/types';
import { setDoc, doc } from 'firebase/firestore';

const RegisterForm = () => {
    const userCollection = collection(firestore, "users");
    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [firebaseUser, setFirebaseUser] = useState<User | null>();

    const handleSubmit = async () => {
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        const newUser: UserProps = {
            email,
            password
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then(async (response) => {
                const userId = response.user.uid;
                try {
                    await setDoc(doc(userCollection, userId), newUser)
                } catch(e) {
                    console.error(e)
                }
            });

        setEmail("")
        setPassword("")
        setConfirmPassword("")

        // com addDoc

        // try {
        //     const doc = await addDoc(userCollection, newUser);
        //     console.log(doc);
        // } catch {
        //     console.error("erro seu burro!");
        // }

        
    };

    useEffect(() => {
        const subscriber = onAuthStateChanged(auth, (user) => {
            setFirebaseUser(user);
        })
        return subscriber;
    }, [])

    return (
        <View>
            <TextInput placeholder="Email" value={email} onChangeText={setEmail} />

            <TextInput placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

            <TextInput placeholder="Confirm Password" secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />

            <Button title='Registrar' onPress={handleSubmit}/>
        </View>
    )
}

export default RegisterForm;