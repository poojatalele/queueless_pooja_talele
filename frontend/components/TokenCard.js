import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from './Button';

const TokenCard = ({ token, currentTokenNumber, peopleAhead, estimatedWaitTime, onCancel }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'BOOKED':
                return '#007AFF';
            case 'CALLED':
                return '#34C759';
            case 'SKIPPED':
                return '#FF9500';
            case 'CANCELLED':
                return '#FF3B30';
            default:
                return '#999';
        }
    };

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.serviceName}>{token.serviceId.name}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(token.status) }]}>
                    <Text style={styles.statusText}>{token.status}</Text>
                </View>
            </View>

            <View style={styles.infoContainer}>
                <View style={styles.infoRow}>
                    <Text style={styles.label}>Your Token Number:</Text>
                    <Text style={styles.tokenNumber}>{token.tokenNumber}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Current Token:</Text>
                    <Text style={styles.value}>{currentTokenNumber}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>People Ahead:</Text>
                    <Text style={styles.value}>{peopleAhead}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Estimated Wait:</Text>
                    <Text style={styles.value}>{estimatedWaitTime} mins</Text>
                </View>
            </View>

            {token.status === 'BOOKED' && (
                <Button title="Cancel Token" variant="danger" onPress={onCancel} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    serviceName: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
        flex: 1,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    statusText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    infoContainer: {
        marginBottom: 20,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    label: {
        fontSize: 15,
        color: '#666',
    },
    value: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    tokenNumber: {
        fontSize: 32,
        fontWeight: '700',
        color: '#007AFF',
    },
});

export default TokenCard;
