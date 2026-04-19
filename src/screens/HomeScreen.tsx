import React, { useState } from 'react';
import {
  Alert,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { clearSession, saveBackground } from '../services/storage';
import { SessionUser } from '../types';

const { width, height } = Dimensions.get('window');

import LoginScreen from './LoginScreen';

// Para usar el SVG como fondo puedes convertirlo a PNG o usar react-native-svg-transformer.
// Si lo conviertes a PNG, reemplaza el require de abajo por tu asset final.

type Props = {
  user: SessionUser | null;
  backgroundUri: string | null;
  isPlaying: boolean;
  onToggleRadio: () => void;
  onLoginSuccess: (user: SessionUser) => void;
  onLogout: () => void;
  onBackgroundChanged: (uri: string) => void;
};

export default function HomeScreen({
  user,
  backgroundUri,
  isPlaying,
  onToggleRadio,
  onLoginSuccess,
  onLogout,
  onBackgroundChanged,
}: Props) {
  const [menuVisible, setMenuVisible] = useState(false);
  const [loginVisible, setLoginVisible] = useState(false);

  const handleChangeBackground = async () => {
    setMenuVisible(false);

    if (!user) {
      Alert.alert('Login requerido', 'Primero debes iniciar sesión');
      return;
    }

    if (user.role !== 'admin') {
      Alert.alert('Sin permisos', 'Solo el usuario admin puede subir y cambiar la imagen de fondo');
      return;
    }

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permiso requerido', 'Debes permitir acceso a la galería');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (result.canceled) return;

    const uri = result.assets[0].uri;
    await saveBackground(uri);
    onBackgroundChanged(uri);
    Alert.alert('Correcto', 'Imagen de fondo actualizada');
  };

  const handleLogoutPress = async () => {
    await clearSession();
    setMenuVisible(false);
    onLogout();
    Alert.alert('Aviso', 'Sesión cerrada');
  };

  return (
    <ImageBackground
      source={
        backgroundUri
          ? { uri: backgroundUri }
          : require('../../assets/radio-castillo-fondo.png')
      }
      style={{ flex: 1, width, height }}
      imageStyle={{ width, height }}
  resizeMode="contain"
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.menuFab}
          activeOpacity={0.85}
          onPress={() => setMenuVisible(!menuVisible)}
        >
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
        </TouchableOpacity>

        <View style={styles.heroCard}>
          <Text style={styles.title}>Radio en vivo</Text>
          <Text style={styles.subtitle}>
            {isPlaying ? 'Reproduciendo en vivo' : 'Radio pausada'}
          </Text>

          <TouchableOpacity style={styles.mainPlayButton} onPress={onToggleRadio}>
            <Text style={styles.mainPlayButtonText}>
              {isPlaying ? 'Pausar' : 'Reproducir'}
            </Text>
          </TouchableOpacity>
        </View>

        {menuVisible && (
          <View style={styles.dropdownPanel}>
            {!user ? (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  setMenuVisible(false);
                  setLoginVisible(true);
                }}
              >
                <Text style={styles.dropdownText}>Iniciar sesión</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.dropdownItem} onPress={handleLogoutPress}>
                <Text style={styles.dropdownText}>Cerrar sesión</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.dropdownItem}
              onPress={() => {
                onToggleRadio();
                setMenuVisible(false);
              }}
            >
              <Text style={styles.dropdownText}>
                {isPlaying ? 'Pausar radio' : 'Reproducir radio'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.dropdownItem} onPress={handleChangeBackground}>
              <Text style={styles.dropdownText}>Subir imagen de fondo</Text>
            </TouchableOpacity>
          </View>
        )}

        <LoginScreen
          visible={loginVisible}
          onClose={() => setLoginVisible(false)}
          onLoginSuccess={onLoginSuccess}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#04155F',
  },
  backgroundImage: {
  width: '100%',
  height: undefined,
  aspectRatio: 3367 / 6000,
  alignSelf: 'center',
},
  overlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 22,
    backgroundColor: 'rgba(1, 7, 35, 0.10)',
  },
  menuFab: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    backgroundColor: 'rgba(2, 11, 52, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  menuLine: {
    width: 28,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#ffffff',
    marginVertical: 3,
  },
  heroCard: {
    marginTop: 430,
    backgroundColor: 'rgba(126, 136, 196, 0.28)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    borderRadius: 28,
    paddingVertical: 28,
    paddingHorizontal: 26,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: '#F1F5F9',
    fontSize: 18,
    marginTop: 8,
  },
  mainPlayButton: {
    marginTop: 24,
    alignSelf: 'flex-start',
    backgroundColor: '#1EA7E8',
    paddingHorizontal: 28,
    paddingVertical: 18,
    borderRadius: 20,
  },
  mainPlayButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  dropdownPanel: {
    position: 'absolute',
    top: 106,
    left: 20,
    width: 250,
    backgroundColor: 'rgba(7, 13, 36, 0.94)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    borderRadius: 20,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  dropdownText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});