import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const StudentHomeScreen = () => {
  const navigation = useNavigation();
  const user = {
    name: 'John Doe',
    studentId: '20230001',
    department: 'Computer Science',
  };

  const upcomingSessions = [
    {
      id: '1',
      counselor: 'Dr. Sarah Wilson',
      date: '2024-01-15',
      time: '10:00 AM',
      location: 'Room 301',
    },
    {
      id: '2',
      counselor: 'Prof. Michael Chen',
      date: '2024-01-18',
      time: '2:00 PM',
      location: 'Room 205',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
            <View>
              <Text style={styles.welcomeText}>Welcome back,</Text>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userInfo}>{user.studentId} • {user.department}</Text>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.statsContainer}>
            <TouchableOpacity 
              style={styles.statCard}
              onPress={() => navigation.navigate('Booking' as never)}
            >
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Total Sessions</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.statCard}
              onPress={() => navigation.navigate('Pending' as never)}
            >
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.statCard}
              onPress={() => navigation.navigate('Completed' as never)}
            >
              <Text style={styles.statNumber}>1</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.quickAction}
            onPress={() => navigation.navigate('Booking' as never)}
          >
            <View style={styles.quickActionIcon}>
              <Text style={styles.quickActionIconText}>+</Text>
            </View>
            <View style={styles.quickActionContent}>
              <Text style={styles.quickActionTitle}>Book New Session</Text>
              <Text style={styles.quickActionSubtitle}>Schedule counseling session</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Sessions</Text>
            {upcomingSessions.map((session) => (
              <View key={session.id} style={styles.sessionCard}>
                <View style={styles.sessionIcon}>
                  <Text style={styles.sessionIconText}>🗓️</Text>
                </View>
                <View style={styles.sessionInfo}>
                  <Text style={styles.sessionCounselor}>{session.counselor}</Text>
                  <Text style={styles.sessionDetails}>
                    {session.date} • {session.time}
                  </Text>
                  <Text style={styles.sessionLocation}>{session.location}</Text>
                </View>
                <TouchableOpacity style={styles.sessionButton}>
                  <Text style={styles.sessionButtonText}>View</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Available Counselors</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {['Dr. Sarah Wilson', 'Prof. Michael Chen', 'Ms. Lisa Park', 'Dr. Robert Kim'].map((name, index) => (
                <View key={index} style={styles.counselorCard}>
                  <View style={styles.counselorAvatar}>
                    <Text style={styles.counselorAvatarText}>
                      {name.split(' ').map(n => n[0]).join('')}
                    </Text>
                  </View>
                  <Text style={styles.counselorName}>{name}</Text>
                  <Text style={styles.counselorSpecialty}>Academic Counseling</Text>
                  <TouchableOpacity style={styles.bookButton}>
                    <Text style={styles.bookButtonText}>Book</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#4a6fa5',
    padding: 24,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4a6fa5',
  },
  welcomeText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 2,
  },
  userInfo: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  content: {
    padding: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4a6fa5',
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
  },
  quickAction: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4a6fa5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  quickActionIconText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  quickActionContent: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  quickActionSubtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  sessionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  sessionIcon: {
    marginRight: 16,
  },
  sessionIconText: {
    fontSize: 24,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionCounselor: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  sessionDetails: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 2,
  },
  sessionLocation: {
    fontSize: 14,
    color: '#4a6fa5',
    marginTop: 2,
  },
  sessionButton: {
    backgroundColor: '#f0f7ff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  sessionButtonText: {
    color: '#4a6fa5',
    fontWeight: '600',
  },
  counselorCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    width: 150,
    marginRight: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  counselorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  counselorAvatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4a6fa5',
  },
  counselorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 4,
  },
  counselorSpecialty: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 12,
  },
  bookButton: {
    backgroundColor: '#4a6fa5',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  bookButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default StudentHomeScreen;