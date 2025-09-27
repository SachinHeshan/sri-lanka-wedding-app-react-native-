import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import theme from './theme'; // Import the theme

interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
  category: string;
}

interface ChecklistScreenProps {
  navigation: any;
}

const ChecklistScreen: React.FC<ChecklistScreenProps> = ({ navigation }) => {
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([
    { id: '1', title: 'Choose a date', completed: true, category: 'Planning' },
    { id: '2', title: 'Create guest list', completed: false, category: 'Planning' },
    { id: '3', title: 'Book venue', completed: false, category: 'Venue' },
    { id: '4', title: 'Hire photographer', completed: false, category: 'Vendors' },
    { id: '5', title: 'Select wedding dress', completed: false, category: 'Attire' },
    { id: '6', title: 'Choose catering menu', completed: false, category: 'Food' },
    { id: '7', title: 'Send invitations', completed: false, category: 'Communication' },
    { id: '8', title: 'Plan honeymoon', completed: false, category: 'Travel' },
  ]);
  const [activeTab, setActiveTab] = useState('Plan');

  const toggleItem = (id: string) => {
    setChecklistItems(prevItems => 
      prevItems.map(item => 
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const categories = Array.from(new Set(checklistItems.map(item => item.category)));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wedding Checklist</Text>
        <Text style={styles.subtitle}>Track your wedding planning progress</Text>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {categories.map(category => (
          <View key={category} style={styles.categoryContainer}>
            <Text style={styles.categoryTitle}>{category}</Text>
            {checklistItems
              .filter(item => item.category === category)
              .map(item => (
                <TouchableOpacity 
                  key={item.id} 
                  style={styles.checklistItem}
                  onPress={() => toggleItem(item.id)}
                >
                  <View style={[
                    styles.checkbox, 
                    item.completed && styles.checkboxCompleted
                  ]}>
                    {item.completed && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                  <Text style={[
                    styles.itemText, 
                    item.completed && styles.itemTextCompleted
                  ]}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              ))
            }
          </View>
        ))}
      </ScrollView>
      
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {checklistItems.filter(item => item.completed).length}
          </Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {checklistItems.filter(item => !item.completed).length}
          </Text>
          <Text style={styles.statLabel}>Remaining</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>
            {Math.round((checklistItems.filter(item => item.completed).length / checklistItems.length) * 100)}%
          </Text>
          <Text style={styles.statLabel}>Progress</Text>
        </View>
      </View>
      
      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Home' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Home');
            navigation.navigate('Home');
          }}
        >
          <MaterialIcons name="home" size={24} color={activeTab === 'Home' ? theme.primary : theme.gray600} />
          <Text style={[styles.navText, activeTab === 'Home' && styles.activeNavText]}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Search' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Search');
            navigation.navigate('VendorDirectory');
          }}
        >
          <MaterialIcons name="search" size={24} color={activeTab === 'Search' ? theme.primary : theme.gray600} />
          <Text style={[styles.navText, activeTab === 'Search' && styles.activeNavText]}>Search</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Package' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Package');
            navigation.navigate('WeddingPackage');
          }}
        >
          <MaterialIcons name="shopping-cart" size={24} color={activeTab === 'Package' ? theme.primary : theme.gray600} />
          <Text style={[styles.navText, activeTab === 'Package' && styles.activeNavText]}>Package</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Plan' && styles.activeNavItem]} 
          onPress={() => setActiveTab('Plan')}
        >
          <MaterialIcons name="event-note" size={24} color={activeTab === 'Plan' ? theme.primary : theme.gray600} />
          <Text style={[styles.navText, activeTab === 'Plan' && styles.activeNavText]}>Plan</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === 'Settings' && styles.activeNavItem]} 
          onPress={() => {
            setActiveTab('Settings');
            navigation.navigate('Profile');
          }}
        >
          <MaterialIcons name="settings" size={24} color={activeTab === 'Settings' ? theme.primary : theme.gray600} />
          <Text style={[styles.navText, activeTab === 'Settings' && styles.activeNavText]}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
    backgroundColor: theme.gray100,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.primary,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: theme.gray600,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  categoryContainer: {
    marginBottom: 25,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.primary,
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: theme.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  checkboxCompleted: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  checkmark: {
    color: theme.buttonText,
    fontSize: 14,
    fontWeight: 'bold',
  },
  itemText: {
    fontSize: 16,
    color: theme.primary,
    flex: 1,
  },
  itemTextCompleted: {
    textDecorationLine: 'line-through',
    color: theme.gray600,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: theme.borderLight,
    backgroundColor: theme.gray100,
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.primary,
  },
  statLabel: {
    fontSize: 14,
    color: theme.gray600,
    marginTop: 3,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: theme.background,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: theme.borderLight,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
  activeNavItem: {
    borderTopWidth: 3,
    borderTopColor: theme.primary,
    paddingTop: 2,
  },
  navText: {
    fontSize: 12,
    color: theme.gray600,
    marginTop: 3,
  },
  activeNavText: {
    color: theme.primary,
    fontWeight: '600',
  },
});

export default ChecklistScreen;