import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import WeddingIcon from './WeddingIcon';
import app from './firebaseConfig';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import theme from './theme'; // Import the theme

interface SplashScreenProps {
  navigation: any;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  useEffect(() => {
    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, navigate to Home
        navigation.navigate('Home');
      }
      // If no user, stay on splash screen
    });
    
    // Clean up the listener when component unmounts
    return unsubscribe;
  }, [navigation]);

  return (
    <ImageBackground 
      source={require('./assets/images/splasherbackground.jpeg')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.header}>
          <Text style={styles.weddingText}>Wedding</Text>
          <Text style={styles.plannerText}>Planner</Text>
        </View>
        
        <View style={styles.imageContainer}>
          <WeddingIcon />
        </View>
        
        <Text style={styles.title}>Your Perfect Wedding Companion</Text>
        <Text style={styles.subtitle}>Plan, organize, and cherish every moment</Text>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.signInButton}
            onPress={() => navigation.navigate('SignIn')}
          >
            <Text style={styles.buttonText}>Sign In</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.signUpButton}
            onPress={() => navigation.navigate('SignUp')}
          >
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with ❤️ for your special day</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 80,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  weddingText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: theme.primary,
    letterSpacing: 2,
  },
  plannerText: {
    fontSize: 24,
    color: theme.textSecondary,
    marginTop: 5,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.textLight,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: theme.textLight,
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
    opacity: 0.8,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  signInButton: {
    backgroundColor: theme.primary,
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 20,
    width: '80%',
    alignItems: 'center',
    elevation: 3,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  signUpButton: {
    backgroundColor: 'transparent',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: theme.primary,
    width: '80%',
    alignItems: 'center',
    elevation: 3,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.buttonText,
  },
  signUpButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.primary,
  },
  footer: {
    marginTop: 20,
  },
  footerText: {
    color: theme.primary,
    fontStyle: 'italic',
  },
});

export default SplashScreen;