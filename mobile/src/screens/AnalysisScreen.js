import { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator, ScrollView, Platform, Alert, StatusBar, Animated, Easing } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { SafeAreaView } from 'react-native-safe-area-context';

// ==========================================
// 🔧 BACKEND API CONFIGURATION
// ==========================================
const getBackendUrl = () => {
    if (Platform.OS === 'web') return 'http://localhost:8000';
    const hostUri = Constants.expoConfig?.hostUri;
    if (hostUri) {
        const ip = hostUri.split(':')[0];
        return `http://${ip}:8000`;
    }
    return 'http://192.168.0.109:8000';
};

const API_CONFIG = {
    endpoint: '/analyze',
    imageFieldName: 'roadImage',
};

export default function AnalysisScreen({ navigation }) {
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    // Animation for the upload pulse
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        if (!image) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.1,
                        duration: 1000,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 1000,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        } else {
            pulseAnim.setValue(1);
        }
    }, [image]);

    const pickImage = async (useCamera = false) => {
        try {
            if (useCamera) {
                const { status } = await ImagePicker.requestCameraPermissionsAsync();
                if (status !== 'granted') {
                    Alert.alert('Permission Denied', 'We need camera access.');
                    return;
                }
            } else {
                const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (status !== 'granted') {
                    Alert.alert('Permission Denied', 'We need gallery access.');
                    return;
                }
            }

            let result;
            if (useCamera) {
                result = await ImagePicker.launchCameraAsync({
                    allowsEditing: true,
                    aspect: [4, 3],
                    quality: 1,
                });
            } else {
                result = await ImagePicker.launchImageLibraryAsync({
                    mediaTypes: ['images'],
                    allowsEditing: true,
                    aspect: [4, 3],
                    quality: 1,
                });
            }

            if (!result.canceled) {
                setImage(result.assets[0].uri);
                setResult(null);
            }
        } catch (error) {
            console.error("PickImage Error:", error);
            Alert.alert('Error', 'Failed to pick image: ' + error.message);
        }
    };

    const analyzeImage = async () => {
        if (!image) return;

        setLoading(true);
        const formData = new FormData();

        if (Platform.OS === 'web') {
            try {
                const response = await fetch(image);
                const blob = await response.blob();
                formData.append(API_CONFIG.imageFieldName, blob, 'upload.jpg');
            } catch (err) {
                console.error("Web Blob Error:", err);
                setLoading(false);
                Alert.alert('Error', 'Failed to process image on web.');
                return;
            }
        } else {
            const uri = image;
            const uriParts = uri.split('.');
            const fileType = uriParts[uriParts.length - 1];
            formData.append(API_CONFIG.imageFieldName, {
                uri,
                name: `photo.${fileType}`,
                type: `image/${fileType}`,
            });
        }

        try {
            const baseUrl = getBackendUrl();
            const fullUrl = `${baseUrl}${API_CONFIG.endpoint}`;

            const headers = Platform.OS === 'web' ? {} : { 'Content-Type': 'multipart/form-data' };

            console.log(`Connecting to: ${fullUrl}`);

            const response = await axios.post(fullUrl, formData, { headers });

            if (response.data.success) {
                setResult(response.data.data);
            } else {
                Alert.alert('Analysis Failed', response.data.error || 'Unknown error');
            }
        } catch (error) {
            const errMsg = error.response ? `Server Error: ${error.response.status}` : error.message;
            Alert.alert('Connection Error', `Could not connect to backend.\n${errMsg}`);
        } finally {
            setLoading(false);
        }
    };

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'High': return '#ef4444';
            case 'Medium': return '#f59e0b';
            case 'Low': return '#10b981';
            default: return '#94a3b8';
        }
    };

    return (
        <LinearGradient
            colors={['#0f172a', '#1e1b4b', '#111827']}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>

                    {/* HEADER */}
                    <View style={styles.header}>
                        <Text style={styles.logoText}>Feature Analysis</Text>
                        <Text style={styles.subtitle}>AI-Powered Road Inspection</Text>
                    </View>

                    {/* MAIN CARD */}
                    <BlurView intensity={20} tint="dark" style={styles.glassCard}>
                        <View style={styles.cardContent}>

                            {image ? (
                                <View style={styles.previewContainer}>
                                    <Image source={{ uri: image }} style={styles.previewImage} />
                                    {!result && !loading && (
                                        <TouchableOpacity style={styles.closeBtn} onPress={() => setImage(null)}>
                                            <Ionicons name="close-circle" size={32} color="white" />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            ) : (
                                <View style={styles.uploadPlaceholder}>
                                    <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                                        <View style={styles.uploadIconCircle}>
                                            <Ionicons name="scan-circle" size={50} color="#6366f1" />
                                        </View>
                                    </Animated.View>
                                    <Text style={styles.uploadTitle}>New Scan</Text>
                                    <Text style={styles.uploadDesc}>Capture road condition for analysis</Text>

                                    <View style={styles.buttonRow}>
                                        <TouchableOpacity style={styles.actionBtn} onPress={() => pickImage(true)}>
                                            <Ionicons name="camera" size={20} color="#fff" />
                                            <Text style={styles.actionBtnText}>Camera</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity style={[styles.actionBtn, styles.galleryBtn]} onPress={() => pickImage(false)}>
                                            <Ionicons name="images" size={20} color="#fff" />
                                            <Text style={styles.actionBtnText}>Gallery</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            )}

                            {/* ACTION BUTTON */}
                            {image && !result && !loading && (
                                <TouchableOpacity style={styles.primaryBtn} onPress={analyzeImage}>
                                    <LinearGradient
                                        colors={['#6366f1', '#4f46e5']}
                                        style={styles.gradientBtn}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                    >
                                        <Text style={styles.primaryBtnText}>Analyze Image</Text>
                                        <Ionicons name="analytics" size={20} color="#fff" />
                                    </LinearGradient>
                                </TouchableOpacity>
                            )}

                            {/* LOADING STATE */}
                            {loading && (
                                <View style={styles.loadingContainer}>
                                    <ActivityIndicator size="large" color="#6366f1" />
                                    <Text style={styles.loadingText}>Analyzing road structure...</Text>
                                </View>
                            )}

                        </View>
                    </BlurView>

                    {/* RESULT SECTION */}
                    {result && (
                        <BlurView intensity={30} tint="dark" style={[styles.glassCard, styles.resultCard]}>
                            <View style={styles.resultHeader}>
                                <Ionicons name="warning" size={28} color={getSeverityColor(result.severity)} />
                                <Text style={styles.resultTitle}>Analysis Result</Text>
                            </View>

                            <View style={styles.statsRow}>
                                <View style={styles.statItem}>
                                    <Text style={styles.statLabel}>TYPE</Text>
                                    <Text style={styles.statValue}>{result.damageType}</Text>
                                </View>
                                <View style={styles.statItem}>
                                    <Text style={styles.statLabel}>CONFIDENCE</Text>
                                    <Text style={[styles.statValue, { color: '#38bdf8' }]}>
                                        {typeof result.confidence === 'number' ? Math.round(result.confidence * 100) + '%' : result.confidence}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.severityContainer}>
                                <Text style={styles.statLabel}>SEVERITY</Text>
                                <View style={[styles.severityBadge, { borderColor: getSeverityColor(result.severity) }]}>
                                    <View style={[styles.severityDot, { backgroundColor: getSeverityColor(result.severity) }]} />
                                    <Text style={[styles.severityText, { color: getSeverityColor(result.severity) }]}>
                                        {result.severity} Priority
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.descriptionBox}>
                                <Text style={styles.descText}>{result.description}</Text>
                            </View>

                            <TouchableOpacity
                                style={styles.primaryBtn}
                                onPress={() => navigation.navigate('Submit Report', { analyzedImage: image, damageType: result.damageType, severity: result.severity })}
                            >
                                <LinearGradient
                                    colors={['#10b981', '#059669']}
                                    style={styles.gradientBtn}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                >
                                    <Text style={styles.primaryBtnText}>Submit as Report</Text>
                                    <Ionicons name="arrow-forward-circle" size={20} color="#fff" />
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.resetBtn} onPress={() => { setImage(null); setResult(null); }}>
                                <Text style={styles.resetBtnText}>Discard & Scan New</Text>
                            </TouchableOpacity>
                        </BlurView>
                    )}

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
        alignItems: 'center',
        marginBottom: 32,
    },
    logoText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#94a3b8',
    },
    glassCard: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        marginBottom: 24,
    },
    cardContent: {
        padding: 24,
        backgroundColor: 'rgba(15, 23, 42, 0.4)',
    },
    uploadPlaceholder: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    uploadIconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(99, 102, 241, 0.3)',
    },
    uploadTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        marginBottom: 8,
    },
    uploadDesc: {
        fontSize: 14,
        color: '#64748b',
        marginBottom: 24,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        width: '100%',
    },
    actionBtn: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#334155',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    galleryBtn: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    actionBtnText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 15,
    },
    previewContainer: {
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 20,
        position: 'relative',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    previewImage: {
        width: '100%',
        height: 280,
        resizeMode: 'cover',
    },
    closeBtn: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: 20,
    },
    primaryBtn: {
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    gradientBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 14,
        gap: 8,
    },
    primaryBtnText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    loadingContainer: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    loadingText: {
        color: '#94a3b8',
        marginTop: 12,
        fontSize: 14,
    },
    resultCard: {
        padding: 24,
    },
    resultHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        gap: 10,
    },
    resultTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    statItem: {
        flex: 1,
    },
    statLabel: {
        fontSize: 12,
        color: '#64748b',
        fontWeight: '700',
        marginBottom: 6,
        letterSpacing: 1,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
        textTransform: 'capitalize',
    },
    severityContainer: {
        marginBottom: 24,
    },
    severityBadge: {
        flexDirection: 'row',
        alignSelf: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        backgroundColor: 'rgba(255,255,255,0.03)',
        gap: 8,
    },
    severityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    severityText: {
        fontSize: 15,
        fontWeight: '600',
    },
    descriptionBox: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
    },
    descText: {
        color: '#cbd5e1',
        lineHeight: 22,
        fontSize: 15,
    },
    resetBtn: {
        alignItems: 'center',
        paddingVertical: 16,
    },
    resetBtnText: {
        color: '#64748b',
        fontSize: 15,
        fontWeight: '600',
    },
});
