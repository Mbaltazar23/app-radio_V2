import React, { useState } from 'react';
import {
  Alert,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { clearSession, saveBackground } from '../services/storage';
import { SessionUser } from '../types';
import LoginScreen from './LoginScreen';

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
      Alert.alert(
        'Sin permisos',
        'Solo el usuario admin puede subir y cambiar la imagen de fondo'
      );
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
          : { uri: 'https://picsum.photos/1200/2000' }
      }
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Radio MB</Text>
            <Text style={styles.subtitle}>
              {isPlaying ? 'En reproducción' : 'Pausada'}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setMenuVisible(!menuVisible)}
          >
            <Text style={styles.menuButtonText}>Menú</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.centerBox}>
          <Text style={styles.statusText}>
            Estado radio: {isPlaying ? 'Reproduciendo' : 'Pausada'}
          </Text>

          <Text style={styles.statusText}>
            Usuario: {user ? `${user.username} (${user.role})` : 'Invitado'}
          </Text>

          <TouchableOpacity style={styles.mainPlayButton} onPress={onToggleRadio}>
            <Text style={styles.mainPlayButtonText}>
              {isPlaying ? 'Pausar radio' : 'Reproducir radio'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.note}>
            La radio inicia al abrir la app. El login solo es para cambiar el fondo.
          </Text>
        </View>

        {menuVisible && (
          <View style={styles.dropdown}>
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
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    padding: 20,
  },
  header: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: '#e5e7eb',
    marginTop: 4,
    fontSize: 14,
  },
  menuButton: {
    backgroundColor: '#1d4ed8',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  menuButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  centerBox: {
    marginTop: 30,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 16,
    padding: 18,
  },
  statusText: {
    fontSize: 16,
    color: '#111827',
    marginBottom: 8,
  },
  mainPlayButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 12,
  },
  mainPlayButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
    fontSize: 16,
  },
  note: {
    marginTop: 12,
    color: '#6b7280',
    fontSize: 13,
  },
  dropdown: {
    position: 'absolute',
    top: 80,
    right: 20,
    width: 220,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  dropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  dropdownText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '600',
  },
});