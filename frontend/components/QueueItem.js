import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const QueueItem = ({ token, onCallNext, onSkip, isNext }) => {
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
            case 'COMPLETED':
                return '#999';
            default:
                return '#999';
        }
    };

    return (
        <View style={[styles.container, isNext && styles.nextContainer]}>
            <View style={styles.leftSection}>
                <Text style={styles.tokenNumber}>#{token.tokenNumber}</Text>
                <View>
                    <Text style={styles.userName}>{token.userId.name}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(token.status) }]}>
                        <Text style={styles.statusText}>{token.status}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.rightSection}>
                {token.status === 'BOOKED' && isNext && (
                    <TouchableOpacity style={styles.callButton} onPress={onCallNext}>
                        <Text style={styles.callButtonText}>Call Next</Text>
                    </TouchableOpacity>
                )}
                {(token.status === 'BOOKED' || token.status === 'CALLED') && (
                    <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
                        <Text style={styles.skipButtonText}>Skip</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 16,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    nextContainer: {
        borderWidth: 2,
        borderColor: '#34C759',
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    tokenNumber: {
        fontSize: 24,
        fontWeight: '700',
        color: '#007AFF',
        marginRight: 16,
        minWidth: 50,
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    statusText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: '600',
    },
    rightSection: {
        gap: 8,
    },
    callButton: {
        backgroundColor: '#34C759',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 6,
    },
    callButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    skipButton: {
        backgroundColor: '#FF9500',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 6,
    },
    skipButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default QueueItem;
