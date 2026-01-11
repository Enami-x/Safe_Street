import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen({ navigation }) {
    const stats = [
        { label: 'Roads Analyzed', value: '12', icon: 'map', color: '#38bdf8' },
        { label: 'Issues Reported', value: '5', icon: 'alert-circle', color: '#f59e0b' },
        { label: 'Fixes in Progress', value: '2', icon: 'construct', color: '#10b981' },
    ];

    return (
        <LinearGradient
            colors={['#0f172a', '#1e1b4b', '#111827']}
            style={styles.container}
        >
            <StatusBar barStyle="light-content" />
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>

                    {/* HEADER */}
                    <View style={styles.header}>
                        <View>
                            <Text style={styles.welcomeText}>Welcome back,</Text>
                            <Text style={styles.titleText}>Safe City Admin</Text>
                        </View>
                        <View style={styles.profileIcon}>
                            <Ionicons name="person" size={20} color="#fff" />
                        </View>
                    </View>

                    {/* MAIN CTA */}
                    <BlurView intensity={30} tint="dark" style={styles.ctaCard}>
                        <LinearGradient
                            colors={['rgba(99, 102, 241, 0.2)', 'rgba(79, 70, 229, 0.1)']}
                            style={styles.ctaGradient}
                        />
                        <View style={styles.ctaContent}>
                            <View style={styles.ctaTextContainer}>
                                <Text style={styles.ctaTitle}>New Inspection</Text>
                                <Text style={styles.ctaDesc}>Analyze road segments for damage using AI detection.</Text>
                            </View>
                            <View style={styles.ctaIcon}>
                                <Ionicons name="scan" size={32} color="#fff" />
                            </View>
                        </View>
                        <TouchableOpacity
                            style={styles.ctaButton}
                            onPress={() => navigation.navigate('Road Analysis')}
                        >
                            <Text style={styles.ctaButtonText}>Start Scan</Text>
                            <Ionicons name="arrow-forward" size={16} color="#fff" />
                        </TouchableOpacity>
                    </BlurView>

                    {/* STATS GRID */}
                    <Text style={styles.sectionTitle}>Overview</Text>
                    <View style={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <BlurView key={index} intensity={20} tint="dark" style={styles.statCard}>
                                <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
                                    <Ionicons name={stat.icon} size={20} color={stat.color} />
                                </View>
                                <Text style={styles.statValue}>{stat.value}</Text>
                                <Text style={styles.statLabel}>{stat.label}</Text>
                            </BlurView>
                        ))}
                    </View>

                    {/* RECENT ACTIVITY PLACEHOLDER */}
                    <Text style={styles.sectionTitle}>Recent activity</Text>
                    <BlurView intensity={10} tint="dark" style={styles.activityItem}>
                        <View style={styles.activityIcon}>
                            <Ionicons name="checkmark-circle" size={16} color="#4ade80" />
                        </View>
                        <View>
                            <Text style={styles.activityText}>Report #2938 Submitted</Text>
                            <Text style={styles.activitySub}>2 hours ago • Main St.</Text>
                        </View>
                    </BlurView>

                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    welcomeText: {
        color: '#94a3b8',
        fontSize: 14,
        marginBottom: 4,
    },
    titleText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '700',
    },
    profileIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    ctaCard: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(99, 102, 241, 0.3)',
        marginBottom: 32,
    },
    ctaGradient: {
        ...StyleSheet.absoluteFillObject,
    },
    ctaContent: {
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    ctaTextContainer: {
        flex: 1,
        paddingRight: 16,
    },
    ctaTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
    },
    ctaDesc: {
        color: '#cbd5e1',
        fontSize: 14,
        lineHeight: 20,
    },
    ctaIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#6366f1',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    ctaButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingVertical: 16,
        borderTopWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        gap: 8,
    },
    ctaButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    sectionTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 32,
    },
    statCard: {
        flex: 1,
        minWidth: '30%',
        backgroundColor: 'rgba(30, 41, 59, 0.5)',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    statIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statValue: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 4,
    },
    statLabel: {
        color: '#94a3b8',
        fontSize: 12,
        fontWeight: '500',
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(30, 41, 59, 0.4)',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        gap: 16,
    },
    activityIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(74, 222, 128, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    activityText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 2,
    },
    activitySub: {
        color: '#64748b',
        fontSize: 12,
    },
});
