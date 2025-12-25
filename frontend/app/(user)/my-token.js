import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    RefreshControl,
    Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import TokenCard from '../../components/TokenCard';
import api from '../../utils/api';

export default function MyToken() {
    const [tokenData, setTokenData] = useState(null);
    const [refreshing, setRefreshing] = useState(false);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        useCallback(() => {
            fetchMyToken();
        }, [])
    );

    const fetchMyToken = async () => {
        try {
            const response = await api.get('/tokens/my-token');
            setTokenData(response.data);
        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleCancelToken = async () => {
        if (!tokenData?.token) return;

        Alert.alert(
            'Cancel Token',
            'Are you sure you want to cancel your token?',
            [
                { text: 'No', style: 'cancel' },
                {
                    text: 'Yes',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await api.delete(`/tokens/${tokenData.token._id}`);
                            Alert.alert('Success', 'Token cancelled successfully');
                            fetchMyToken();
                        } catch (error) {
                            Alert.alert('Error', error.message);
                        }
                    },
                },
            ]
        );
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={() => {
                        setRefreshing(true);
                        fetchMyToken();
                    }}
                />
            }
        >
            {!loading && tokenData?.token ? (
                <TokenCard
                    token={tokenData.token}
                    currentTokenNumber={tokenData.currentTokenNumber}
                    peopleAhead={tokenData.peopleAhead}
                    estimatedWaitTime={tokenData.estimatedWaitTime}
                    onCancel={handleCancelToken}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyIcon}>🎫</Text>
                    <Text style={styles.emptyTitle}>No Active Token</Text>
                    <Text style={styles.emptyText}>
                        You don't have any active token. Book a token from the Services tab.
                    </Text>
                </View>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    content: {
        padding: 16,
        flexGrow: 1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        paddingHorizontal: 32,
    },
});
