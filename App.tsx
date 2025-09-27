import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from './SplashScreen';
import SignInScreen from './SignInScreen';
import SignUpScreen from './SignUpScreen';
import HomeScreen from './HomeScreen';
import ProfileScreen from './ProfileScreen';
import ChecklistScreen from './ChecklistScreen';
import GuestListScreen from './GuestListScreen';
import BudgetTrackerScreen from './BudgetTrackerScreen';
import TimelineScreen from './TimelineScreen';
import PhotoGalleryScreen from './PhotoGalleryScreen';
import VendorDirectoryScreen from './VendorDirectoryScreen';
import SetupScreen from './SetupScreen';
import WeddingPackageScreen from './WeddingPackageScreen';
import VendorDetailScreen from './VendorDetailScreen';
import theme from './theme'; // Import the theme

// Create a stack navigator
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          headerStyle: {
            backgroundColor: theme.headerBackground,
          },
          headerTintColor: theme.textLight,
          headerTitleStyle: {
            fontWeight: 'bold',
            color: theme.textLight,
          },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Setup" component={SetupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Checklist" component={ChecklistScreen} />
        <Stack.Screen name="GuestList" component={GuestListScreen} />
        <Stack.Screen name="BudgetTracker" component={BudgetTrackerScreen} />
        <Stack.Screen name="Timeline" component={TimelineScreen} />
        <Stack.Screen name="PhotoGallery" component={PhotoGalleryScreen} />
        <Stack.Screen name="VendorDirectory" component={VendorDirectoryScreen} 
          options={({ route }: any) => ({ 
            title: route.params?.searchQuery ? `Search Results` : 'Vendor Directory',
            headerShown: true,
          })} 
        />
        <Stack.Screen name="VendorDetail" component={VendorDetailScreen} 
          options={{ 
            title: 'Vendor Details',
            headerShown: true,
          }} 
        />
        <Stack.Screen name="WeddingPackage" component={WeddingPackageScreen} 
          options={{ 
            title: 'My Wedding Package',
            headerShown: true,
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}