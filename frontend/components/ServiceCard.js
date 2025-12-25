import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ServiceCard = ({ service, onPress, showBookButton = true }) => {
    return (
        <View style={styles.card}>
            <View style={styles.content}>
                <Text style={styles.name}>{service.name}</Text>
                <Text style={styles.description}>{service.description}</Text>
                <Text style={styles.time}>
                    Avg. Service Time: {service.avgServiceTimeMinutes} mins
                </Text>
            </View>
            {showBookButton && (
                <TouchableOpacity style={styles.button} onPress={onPress}>
                    <Text style={styles.buttonText}>Book Token</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    content: {
        marginBottom: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        marginBottom: 6,
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    time: {
        fontSize: 13,
        color: '#007AFF',
        fontWeight: '500',
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '600',
    },
});

export default ServiceCard;
