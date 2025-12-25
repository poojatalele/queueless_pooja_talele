import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import { getToken, getUser } from '../utils/storage';
import { setCredentials } from '../store/authSlice';

export default function Index() {
    const router = useRouter();
    const dispatch = useDispatch();

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const token = await getToken();
            const user = await getUser();

            if (token && user) {
                dispatch(setCredentials({ token, user }));

                if (user.role === 'ADMIN') {
                    router.replace('/(admin)/services');
                } else {
                    router.replace('/(user)/services');
                }
            } else {
                router.replace('/login');
            }
        } catch (error) {
            console.error('Auth check error:', error);
            router.replace('/login');
        }
    };

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#007AFF" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
});
