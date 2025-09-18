import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, FlatList, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface PackageItem {
  id: string;
  name: string;
  category: string;
  price: string;
  vendor: string;
  image: string;
}

interface WeddingPackageScreenProps {
  navigation: any;
  route: any;
}

const WeddingPackageScreen: React.FC<WeddingPackageScreenProps> = ({ navigation, route }) => {
  const [activeTab, setActiveTab] = useState('Package');
  const [packageItems, setPackageItems] = useState<PackageItem[]>([
    {
      id: '1',
      name: 'Elegant Venues',
      category: 'Venue',
      price: '$2500',
      vendor: 'Grand Ballroom',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
      id: '2',
      name: 'Capture Moments',
      category: 'Photography',
      price: '$800',
      vendor: 'Professional Photography',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80'
    }
  ]);

  // Handle adding new vendors from the route parameters
  useEffect(() => {
    if (route.params?.newVendor) {
      const newVendor = route.params.newVendor;
      const newItem: PackageItem = {
        id: newVendor.id,
        name: newVendor.name,
        category: newVendor.category,
        price: newVendor.priceRange || '$$$',
        vendor: newVendor.name,
        image: newVendor.image
      };
      
      // Check if item already exists in package
      if (!packageItems.some(item => item.id === newItem.id)) {
        setPackageItems(prevItems => [...prevItems, newItem]);
        Alert.alert('Success', `${newVendor.name} has been added to your wedding package!`);
      }
      
      // Clear the route parameter
      navigation.setParams({ newVendor: null });
    }
  }, [route.params?.newVendor]);

  const categories = [
    'All', 'Venue', 'Photography', 'Florist', 'Catering', 'Music', 'Beauty'
  ];

  const removeFromPackage = (id: string, name: string) => {
    Alert.alert(
      'Remove Item',
      `Are you sure you want to remove ${name} from your wedding package?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          onPress: () => {
            setPackageItems(packageItems.filter(item => item.id !== id));
            Alert.alert('Success', 'Item removed from your package');
          }
        }
      ]
    );
  };

  const getTotalPrice = () => {
    return packageItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', '').replace(',', ''));
      return total + (isNaN(price) ? 0 : price);
    }, 0);
  };

  const renderPackageItem = ({ item }: { item: PackageItem }) => (
    <View style={styles.packageItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemCategory}>{item.category}</Text>
        <Text style={styles.itemVendor}>{item.vendor}</Text>
        <Text style={styles.itemPrice}>{item.price}</Text>
      </View>
      <TouchableOpacity 
        style={styles.removeButton} 
        onPress={() => removeFromPackage(item.id, item.name)}
      >
        <MaterialIcons name="delete" size={24} color="#F44336" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Wedding Package</Text>
        <Text style={styles.subtitle}>Create your perfect wedding</Text>
      </View>
      
      <View style={styles.packageSummary}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Items</Text>
          <Text style={styles.summaryValue}>{packageItems.length}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total</Text>
          <Text style={styles.summaryValue}>${getTotalPrice().toFixed(2)}</Text>
        </View>
      </View>
      
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => navigation.navigate('VendorDirectory')}
        >
          <MaterialIcons name="add" size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add Vendors</Text>
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={packageItems}
        renderItem={renderPackageItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.packageList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="shopping-cart" size={60} color="#ccc" />
            <Text style={styles.emptyText}>Your wedding package is empty</Text>
            <Text style={styles.emptySubtext}>Add vendors to create your dream wedding package</Text>
            <TouchableOpacity 
              style={[styles.addButton, { marginTop: 20 }]} 
              onPress={() => navigation.navigate('VendorDirectory')}
            >
              <MaterialIcons name="search" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Find Vendors</Text>
            </TouchableOpacity>
          </View>
        }
      />
      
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
          onPress={() => {
            setActiveTab('Search');
            navigation.navigate('VendorDirectory');
          }}
        >
          <MaterialIcons name="search" size={24} color={activeTab === 'Search' ? '#d4af37' : '#666'} />
          <Text style={[styles.navText, activeTab === 'Search' && styles.activeNavText]}>Search</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Package' && styles.activeNavItem]} 
          onPress={() => setActiveTab('Package')}
        >
          <MaterialIcons name="shopping-cart" size={24} color={activeTab === 'Package' ? '#d4af37' : '#666'} />
          <Text style={[styles.navText, activeTab === 'Package' && styles.activeNavText]}>Package</Text>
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
  packageSummary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  summaryCard: {
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  actionsContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  addButton: {
    backgroundColor: '#d4af37',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  packageList: {
    padding: 20,
  },
  packageItem: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  itemCategory: {
    fontSize: 14,
    color: '#d4af37',
    marginBottom: 3,
  },
  itemVendor: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  removeButton: {
    padding: 10,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginTop: 20,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 10,
    textAlign: 'center',
    paddingHorizontal: 20,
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

export default WeddingPackageScreen;