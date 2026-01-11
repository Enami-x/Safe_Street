import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
    const [darkMode, setDarkMode] = useState(true);
    const [notifications, setNotifications] = useState(true);
    const [location, setLocation] = useState(true);

    const SettingItem = ({ icon, label, value, onValueChange, type = 'toggle' }) => (
        <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
                <View style={styles.iconBox}>
                    <Ionicons name={icon} size={20} color="#cbd5e1" />
                </View>
                <Text style={styles.settingLabel}>{label}</Text>
            </View>
            {type === 'toggle' ? (
                <Switch
                    value={value}
                    onValueChange={onValueChange}
                    trackColor={{ false: '#334155', true: '#6366f1' }}
                    thumbColor={value ? '#fff' : '#94a3b8'}
                />
            ) : (
                <Ionicons name="chevron-forward" size={20} color="#64748b" />
            )}
        </View>
    );

    return (
        <LinearGradient
            colors={['#0f172a', '#1e1b4b', '#111827']}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>

                    <Text style={styles.headerTitle}>Settings</Text>

                    {/* PROFILE SECTION */}
                    <BlurView intensity={20} tint="dark" style={styles.profileCard}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>SA</Text>
                        </View>
                        <View style={styles.profileInfo}>
                            <Text style={styles.profileName}>Safe Admin</Text>
                            <Text style={styles.profileEmail}>admin@safestreet.com</Text>
                        </View>
                        <TouchableOpacity style={styles.editBtn}>
                            <Text style={styles.editBtnText}>Edit</Text>
                        </TouchableOpacity>
                    </BlurView>

                    {/* PREFERENCES */}
                    <Text style={styles.sectionTitle}>Preferences</Text>
                    <BlurView intensity={10} tint="dark" style={styles.settingsGroup}>
                        <SettingItem
                            icon="moon"
                            label="Dark Mode"
                            value={darkMode}
                            onValueChange={setDarkMode}
                        />
                        <View style={styles.divider} />
                        <SettingItem
                            icon="notifications"
                            label="Push Notifications"
                            value={notifications}
                            onValueChange={setNotifications}
                        />
                        <View style={styles.divider} />
                        <SettingItem
                            icon="location"
                            label="Location Access"
                            value={location}
                            onValueChange={setLocation}
                        />
                    </BlurView>

                    {/* ABOUT */}
                    <Text style={styles.sectionTitle}>About</Text>
                    <BlurView intensity={10} tint="dark" style={styles.settingsGroup}>
                        <TouchableOpacity>
                            <SettingItem icon="information-circle" label="App Version 1.0.2" type="link" />
                        </TouchableOpacity>
                        <View style={styles.divider} />
                        <TouchableOpacity>
                            <SettingItem icon="document-text" label="Privacy Policy" type="link" />
                        </TouchableOpacity>
                        <View style={styles.divider} />
                        <TouchableOpacity>
                            <SettingItem icon="headset" label="Help & Support" type="link" />
                        </TouchableOpacity>
                    </BlurView>

                    <TouchableOpacity style={styles.logoutBtn}>
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>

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
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 24,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: 'rgba(30, 41, 59, 0.5)',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        marginBottom: 32,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#6366f1',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    avatarText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 4,
    },
    profileEmail: {
        color: '#94a3b8',
        fontSize: 14,
    },
    editBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20, // Circular border for button
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    editBtnText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    sectionTitle: {
        color: '#64748b',
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 12,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    settingsGroup: {
        backgroundColor: 'rgba(30, 41, 59, 0.3)',
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 24,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    settingLabel: {
        color: '#e2e8f0',
        fontSize: 16,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.05)',
        marginLeft: 60, // Indent divider
    },
    logoutBtn: {
        alignItems: 'center',
        padding: 16,
        marginTop: 8,
    },
    logoutText: {
        color: '#ef4444',
        fontSize: 16,
        fontWeight: '600',
    },
});
