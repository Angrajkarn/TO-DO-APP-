import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useTaskStore } from '../store/taskStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import DatePicker from 'react-native-date-picker';

const AddTaskScreen = ({ navigation }: any) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState(new Date());
    const [priority, setPriority] = useState('Medium');
    const [openDate, setOpenDate] = useState(false);

    const { addTask, isLoading } = useTaskStore();

    const handleAdd = async () => {
        if (!title) {
            Alert.alert('Error', 'Title is required');
            return;
        }
        try {
            await addTask({
                title,
                description,
                deadline: deadline.toISOString(),
                priority,
            });
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Failed to add task');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backText}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Task</Text>
                <TouchableOpacity onPress={handleAdd} disabled={isLoading}>
                    {isLoading ? <ActivityIndicator color="#6C63FF" /> : <Text style={styles.saveText}>Save</Text>}
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Title</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="What needs to be done?"
                        placeholderTextColor="#666"
                        value={title}
                        onChangeText={setTitle}
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Description</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Add details..."
                        placeholderTextColor="#666"
                        value={description}
                        onChangeText={setDescription}
                        multiline
                    />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Priority</Text>
                    <View style={styles.priorityContainer}>
                        {['Low', 'Medium', 'High'].map(p => (
                            <TouchableOpacity
                                key={p}
                                style={[styles.priorityChip, priority === p && styles.activePriority]}
                                onPress={() => setPriority(p)}
                            >
                                <Text style={[styles.priorityText, priority === p && styles.activePriorityText]}>{p}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Deadline</Text>
                    <TouchableOpacity style={styles.dateButton} onPress={() => setOpenDate(true)}>
                        <Text style={styles.dateText}>{deadline.toLocaleDateString()} {deadline.toLocaleTimeString()}</Text>
                    </TouchableOpacity>
                    <DatePicker
                        modal
                        open={openDate}
                        date={deadline}
                        onConfirm={(date) => {
                            setOpenDate(false);
                            setDeadline(date);
                        }}
                        onCancel={() => {
                            setOpenDate(false);
                        }}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFF',
    },
    backText: {
        color: '#888',
        fontSize: 16,
    },
    saveText: {
        color: '#6C63FF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    content: {
        padding: 20,
    },
    inputGroup: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        color: '#CCC',
        marginBottom: 8,
        fontWeight: '600',
    },
    input: {
        backgroundColor: '#1E1E1E',
        borderRadius: 12,
        padding: 16,
        color: '#FFF',
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#333',
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    priorityContainer: {
        flexDirection: 'row',
    },
    priorityChip: {
        flex: 1,
        padding: 12,
        backgroundColor: '#1E1E1E',
        alignItems: 'center',
        marginRight: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#333',
    },
    activePriority: {
        backgroundColor: '#6C63FF',
        borderColor: '#6C63FF',
    },
    priorityText: {
        color: '#888',
    },
    activePriorityText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    dateButton: {
        backgroundColor: '#1E1E1E',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#333',
    },
    dateText: {
        color: '#FFF',
        fontSize: 16,
    },
});

export default AddTaskScreen;
