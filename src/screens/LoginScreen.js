import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Image, // ← ADD THIS IMPORT
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import GradientBackground from '../components/GradientBackground';
import { COLORS } from '../styles/colors';

const branches = ['Karur', 'Ooty', 'Trichy', 'Vellore', 'Kumbakonam', 'Thanjavur', 'Pudhukottai'];

const LoginScreen = () => {
  const [selectedBranch, setSelectedBranch] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const { login } = useAuth();

  const handleLogin = async () => {
    if (!selectedBranch) {
      setError('Please select a branch');
      return;
    }
    if (!username || !password) {
      setError('Please enter username and password');
      return;
    }

    setLoading(true);
    setError('');

    const success = await login(username, password);
    if (!success) {
      setError('Invalid credentials! Use admin / 12345');
    }
    setLoading(false);
  };

  const renderBranchItem = ({ item }) => (
    <TouchableOpacity
      style={styles.branchItem}
      onPress={() => {
        setSelectedBranch(item);
        setModalVisible(false);
      }}
    >
      <Text style={styles.branchText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <GradientBackground>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primaryDark} />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.card}>
          
          {/* ===== LOGO ADDED HERE ===== */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.welcomeText}>Welcome to</Text>
          <Text style={styles.appName}>SKT CRM App</Text>
          <Text style={styles.companyName}>Shree Kumaran Thangamaligai</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Select Branch</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setModalVisible(true)}
          >
            <Text style={selectedBranch ? styles.dropdownText : styles.dropdownPlaceholder}>
              {selectedBranch || 'Choose your branch'}
            </Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>

          <CustomInput
            label="Username"
            placeholder="Enter username"
            value={username}
            onChangeText={setUsername}
          />

          <CustomInput
            label="Password"
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <CustomButton
            title="Login"
            onPress={handleLogin}
            loading={loading}
          />

          {/* <Text style={styles.credentialHint}>Use: admin / 12345</Text> */}
        </View>

        <Modal
          transparent
          visible={modalVisible}
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setModalVisible(false)}
          >
            <View style={styles.modalContent}>
              <FlatList
                data={branches}
                keyExtractor={(item) => item}
                renderItem={renderBranchItem}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </TouchableOpacity>
        </Modal>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 25,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 25,
    elevation: 10,
  },
  
  // ===== LOGO STYLES =====
  logoContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },

  welcomeText: {
    fontSize: 16,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: 2,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 2,
  },
  companyName: {
    fontSize: 18,
    color: COLORS.secondary,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 15,
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.lightGray,
    marginVertical: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 6,
  },
  dropdown: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0DCD8',
  },
  dropdownText: {
    fontSize: 16,
    color: COLORS.black,
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: COLORS.gray,
  },
  dropdownArrow: {
    fontSize: 14,
    color: COLORS.gray,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  credentialHint: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    width: '80%',
    maxHeight: '60%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  branchItem: {
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  branchText: {
    fontSize: 16,
    color: COLORS.black,
  },
});

export default LoginScreen;