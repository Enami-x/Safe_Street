import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Image, Platform, Alert, KeyboardAvoidingView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ReportScreen({ route, navigation }) {
    const { analyzedImage, damageType, severity } = route.params || {};

    const [description, setDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = () => {
        setSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitting(false);
            Alert.alert('Report Sent', 'Your report has been successfully submitted to the city authorities.', [
                { text: 'OK', onPress: () => navigation.navigate('Home') }
            ]);
        }, 1500);
    };

    return (
        <LinearGradient
            colors={['#0f172a', '#1e1b4b', '#111827']}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={{ flex: 1 }}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent}>

                        <View style={styles.header}>
                            <Text style={styles.headerTitle}>Submit Report</Text>
                        </View>

                        {/* LOCATION CARD ( MOCK ) */}
                        <View style={styles.section}>
                            <Text style={styles.label}>LOCATION</Text>
                            <BlurView intensity={20} tint="dark" style={styles.inputCard}>
                                <Ionicons name="location" size={20} color="#38bdf8" />
                                <Text style={styles.locationText}>123 Main Street, Downtown</Text>
                                <Ionicons name="checkmark-circle" size={16} color="#4ade80" style={{ marginLeft: 'auto' }} />
                            </BlurView>
                        </View>

                        {/* IMAGE PREVIEW */}
                        {analyzedImage && (
                            <View style={styles.section}>
                                <Text style={styles.label}>EVIDENCE</Text>
                                <View style={styles.imagePreviewContainer}>
                                    <Image source={{ uri: analyzedImage }} style={styles.imagePreview} />
                                    <View style={styles.overlayTag}>
                                        <Text style={styles.tagText}>{damageType || 'Damage Detected'}</Text>
                                    </View>
                                </View>
                            </View>
                        )}

                        {/* DETAILS FORM */}
                        <View style={styles.section}>
                            <Text style={styles.label}>DETAILS</Text>
                            <BlurView intensity={20} tint="dark" style={styles.formCard}>

                                <View style={styles.formRow}>
                                    <Text style={styles.formLabel}>Severity</Text>
                                    <View style={[styles.severityBadge, { borderColor: severity === 'High' ? '#ef4444' : '#f59e0b' }]}>
                                        <Text style={{ color: severity === 'High' ? '#ef4444' : '#f59e0b', fontWeight: '600' }}>
                                            {severity || 'Medium'}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.divider} />

                                <Text style={styles.formLabel}>Additional Notes</Text>
                                <TextInput
                                    style={styles.textArea}
                                    placeholder="Describe the issue..."
                                    placeholderTextColor="#64748b"
                                    multiline
                                    numberOfLines={4}
                                    value={description}
                                    onChangeText={setDescription}
                                />
                            </BlurView>
                        </View>

                        {/* SUBMIT BUTTON */}
                        <TouchableOpacity
                            style={styles.submitBtn}
                            onPress={handleSubmit}
                            disabled={submitting}
                        >
                            <LinearGradient
                                colors={['#6366f1', '#4f46e5']}
                                style={styles.gradientBtn}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                            >
                                {submitting ? (
                                    <Text style={styles.submitBtnText}>Sending...</Text>
                                ) : (
                                    <>
                                        <Text style={styles.submitBtnText}>Send to Authorities</Text>
                                        <Ionicons name="paper-plane" size={20} color="#fff" />
                                    </>
                                )}
                            </LinearGradient>
                        </TouchableOpacity>

                    </ScrollView>
                </KeyboardAvoidingView>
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
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#fff',
    },
    section: {
        marginBottom: 24,
    },
    label: {
        color: '#64748b',
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 8,
        letterSpacing: 1,
    },
    inputCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(30, 41, 59, 0.5)',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        gap: 12,
    },
    locationText: {
        color: '#cbd5e1',
        fontSize: 15,
        fontWeight: '500',
    },
    imagePreviewContainer: {
        height: 200,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    imagePreview: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    overlayTag: {
        position: 'absolute',
        bottom: 12,
        left: 12,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    tagText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    formCard: {
        backgroundColor: 'rgba(30, 41, 59, 0.5)',
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    formRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    formLabel: {
        color: '#cbd5e1',
        fontSize: 15,
        fontWeight: '500',
        marginBottom: 8,
    },
    severityBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        backgroundColor: 'rgba(255,255,255,0.02)',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.05)',
        marginBottom: 16,
    },
    textArea: {
        color: '#fff',
        fontSize: 15,
        lineHeight: 22,
        minHeight: 80,
        textAlignVertical: 'top',
    },
    submitBtn: {
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        marginTop: 8,
    },
    gradientBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: 16,
        gap: 8,
    },
    submitBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});
