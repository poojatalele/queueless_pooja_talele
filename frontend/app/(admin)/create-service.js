import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import Input from '../../components/Input';
import Button from '../../components/Button';
import api from '../../utils/api';

export default function CreateService() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [avgServiceTimeMinutes, setAvgServiceTimeMinutes] = useState('');
    const [loading, setLoading] = useState(false);

    const handleCreateService = async () => {
        if (!name || !description || !avgServiceTimeMinutes) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        const timeInMinutes = parseInt(avgServiceTimeMinutes);
        if (isNaN(timeInMinutes) || timeInMinutes < 1) {
            Alert.alert('Error', 'Please enter a valid service time (minimum 1 minute)');
            return;
        }

        setLoading(true);
        try {
            await api.post('/services', {
                name,
                description,
                avgServiceTimeMinutes: timeInMinutes,
            });

            Alert.alert('Success', 'Service created successfully!', [
                {
                    text: 'OK',
                    onPress: () => {
                        setName('');
                        setDescription('');
                        setAvgServiceTimeMinutes('');
                        router.push('/(admin)/services');
                    },
                },
            ]);
        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.card}>
                    <Text style={styles.title}>Create New Service</Text>

                    <Input
                        label="Service Name"
                        value={name}
                        onChangeText={setName}
                        placeholder="e.g., General Consultation"
                    />

                    <Input
                        label="Description"
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Brief description of the service"
                        multiline
                        numberOfLines={3}
                    />

                    <Input
                        label="Average Service Time (minutes)"
                        value={avgServiceTimeMinutes}
                        onChangeText={setAvgServiceTimeMinutes}
                        placeholder="e.g., 15"
                        keyboardType="numeric"
                    />

                    <Button
                        title="Create Service"
                        onPress={handleCreateService}
                        loading={loading}
                    />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    scrollContent: {
        padding: 16,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#333',
        marginBottom: 24,
    },
});
