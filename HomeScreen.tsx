import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, StatusBar, Dimensions } from 'react-native';
import app from './firebaseConfig';
import { getAuth, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface HomeScreenProps {
  navigation: any;
}

interface Category {
  id: number;
  title: string;
  icon: 'location-on' | 'photo-camera' | 'spa' | 'restaurant' | 'music-note' | 'local-florist';
  image: string;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  useEffect(() => {
    const auth = getAuth(app);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(user);
      } else {
        setCurrentUser(null);
      }
    });
    
    return unsubscribe;
  }, []);
  
  const handleSignOut = async () => {
    try {
      const auth = getAuth(app);
      await signOut(auth);
      navigation.navigate('Splash');
    } catch (error: any) {
      console.error('Error signing out:', error);
    }
  };

  const services = [
    { id: 1, title: 'Professional Photography', provider: 'Capture Moments', rating: 4.8, price: '$800', discount: '15% off', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80' },
    { id: 2, title: 'Luxury Hotel Venue', provider: 'Grand Ballroom', rating: 4.9, price: '$2500', discount: '10% off', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 3, title: 'Live Band Entertainment', provider: 'The Wedding Band', rating: 4.7, price: '$1200', discount: '20% off', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 4, title: 'Bridal Flowers', provider: 'Blooming Beauties', rating: 4.6, price: '$300', discount: '5% off', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 5, title: 'Wedding Invitations', provider: 'Elegant Cards', rating: 4.5, price: '$150', discount: '10% off', image: 'https://images.unsplash.com/photo-1529753253655-470be9a42781?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 6, title: 'Catering Service', provider: 'Gourmet Delights', rating: 4.9, price: '$1800', discount: '12% off', image: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  ];

  const categories: Category[] = [
    { id: 1, title: 'Venue', icon: 'location-on', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 2, title: 'Photography', icon: 'photo-camera', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 3, title: 'Beauty', icon: 'spa', image: 'https://img.freepik.com/free-photo/close-up-collection-make-up-beauty-products_23-2148620012.jpg?semt=ais_incoming&w=740&q=80' },
    { id: 4, title: 'Catering', icon: 'restaurant', image: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 5, title: 'Music', icon: 'music-note', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
    { id: 6, title: 'Flowers', icon: 'local-florist', image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  ];

  const renderRating = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <MaterialIcons 
          key={i} 
          name={i <= rating ? 'star' : 'star-border'} 
          size={14} 
          color={i <= rating ? '#FFD700' : '#ccc'} 
        />
      );
    }
    return <View style={styles.ratingContainer}>{stars}</View>;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fdf6f0" />
      
      {/* Header */}
      <LinearGradient
        colors={['#fdf6f0', '#fae9dd']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.userInfo}>
            <View style={styles.profileImageContainer}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }} 
                style={styles.profileImage}
              />
            </View>
            <View style={styles.userText}>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>{currentUser?.displayName || 'User'}</Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Notifications')}>
              <View style={styles.notificationIconContainer}>
                <MaterialIcons name="notifications" size={24} color="#7d5a50" />
                <View style={styles.notificationBadge}>
                  <Text style={styles.badgeText}>3</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
      
      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80' }} 
            style={styles.heroImage}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.heroOverlay}
          >
            <Text style={styles.heroTitle}>Your Perfect Wedding</Text>
            <Text style={styles.heroSubtitle}>Starts with the right planning</Text>
            <TouchableOpacity style={styles.heroButton} onPress={() => navigation.navigate('Checklist')}>
              <Text style={styles.heroButtonText}>Start Planning</Text>
              <MaterialIcons name="arrow-forward" size={18} color="#fff" style={styles.buttonIcon} />
            </TouchableOpacity>
          </LinearGradient>
        </View>
        
        {/* Quick Actions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
          </View>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('WeddingPackage')}
            >
              <LinearGradient
                colors={['#f8e0c8', '#f3cfaf']}
                style={styles.quickActionIconContainer}
              >
                <MaterialIcons name="shopping-cart" size={24} color="#7d5a50" />
              </LinearGradient>
              <Text style={styles.quickActionText}>My Package</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('VendorDirectory')}
            >
              <LinearGradient
                colors={['#f8e0c8', '#f3cfaf']}
                style={styles.quickActionIconContainer}
              >
                <MaterialIcons name="search" size={24} color="#7d5a50" />
              </LinearGradient>
              <Text style={styles.quickActionText}>Find Vendors</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('Checklist')}
            >
              <LinearGradient
                colors={['#f8e0c8', '#f3cfaf']}
                style={styles.quickActionIconContainer}
              >
                <MaterialIcons name="event-note" size={24} color="#7d5a50" />
              </LinearGradient>
              <Text style={styles.quickActionText}>Checklist</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('BudgetTracker')}
            >
              <LinearGradient
                colors={['#f8e0c8', '#f3cfaf']}
                style={styles.quickActionIconContainer}
              >
                <MaterialIcons name="account-balance-wallet" size={24} color="#7d5a50" />
              </LinearGradient>
              <Text style={styles.quickActionText}>Budget</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Plan By Category</Text>
            <TouchableOpacity onPress={() => navigation.navigate('VendorDirectory')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.categoriesGrid}>
            {categories.map(category => (
              <TouchableOpacity 
                key={category.id} 
                style={styles.categoryCard}
                onPress={() => navigation.navigate('VendorDirectory', { category: category.title })}
              >
                <LinearGradient
                  colors={['#fdf6f0', '#fae9dd']}
                  style={styles.categoryIconContainer}
                >
                  <MaterialIcons name={category.icon} size={28} color="#7d5a50" />
                </LinearGradient>
                <Text style={styles.categoryTitle}>{category.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Featured Services */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Services</Text>
            <TouchableOpacity onPress={() => navigation.navigate('VendorDirectory')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.servicesScroll}>
            {services.slice(0, 4).map(service => (
              <TouchableOpacity 
                key={service.id} 
                style={styles.serviceCard}
                onPress={() => navigation.navigate('VendorDetail', { service })}
              >
                <Image source={{ uri: service.image }} style={styles.serviceImage} />
                {service.discount ? (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountBadgeText}>{service.discount}</Text>
                  </View>
                ) : null}
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceTitle} numberOfLines={1}>{service.title}</Text>
                  <Text style={styles.serviceProvider} numberOfLines={1}>{service.provider}</Text>
                  <View style={styles.ratingAndPrice}>
                    <View style={styles.ratingContainer}>
                      {renderRating(service.rating)}
                      <Text style={styles.ratingText}>{service.rating}</Text>
                    </View>
                    <View style={styles.priceContainer}>
                      <Text style={styles.originalPrice}>{service.price}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
      
      {/* Bottom Navigation */}
      <LinearGradient
        colors={['#fdf6f0', '#fae9dd']}
        style={styles.bottomNav}
      >
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Home' && styles.activeNavItem]} 
          onPress={() => setActiveTab('Home')}
        >
          <MaterialIcons name="home" size={24} color={activeTab === 'Home' ? '#7d5a50' : '#b4846c'} />
          <Text style={[styles.navText, activeTab === 'Home' && styles.activeNavText]}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Search' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Search');
            navigation.navigate('VendorDirectory');
          }}
        >
          <MaterialIcons name="search" size={24} color={activeTab === 'Search' ? '#7d5a50' : '#b4846c'} />
          <Text style={[styles.navText, activeTab === 'Search' && styles.activeNavText]}>Search</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Package' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Package');
            navigation.navigate('WeddingPackage');
          }}
        >
          <MaterialIcons name="shopping-cart" size={24} color={activeTab === 'Package' ? '#7d5a50' : '#b4846c'} />
          <Text style={[styles.navText, activeTab === 'Package' && styles.activeNavText]}>Package</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Plan' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Plan');
            navigation.navigate('Checklist');
          }}
        >
          <MaterialIcons name="event-note" size={24} color={activeTab === 'Plan' ? '#7d5a50' : '#b4846c'} />
          <Text style={[styles.navText, activeTab === 'Plan' && styles.activeNavText]}>Plan</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Settings' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Settings');
            navigation.navigate('Profile');
          }}
        >
          <MaterialIcons name="settings" size={24} color={activeTab === 'Settings' ? '#7d5a50' : '#b4846c'} />
          <Text style={[styles.navText, activeTab === 'Settings' && styles.activeNavText]}>Settings</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdf6f0',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImageContainer: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  userText: {
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 14,
    color: '#b4846c',
    fontFamily: 'sans-serif-light',
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#7d5a50',
    marginTop: 2,
    fontFamily: 'sans-serif-medium',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    position: 'relative',
  },
  notificationIconContainer: {
    backgroundColor: '#fff',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#e67e73',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#fae9dd',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  heroSection: {
    height: 220,
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: 20,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
    fontFamily: 'sans-serif-medium',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#eee',
    marginBottom: 20,
    fontFamily: 'sans-serif-light',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  heroButton: {
    backgroundColor: '#7d5a50',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  heroButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
    fontFamily: 'sans-serif-medium',
  },
  buttonIcon: {
    marginLeft: 5,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#7d5a50',
    fontFamily: 'sans-serif-medium',
  },
  seeAllText: {
    fontSize: 14,
    color: '#b4846c',
    fontWeight: '600',
    fontFamily: 'sans-serif-medium',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  quickActionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    alignItems: 'center',
    width: '23%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  quickActionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7d5a50',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: (width - 60) / 3,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7d5a50',
    textAlign: 'center',
    fontFamily: 'sans-serif-medium',
  },
  servicesScroll: {
    flexDirection: 'row',
  },
  serviceCard: {
    width: 200,
    height: 240,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  serviceImage: {
    width: '100%',
    height: 120,
  },
  discountBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#e67e73',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 1,
  },
  discountBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'sans-serif-medium',
  },
  serviceInfo: {
    padding: 12,
  },
  serviceTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#7d5a50',
    marginBottom: 3,
    fontFamily: 'sans-serif-medium',
  },
  serviceProvider: {
    fontSize: 13,
    color: '#b4846c',
    marginBottom: 8,
    fontFamily: 'sans-serif',
  },
  ratingAndPrice: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    color: '#b4846c',
    marginLeft: 4,
    fontFamily: 'sans-serif',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  originalPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#7d5a50',
    fontFamily: 'sans-serif-medium',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3d5c0',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  activeNavItem: {
    borderTopWidth: 3,
    borderTopColor: '#7d5a50',
    paddingTop: 2,
  },
  navText: {
    fontSize: 12,
    color: '#b4846c',
    marginTop: 3,
    fontFamily: 'sans-serif',
  },
  activeNavText: {
    color: '#7d5a50',
    fontWeight: '600',
    fontFamily: 'sans-serif-medium',
  },
});

export default HomeScreen;