import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Image, Alert, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface Vendor {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  location: string;
  priceRange: string;
  image: string;
  description: string;
  contact: string;
}

interface VendorDirectoryScreenProps {
  navigation: any;
  route: any;
}

const { width } = Dimensions.get('window');

const VendorDirectoryScreen: React.FC<VendorDirectoryScreenProps> = ({ navigation, route }) => {
  const [vendors, setVendors] = useState<Vendor[]>([
    {
      id: '1',
      name: 'Elegant Venues',
      category: 'Venue',
      rating: 4.8,
      reviews: 124,
      location: 'New York, NY',
      priceRange: '$$$$',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Luxury wedding venues with stunning architecture and exceptional service',
      contact: 'info@elegantvenues.com'
    },
    {
      id: '2',
      name: 'Capture Moments',
      category: 'Photography',
      rating: 4.9,
      reviews: 89,
      location: 'Los Angeles, CA',
      priceRange: '$$$',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
      description: 'Professional wedding photography capturing your special moments',
      contact: 'hello@capturemoments.com'
    },
    {
      id: '3',
      name: 'Floral Designs',
      category: 'Florist',
      rating: 4.7,
      reviews: 67,
      location: 'Miami, FL',
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Beautiful floral arrangements for weddings and events',
      contact: 'contact@floraldesigns.com'
    },
    {
      id: '4',
      name: 'Sweet Celebrations',
      category: 'Catering',
      rating: 4.6,
      reviews: 92,
      location: 'Chicago, IL',
      priceRange: '$$$',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Delicious catering services for weddings and special events',
      contact: 'info@sweetcelebrations.com'
    },
    {
      id: '5',
      name: 'Harmony Strings',
      category: 'Music',
      rating: 4.9,
      reviews: 78,
      location: 'Austin, TX',
      priceRange: '$$$',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      description: 'Live music performances for weddings and events',
      contact: 'book@harmonystings.com'
    },
    {
      id: '6',
      name: 'Bridal Beauty',
      category: 'Beauty',
      rating: 4.8,
      reviews: 102,
      location: 'San Francisco, CA',
      priceRange: '$$',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
      description: 'Professional bridal makeup and hair services',
      contact: 'info@bridalbeauty.com'
    },
  ]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTab, setActiveTab] = useState('Search');
  
  // Update search query when navigation parameters change
  useEffect(() => {
    if (route.params?.searchQuery) {
      setSearchQuery(route.params.searchQuery);
    }
    
    if (route.params?.category) {
      setSelectedCategory(route.params.category);
    }
  }, [route.params?.searchQuery, route.params?.category]);
  
  const categories = ['All', 'Venue', 'Photography', 'Florist', 'Catering', 'Music', 'Beauty'];

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          vendor.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          vendor.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || vendor.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const contactVendor = (vendor: Vendor) => {
    Alert.alert(
      'Contact Vendor',
      `Would you like to contact ${vendor.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Email', onPress: () => console.log(`Emailing ${vendor.contact}`) },
        { text: 'Call', onPress: () => console.log(`Calling ${vendor.contact}`) }
      ]
    );
  };

  const addToPackage = (vendor: Vendor) => {
    Alert.alert(
      'Add to Package',
      `Add ${vendor.name} to your wedding package?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Add', 
          onPress: () => {
            // Navigate to the package screen with the vendor data
            navigation.navigate('WeddingPackage', { newVendor: vendor });
            Alert.alert('Success', `${vendor.name} has been added to your wedding package!`);
          }
        }
      ]
    );
  };

  const renderRating = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={i <= rating ? styles.filledStar : styles.emptyStar}>
          ★
        </Text>
      );
    }
    return <View style={styles.ratingContainer}>{stars}</View>;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vendor Directory</Text>
        <Text style={styles.subtitle}>Find trusted wedding vendors</Text>
      </View>
      
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search vendors..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.selectedCategoryButton
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.selectedCategoryText
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      
      <ScrollView style={styles.vendorsContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.resultsText}>{filteredVendors.length} vendors found</Text>
        
        {filteredVendors.map(vendor => (
          <View key={vendor.id} style={styles.vendorCard}>
            <Image source={{ uri: vendor.image }} style={styles.vendorImage} />
            <View style={styles.vendorInfo}>
              <View style={styles.vendorHeader}>
                <Text style={styles.vendorName}>{vendor.name}</Text>
                <Text style={styles.priceRange}>{vendor.priceRange}</Text>
              </View>
              
              <View style={styles.vendorDetails}>
                <Text style={styles.vendorCategory}>{vendor.category}</Text>
                <View style={styles.ratingAndReviews}>
                  {renderRating(vendor.rating)}
                  <Text style={styles.reviewCount}>({vendor.reviews})</Text>
                </View>
              </View>
              
              <Text style={styles.vendorLocation}>{vendor.location}</Text>
              <Text style={styles.vendorDescription} numberOfLines={2}>
                {vendor.description}
              </Text>
              
              <View style={styles.vendorActions}>
                <TouchableOpacity 
                  style={styles.contactButton} 
                  onPress={() => contactVendor(vendor)}
                >
                  <Text style={styles.contactButtonText}>Contact</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.saveButton} 
                  onPress={() => addToPackage(vendor)}
                >
                  <Text style={styles.saveButtonText}>Add to Package</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      
      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Home' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Home');
            navigation.navigate('Home');
          }}
        >
          <MaterialIcons name="home" size={24} color={activeTab === 'Home' ? '#d4af37' : '#666'} />
          <Text style={[styles.navText, activeTab === 'Home' && styles.activeNavText]}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Search' && styles.activeNavItem]} 
          onPress={() => setActiveTab('Search')}
        >
          <MaterialIcons name="search" size={24} color={activeTab === 'Search' ? '#d4af37' : '#666'} />
          <Text style={[styles.navText, activeTab === 'Search' && styles.activeNavText]}>Search</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Package' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Package');
            navigation.navigate('WeddingPackage');
          }}
        >
          <MaterialIcons name="shopping-cart" size={24} color={activeTab === 'Package' ? '#d4af37' : '#666'} />
          <Text style={[styles.navText, activeTab === 'Package' && styles.activeNavText]}>Package</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Plan' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Plan');
            navigation.navigate('Checklist');
          }}
        >
          <MaterialIcons name="event-note" size={24} color={activeTab === 'Plan' ? '#d4af37' : '#666'} />
          <Text style={[styles.navText, activeTab === 'Plan' && styles.activeNavText]}>Plan</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Settings' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Settings');
            navigation.navigate('Profile');
          }}
        >
          <MaterialIcons name="settings" size={24} color={activeTab === 'Settings' ? '#d4af37' : '#666'} />
          <Text style={[styles.navText, activeTab === 'Settings' && styles.activeNavText]}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#d4af37',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  searchInput: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  categoryContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  categoryScroll: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  selectedCategoryButton: {
    backgroundColor: '#d4af37',
  },
  categoryText: {
    color: '#666',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#fff',
  },
  vendorsContainer: {
    flex: 1,
    padding: 20,
  },
  resultsText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  vendorCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
  },
  vendorImage: {
    width: 100,
    height: 100,
  },
  vendorInfo: {
    flex: 1,
    padding: 15,
  },
  vendorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  vendorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  priceRange: {
    fontSize: 16,
    color: '#d4af37',
    fontWeight: 'bold',
  },
  vendorDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  vendorCategory: {
    fontSize: 14,
    color: '#666',
  },
  ratingAndReviews: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
  },
  filledStar: {
    color: '#FFD700',
    fontSize: 14,
  },
  emptyStar: {
    color: '#ddd',
    fontSize: 14,
  },
  reviewCount: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
  },
  vendorLocation: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  vendorDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  vendorActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  contactButton: {
    backgroundColor: '#d4af37',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginRight: 10,
  },
  contactButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: '#d4af37',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginLeft: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
  activeNavItem: {
    borderTopWidth: 3,
    borderTopColor: '#d4af37',
    paddingTop: 2,
  },
  navText: {
    fontSize: 12,
    color: '#666',
    marginTop: 3,
  },
  activeNavText: {
    color: '#d4af37',
    fontWeight: '600',
  },
});

export default VendorDirectoryScreen;