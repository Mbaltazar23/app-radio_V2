import React, { useState } from 'react';
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { login } from '../services/auth';
import { saveSession } from '../services/storage';
import { SessionUser } from '../types';

type Props = {
  visible: boolean;
  onClose: () => void;
  onLoginSuccess: (user: SessionUser) => void;
};

export default function LoginScreen({ visible, onClose, onLoginSuccess }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    const user = await login(username, password);

    if (!user) {
      Alert.alert('Error', 'Usuario o contraseña incorrectos');
      return;
    }

    await saveSession(user);
    setUsername('');
    setPassword('');
    onLoginSuccess(user);
    onClose();

    Alert.alert('Correcto', `Sesión iniciada como ${user.role}`);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>Iniciar sesión</Text>

          <TextInput
            style={styles.input}
            placeholder="Usuario"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
            <Text style={styles.primaryText}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={onClose}>
            <Text style={styles.secondaryText}>Cancelar</Text>
          </TouchableOpacity>

          <Text style={styles.help}>Admin: admin / 123456</Text>
          <Text style={styles.help}>User: user / 123456</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: 20,
  },
  box: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 14,
    color: '#111827',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 13,
    borderRadius: 10,
    marginTop: 4,
  },
  primaryText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#6b7280',
    paddingVertical: 13,
    borderRadius: 10,
    marginTop: 10,
  },
  secondaryText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
  help: {
    marginTop: 8,
    color: '#6b7280',
    fontSize: 12,
  },
});