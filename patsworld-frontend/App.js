import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  StatusBar, 
  Alert, 
  ActivityIndicator 
} from 'react-native';

export default function App() {
  // Estado general de la aplicación: Si hay usuario, mostramos el Home. Si es null, mostramos Login.
  const [user, setUser] = useState(null); 

  // Estados del formulario de Login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Campos vacíos", "Por favor ingresa tu correo y contraseña.");
      return;
    }

    setIsLoading(true);

    try {
      const url = 'http://192.168.100.186:8000/api/login'; 

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password
        })
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        // Al guardar el usuario en el estado, React automáticamente cambia la pantalla
        setUser(data.user);
      } else {
        Alert.alert("Error de acceso", data.message || "Credenciales incorrectas");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error de conexión", "No se pudo contactar al servidor Laravel.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null); // Regresamos a null para volver al Login
    setEmail('');
    setPassword('');
  };

  // ==========================================
  // VISTA: PANTALLA PRINCIPAL (HOME)
  // ==========================================
  if (user) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FDF8F0" />
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Text style={styles.brandTitle}>PatsWorld</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>¡Bienvenido!</Text>
            <Text style={styles.subtitle}>{user.full_name} 🐾</Text>
            
            <View style={styles.welcomeBox}>
              <Text style={styles.welcomeText}>
                Has iniciado sesión correctamente. Más adelante aquí diseñaremos el feed con las mascotas perdidas y en adopción.
              </Text>
            </View>

            <TouchableOpacity 
              style={[styles.button, { backgroundColor: '#8C8C8C', marginTop: 30 }]} 
              activeOpacity={0.8}
              onPress={handleLogout}
            >
              <Text style={styles.buttonText}>CERRAR SESIÓN</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // ==========================================
  // VISTA: PANTALLA DE LOGIN
  // ==========================================
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDF8F0" />
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.brandTitle}>PatsWorld</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Iniciar Sesión</Text>
          <Text style={styles.subtitle}>Gestiona tus mascotas y adopciones</Text>

          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            placeholderTextColor="#8C8C8C"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            placeholderTextColor="#8C8C8C"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity 
            style={[styles.button, isLoading && styles.buttonDisabled]} 
            activeOpacity={0.8}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>INGRESAR</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// ==========================================
// ESTILOS
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FDF8F0' },
  content: { flex: 1, justifyContent: 'center', padding: 25 },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  brandTitle: { color: '#667B4A', fontSize: 38, fontWeight: 'bold' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 25, elevation: 3, shadowColor: '#333', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 6 },
  title: { color: '#333333', fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  subtitle: { color: '#667B4A', fontSize: 18, textAlign: 'center', marginBottom: 20, fontWeight: '600' },
  welcomeBox: { backgroundColor: '#FDF8F0', padding: 20, borderRadius: 12, borderWidth: 1, borderColor: '#EFEFEF' },
  welcomeText: { color: '#555', fontSize: 15, textAlign: 'center', lineHeight: 22 },
  input: { backgroundColor: '#F7F7F7', color: '#333', padding: 16, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#EFEFEF' },
  button: { backgroundColor: '#667B4A', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  buttonDisabled: { backgroundColor: '#9CAEA1' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
});