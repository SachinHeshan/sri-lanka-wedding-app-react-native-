import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Alert, 
  FlatList, 
  Image,
  StatusBar,
  Dimensions 
} from 'react-native';
import { MaterialIcons, Ionicons, Feather } from '@expo/vector-icons';
import theme from './theme';

interface PackageItem {
  id: string;
  name: string;
  category: string;
  price: string;
  vendor: string;
  image: string;
  rating: number;
  location: string;
}

interface WeddingPackageScreenProps {
  navigation: any;
  route: any;
}

const { width } = Dimensions.get('window');

const WeddingPackageScreen: React.FC<WeddingPackageScreenProps> = ({ navigation, route }) => {
  const [activeTab, setActiveTab] = useState('Package');
  const [packageItems, setPackageItems] = useState<PackageItem[]>([
    {
      id: '1',
      name: 'Colombo Grand Hotel',
      category: 'Venue',
      price: 'LKR 450,000',
      vendor: 'Grand Ballroom',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      rating: 4.8,
      location: 'Colombo 07'
    },
    {
      id: '2',
      name: 'Sri Lankan Photography',
      category: 'Photography',
      price: 'LKR 120,000',
      vendor: 'Professional Team',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80',
      rating: 4.7,
      location: 'Colombo'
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
        price: convertPriceRangeToLKR(newVendor.priceRange),
        vendor: newVendor.name,
        image: newVendor.image,
        rating: newVendor.rating,
        location: newVendor.location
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

  const convertPriceRangeToLKR = (priceRange: string) => {
    const ranges = {
      '$': 'LKR 50,000 - 100,000',
      '$$': 'LKR 100,000 - 250,000',
      '$$$': 'LKR 250,000 - 500,000',
      '$$$$': 'LKR 500,000+'
    };
    return ranges[priceRange as keyof typeof ranges] || 'LKR 100,000 - 250,000';
  };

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
            Alert.alert('Removed', `${name} has been removed from your package`);
          }
        }
      ]
    );
  };

  const getTotalPrice = () => {
    // Simple estimation based on price ranges
    return packageItems.reduce((total, item) => {
      if (item.price.includes('50,000 - 100,000')) return total + 75000;
      if (item.price.includes('100,000 - 250,000')) return total + 175000;
      if (item.price.includes('250,000 - 500,000')) return total + 375000;
      if (item.price.includes('500,000+')) return total + 600000;
      return total + 175000;
    }, 0);
  };

  const renderRating = (rating: number) => {
    return (
      <View style={styles.ratingContainer}>
        <Ionicons name="star" size={14} color="#FFD700" />
        <Text style={styles.ratingText}>{rating}</Text>
      </View>
    );
  };

  const renderPackageItem = ({ item }: { item: PackageItem }) => (
    <TouchableOpacity 
      style={styles.packageItem}
      onPress={() => navigation.navigate('VendorDetail', { vendor: item })}
    >
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      
      <View style={styles.itemContent}>
        <View style={styles.itemHeader}>
          <View style={styles.itemTitleContainer}>
            <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
            <MaterialIcons name="verified" size={16} color={theme.primary} />
          </View>
          <TouchableOpacity 
            style={styles.removeButton} 
            onPress={(e) => {
              e.stopPropagation();
              removeFromPackage(item.id, item.name);
            }}
          >
            <Ionicons name="close-circle" size={24} color={theme.gray400} />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.itemCategory}>{item.category}</Text>
        
        <View style={styles.itemDetails}>
          {renderRating(item.rating)}
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={12} color={theme.gray600} />
            <Text style={styles.itemLocation}>{item.location}</Text>
          </View>
        </View>
        
        <Text style={styles.itemVendor}>by {item.vendor}</Text>
        
        <View style={styles.itemFooter}>
          <Text style={styles.itemPrice}>{item.price}</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Added</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const clearAllItems = () => {
    if (packageItems.length === 0) return;
    
    Alert.alert(
      'Clear Package',
      'Are you sure you want to remove all items from your wedding package?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear All', 
          style: 'destructive',
          onPress: () => {
            setPackageItems([]);
            Alert.alert('Cleared', 'All items have been removed from your package');
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      
      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <View style={[styles.summaryIcon, { backgroundColor: '#E3F2FD' }]}>
            <MaterialIcons name="inventory" size={24} color={theme.primary} />
          </View>
          <View style={styles.summaryText}>
            <Text style={styles.summaryLabel}>Total Items</Text>
            <Text style={styles.summaryValue}>{packageItems.length}</Text>
          </View>
        </View>
        
        <View style={styles.summaryCard}>
          <View style={[styles.summaryIcon, { backgroundColor: '#E8F5E9' }]}>
            <MaterialIcons name="payments" size={24} color="#4CAF50" />
          </View>
          <View style={styles.summaryText}>
            <Text style={styles.summaryLabel}>Estimated Total</Text>
            <Text style={styles.summaryValue}>LKR {getTotalPrice().toLocaleString()}</Text>
          </View>
        </View>
      </View>
      
      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={() => navigation.navigate('VendorDirectory')}
        >
          <Ionicons name="add-circle" size={20} color="white" />
          <Text style={styles.primaryButtonText}>Add More Vendors</Text>
        </TouchableOpacity>
        
        {packageItems.length > 0 && (
          <TouchableOpacity style={styles.secondaryButton}>
            <MaterialIcons name="contact-page" size={20} color={theme.primary} />
            <Text style={styles.secondaryButtonText}>Contact All</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {/* Package Items */}
      <View style={styles.packageSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Package Items ({packageItems.length})</Text>
        </View>
        
        <FlatList
          data={packageItems}
          renderItem={renderPackageItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.packageList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIcon}>
                <MaterialIcons name="shopping-cart" size={80} color={theme.gray300} />
              </View>
              <Text style={styles.emptyTitle}>Your package is empty</Text>
              <Text style={styles.emptySubtitle}>
                Start building your dream wedding by adding vendors to your package
              </Text>
              <TouchableOpacity 
                style={styles.emptyButton} 
                onPress={() => navigation.navigate('VendorDirectory')}
              >
                <Ionicons name="search" size={20} color="white" />
                <Text style={styles.emptyButtonText}>Browse Vendors</Text>
              </TouchableOpacity>
            </View>
          }
        />
      </View>
      
      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {[
          { icon: 'home', label: 'Home', screen: 'Home' },
          { icon: 'search', label: 'Search', screen: 'VendorDirectory' },
          { icon: 'shopping-cart', label: 'Package', screen: 'WeddingPackage' },
          { icon: 'event-note', label: 'Plan', screen: 'Checklist' },
          { icon: 'person', label: 'Profile', screen: 'Profile' },
        ].map((item) => (
          <TouchableOpacity 
            key={item.label}
            style={styles.navItem}
            onPress={() => {
              setActiveTab(item.label);
              navigation.navigate(item.screen);
            }}
          >
            <MaterialIcons 
              name={item.icon as any} 
              size={24} 
              color={activeTab === item.label ? theme.primary : theme.gray500} 
            />
            <Text style={[
              styles.navText,
              activeTab === item.label && styles.navTextActive
            ]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 5,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: theme.gray600,
    fontWeight: '400',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  clearButtonText: {
    color: '#DC3545',
    fontWeight: '500',
    fontSize: 14,
  },
  summaryContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 15,
  },
  summaryCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  summaryText: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 14,
    color: theme.gray600,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.primary,
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  primaryButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.primary,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  primaryButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: theme.primary,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 6,
  },
  secondaryButtonText: {
    color: theme.primary,
    fontWeight: '500',
    fontSize: 14,
  },
  packageSection: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.primary,
  },
  packageList: {
    padding: 20,
  },
  packageItem: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 16,
  },
  itemContent: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  itemTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.primary,
    marginRight: 6,
    flex: 1,
  },
  removeButton: {
    padding: 4,
  },
  itemCategory: {
    fontSize: 14,
    color: theme.primary,
    fontWeight: '500',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  itemDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.primary,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  itemLocation: {
    fontSize: 12,
    color: theme.gray600,
  },
  itemVendor: {
    fontSize: 13,
    color: theme.gray600,
    marginBottom: 8,
    fontStyle: 'italic',
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.primary,
  },
  statusBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#4CAF50',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.gray600,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.gray500,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  emptyButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  navText: {
    fontSize: 11,
    color: theme.gray500,
    marginTop: 4,
    fontWeight: '500',
  },
  navTextActive: {
    color: theme.primary,
    fontWeight: '600',
  },
});

export default WeddingPackageScreen;