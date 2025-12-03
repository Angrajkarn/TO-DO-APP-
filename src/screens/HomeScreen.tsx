import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { useTaskStore, Task } from '../store/taskStore';
import { useAuthStore } from '../store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = ({ navigation }: any) => {
    const { tasks, fetchTasks, isLoading, deleteTask, updateTask } = useTaskStore();
    const { user, logout } = useAuthStore();
    const [filter, setFilter] = useState('All'); // All, Low, Medium, High
    const [sortBy, setSortBy] = useState('newest'); // newest, deadline

    useEffect(() => {
        fetchTasks();
    }, []);

    const onRefresh = () => {
        fetchTasks({ sortBy });
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'All') return true;
        return task.priority === filter;
    }).sort((a, b) => {
        if (sortBy === 'deadline') {
            return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    const renderItem = ({ item }: { item: Task }) => (
        <View style={styles.taskCard}>
            <View style={styles.taskHeader}>
                <Text style={[styles.taskTitle, item.isCompleted && styles.completedText]}>{item.title}</Text>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
                    <Text style={styles.priorityText}>{item.priority}</Text>
                </View>
            </View>
            <Text style={styles.taskDesc}>{item.description}</Text>
            <Text style={styles.taskDate}>Due: {new Date(item.deadline).toLocaleDateString()}</Text>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={[styles.actionButton, item.isCompleted ? styles.undoButton : styles.completeButton]}
                    onPress={() => updateTask(item._id, { isCompleted: !item.isCompleted })}
                >
                    <Text style={styles.actionText}>{item.isCompleted ? 'Undo' : 'Complete'}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => deleteTask(item._id)}
                >
                    <Text style={styles.actionText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'High': return '#FF5252';
            case 'Medium': return '#FFC107';
            case 'Low': return '#4CAF50';
            default: return '#999';
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Tasks</Text>
                <TouchableOpacity onPress={logout}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.filters}>
                {['All', 'High', 'Medium', 'Low'].map(f => (
                    <TouchableOpacity
                        key={f}
                        style={[styles.filterChip, filter === f && styles.activeFilter]}
                        onPress={() => setFilter(f)}
                    >
                        <Text style={[styles.filterText, filter === f && styles.activeFilterText]}>{f}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filteredTasks}
                renderItem={renderItem}
                keyExtractor={item => item._id}
                contentContainerStyle={styles.listContent}
                refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} tintColor="#FFF" />}
                ListEmptyComponent={<Text style={styles.emptyText}>No tasks found. Add one!</Text>}
            />

            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddTask')}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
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
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
    },
    logoutText: {
        color: '#FF5252',
        fontSize: 16,
    },
    filters: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    filterChip: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        backgroundColor: '#333',
        marginRight: 8,
    },
    activeFilter: {
        backgroundColor: '#6C63FF',
    },
    filterText: {
        color: '#CCC',
    },
    activeFilterText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    listContent: {
        padding: 20,
        paddingBottom: 100,
    },
    taskCard: {
        backgroundColor: '#1E1E1E',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    taskHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    taskTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
        flex: 1,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#888',
    },
    priorityBadge: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 8,
    },
    priorityText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    taskDesc: {
        color: '#CCC',
        marginBottom: 8,
    },
    taskDate: {
        color: '#888',
        fontSize: 12,
        marginBottom: 12,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    actionButton: {
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
        marginLeft: 8,
    },
    completeButton: {
        backgroundColor: '#4CAF50',
    },
    undoButton: {
        backgroundColor: '#757575',
    },
    deleteButton: {
        backgroundColor: '#FF5252',
    },
    actionText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 12,
    },
    emptyText: {
        color: '#888',
        textAlign: 'center',
        marginTop: 50,
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#6C63FF',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
    },
    fabText: {
        fontSize: 32,
        color: '#FFF',
        marginTop: -4,
    },
});

export default HomeScreen;
