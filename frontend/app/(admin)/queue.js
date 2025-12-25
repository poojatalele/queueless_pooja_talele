import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    RefreshControl,
    Alert,
    TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import QueueItem from '../../components/QueueItem';
import Button from '../../components/Button';
import api from '../../utils/api';

export default function Queue() {
    const services = useSelector((state) => state.token.services);
    const [selectedServiceId, setSelectedServiceId] = useState('');
    const [queueData, setQueueData] = useState(null);
    const [refreshing, setRefreshing] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (services.length > 0 && !selectedServiceId) {
            setSelectedServiceId(services[0]._id);
        }
    }, [services]);

    useFocusEffect(
        useCallback(() => {
            if (selectedServiceId) {
                fetchQueue();
            }
        }, [selectedServiceId])
    );

    const fetchQueue = async () => {
        if (!selectedServiceId) return;

        setLoading(true);
        try {
            const response = await api.get(`/tokens/queue/${selectedServiceId}`);
            setQueueData(response.data);
        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const handleCallNext = async () => {
        if (!selectedServiceId) return;

        try {
            await api.put(`/tokens/call-next/${selectedServiceId}`);
            Alert.alert('Success', 'Next token called successfully');
            fetchQueue();
        } catch (error) {
            Alert.alert('Error', error.message);
        }
    };

    const handleSkip = async (tokenId) => {
        try {
            await api.put(`/tokens/skip/${tokenId}`);
            Alert.alert('Success', 'Token skipped successfully');
            fetchQueue();
        } catch (error) {
            Alert.alert('Error', error.message);
        }
    };

    const getNextBookedToken = () => {
        if (!queueData?.tokens) return null;
        return queueData.tokens.find((token) => token.status === 'BOOKED');
    };

    const nextToken = getNextBookedToken();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Queue Management</Text>
            </View>

            {services.length > 0 ? (
                <>
                    <View style={styles.pickerContainer}>
                        <Text style={styles.label}>Select Service:</Text>
                        <View style={styles.pickerWrapper}>
                            <Picker
                                selectedValue={selectedServiceId}
                                onValueChange={(value) => setSelectedServiceId(value)}
                                style={styles.picker}
                            >
                                {services.map((service) => (
                                    <Picker.Item
                                        key={service._id}
                                        label={service.name}
                                        value={service._id}
                                    />
                                ))}
                            </Picker>
                        </View>
                    </View>

                    {queueData && (
                        <View style={styles.currentTokenContainer}>
                            <Text style={styles.currentTokenLabel}>Current Token:</Text>
                            <Text style={styles.currentTokenNumber}>
                                {queueData.currentTokenNumber || 'None'}
                            </Text>
                        </View>
                    )}

                    {nextToken && (
                        <View style={styles.callNextContainer}>
                            <Button
                                title={`Call Next Token (#${nextToken.tokenNumber})`}
                                onPress={handleCallNext}
                            />
                        </View>
                    )}

                    <FlatList
                        data={queueData?.tokens || []}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <QueueItem
                                token={item}
                                isNext={nextToken?._id === item._id}
                                onCallNext={handleCallNext}
                                onSkip={() => handleSkip(item._id)}
                            />
                        )}
                        contentContainerStyle={styles.listContent}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={() => {
                                    setRefreshing(true);
                                    fetchQueue();
                                }}
                            />
                        }
                        ListEmptyComponent={
                            !loading && (
                                <View style={styles.emptyContainer}>
                                    <Text style={styles.emptyText}>No tokens in queue</Text>
                                </View>
                            )
                        }
                    />
                </>
            ) : (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No services available</Text>
                    <Text style={styles.emptySubtext}>
                        Create a service first to manage queue
                    </Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    header: {
        padding: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
    },
    pickerContainer: {
        backgroundColor: '#fff',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    pickerWrapper: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    picker: {
        height: 50,
    },
    currentTokenContainer: {
        backgroundColor: '#007AFF',
        padding: 20,
        alignItems: 'center',
    },
    currentTokenLabel: {
        fontSize: 16,
        color: '#fff',
        marginBottom: 8,
    },
    currentTokenNumber: {
        fontSize: 48,
        fontWeight: '700',
        color: '#fff',
    },
    callNextContainer: {
        padding: 16,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    listContent: {
        padding: 16,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#bbb',
        textAlign: 'center',
    },
});
