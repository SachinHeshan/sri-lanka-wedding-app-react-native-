import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  description: string;
}

interface TimelineScreenProps {
  navigation: any;
}

const TimelineScreen: React.FC<TimelineScreenProps> = ({ navigation }) => {
  const [events, setEvents] = useState<TimelineEvent[]>([
    { id: '1', time: '10:00 AM', title: 'Hair & Makeup', description: 'Bride and bridesmaids getting ready' },
    { id: '2', time: '12:00 PM', title: 'Lunch Break', description: 'Meal for wedding party' },
    { id: '3', time: '2:00 PM', title: 'Ceremony', description: 'Wedding ceremony at the garden' },
    { id: '4', time: '3:30 PM', title: 'Cocktail Hour', description: 'Drinks and appetizers' },
    { id: '5', time: '4:30 PM', title: 'Reception', description: 'Dinner and dancing' },
  ]);
  
  const [newEvent, setNewEvent] = useState({ time: '12:00 PM', title: '', description: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Timeline');

  const addOrUpdateEvent = () => {
    if (!newEvent.title.trim()) {
      Alert.alert('Error', 'Please enter an event title');
      return;
    }

    if (editingId) {
      // Update existing event
      setEvents(events.map(event => 
        event.id === editingId 
          ? { ...event, ...newEvent } 
          : event
      ));
      setEditingId(null);
    } else {
      // Add new event
      const newEventWithId: TimelineEvent = {
        id: Date.now().toString(),
        ...newEvent
      };
      setEvents([...events, newEventWithId]);
    }
    
    setNewEvent({ time: '12:00 PM', title: '', description: '' });
  };

  const editEvent = (event: TimelineEvent) => {
    setNewEvent({
      time: event.time,
      title: event.title,
      description: event.description
    });
    setEditingId(event.id);
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter(event => event.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setNewEvent({ time: '12:00 PM', title: '', description: '' });
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setNewEvent({ time: '12:00 PM', title: '', description: '' });
  };

  const showTimePicker = () => {
    // Simple time input for now - in a real app you might want to use a time picker library
    Alert.prompt(
      'Enter Time',
      'Please enter the time (e.g., 2:30 PM)',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: (time: string | undefined) => {
            if (time) {
              setNewEvent({ ...newEvent, time });
            }
          },
        },
      ],
      'plain-text',
      newEvent.time
    );
  };

  // Sort events by time
  const sortedEvents = [...events].sort((a, b) => {
    const timeA = a.time.split(' ')[0].split(':');
    const timeB = b.time.split(' ')[0].split(':');
    const hourA = parseInt(timeA[0]) + (a.time.includes('PM') && timeA[0] !== '12' ? 12 : 0);
    const hourB = parseInt(timeB[0]) + (b.time.includes('PM') && timeB[0] !== '12' ? 12 : 0);
    return hourA - hourB;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wedding Timeline</Text>
        <Text style={styles.subtitle}>Plan your special day schedule</Text>
      </View>
      
      <View style={styles.formContainer}>
        <Text style={styles.sectionTitle}>{editingId ? 'Edit' : 'Add'} Event</Text>
        <TouchableOpacity style={styles.timePicker} onPress={showTimePicker}>
          <Text style={styles.timeText}>{newEvent.time}</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Event title"
          value={newEvent.title}
          onChangeText={(text) => setNewEvent({...newEvent, title: text})}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Description (optional)"
          value={newEvent.description}
          onChangeText={(text) => setNewEvent({...newEvent, description: text})}
          multiline
          numberOfLines={3}
        />
        <View style={styles.buttonRow}>
          {editingId ? (
            <>
              <TouchableOpacity style={styles.cancelButton} onPress={cancelEdit}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.updateButton} onPress={addOrUpdateEvent}>
                <Text style={styles.buttonText}>Update</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity style={styles.addButton} onPress={addOrUpdateEvent}>
              <Text style={styles.buttonText}>Add Event</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      <ScrollView style={styles.eventsContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Timeline Events ({sortedEvents.length})</Text>
        {sortedEvents.map((event, index) => (
          <View key={event.id} style={styles.eventCard}>
            <View style={styles.timelineIndicator}>
              <View style={styles.timelineDot} />
              {index < sortedEvents.length - 1 && <View style={styles.timelineLine} />}
            </View>
            <View style={styles.eventContent}>
              <View style={styles.eventHeader}>
                <View>
                  <Text style={styles.eventTime}>{event.time}</Text>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                </View>
                <View style={styles.eventActions}>
                  <TouchableOpacity onPress={() => editEvent(event)} style={styles.editButton}>
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => deleteEvent(event.id)} style={styles.deleteButton}>
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
              {event.description ? (
                <Text style={styles.eventDescription}>{event.description}</Text>
              ) : null}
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
  formContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  timePicker: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    marginBottom: 15,
    alignItems: 'center',
  },
  timeText: {
    fontSize: 16,
    color: '#333',
  },
  input: {
    width: '100%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    marginBottom: 15,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  addButton: {
    backgroundColor: '#d4af37',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  updateButton: {
    backgroundColor: '#d4af37',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginLeft: 10,
  },
  cancelButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d4af37',
  },
  cancelButtonText: {
    color: '#d4af37',
    fontWeight: 'bold',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  eventsContainer: {
    flex: 1,
    padding: 20,
  },
  eventCard: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineIndicator: {
    alignItems: 'center',
    marginRight: 15,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#d4af37',
  },
  timelineLine: {
    width: 2,
    height: '100%',
    backgroundColor: '#d4af37',
  },
  eventContent: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  eventTime: {
    fontSize: 14,
    color: '#d4af37',
    fontWeight: 'bold',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 3,
  },
  eventActions: {
    flexDirection: 'row',
  },
  editButton: {
    marginRight: 10,
  },
  editButtonText: {
    color: '#d4af37',
    fontWeight: 'bold',
  },
  deleteButton: {
  },
  deleteButtonText: {
    color: '#F44336',
    fontWeight: 'bold',
  },
  eventDescription: {
    fontSize: 14,
    color: '#666',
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

export default TimelineScreen;