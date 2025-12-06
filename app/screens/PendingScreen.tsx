import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

const PendingScreen = () => {
  const [pendingSessions, setPendingSessions] = useState([
    {
      id: '1',
      counselor: 'Dr. Sarah Wilson',
      date: '2024-01-15',
      time: '10:00 AM',
      location: 'Room 301',
      reason: 'Academic performance issues',
      submitted: '2024-01-10',
      status: 'pending',
    },
    {
      id: '2',
      counselor: 'Prof. Michael Chen',
      date: '2024-01-18',
      time: '2:00 PM',
      location: 'Room 205',
      reason: 'Career guidance needed',
      submitted: '2024-01-11',
      status: 'pending',
    },
    {
      id: '3',
      counselor: 'Ms. Lisa Park',
      date: '2024-01-20',
      time: '11:30 AM',
      location: 'Room 102',
      reason: 'Stress management',
      submitted: '2024-01-12',
      status: 'accepted',
    },
  ]);

  const handleCancel = (id: string) => {
    Alert.alert(
      'Cancel Session',
      'Are you sure you want to cancel this session?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            setPendingSessions(pendingSessions.filter(session => session.id !== id));
            Alert.alert('Success', 'Session cancelled successfully');
          },
        },
      ]
    );
  };

  const handleReschedule = (id: string) => {
    Alert.alert('Reschedule', 'Redirect to booking screen for rescheduling');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#ff9800';
      case 'accepted': return '#4caf50';
      case 'cancelled': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return 'Pending Approval';
      case 'accepted': return 'Accepted';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Pending Sessions</Text>
          <Text style={styles.subtitle}>Waiting for counselor approval</Text>
        </View>

        <View style={styles.content}>
          {pendingSessions.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>📋</Text>
              <Text style={styles.emptyStateTitle}>No Pending Sessions</Text>
              <Text style={styles.emptyStateText}>
                You dont have any pending counseling sessions.
              </Text>
            </View>
          ) : (
            pendingSessions.map((session) => (
              <View key={session.id} style={styles.sessionCard}>
                <View style={styles.sessionHeader}>
                  <View>
                    <Text style={styles.counselorName}>{session.counselor}</Text>
                    <View style={styles.statusContainer}>
                      <View 
                        style={[
                          styles.statusDot, 
                          { backgroundColor: getStatusColor(session.status) }
                        ]} 
                      />
                      <Text style={styles.statusText}>{getStatusText(session.status)}</Text>
                    </View>
                  </View>
                  <Text style={styles.sessionDate}>{session.date}</Text>
                </View>

                <View style={styles.sessionDetails}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Time</Text>
                    <Text style={styles.detailValue}>{session.time}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Location</Text>
                    <Text style={styles.detailValue}>{session.location}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Submitted</Text>
                    <Text style={styles.detailValue}>{session.submitted}</Text>
                  </View>
                </View>

                <Text style={styles.reasonLabel}>Reason:</Text>
                <Text style={styles.reasonText}>{session.reason}</Text>

                <View style={styles.actionButtons}>
                  {session.status === 'pending' && (
                    <>
                      <TouchableOpacity 
                        style={styles.cancelButton}
                        onPress={() => handleCancel(session.id)}
                      >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={styles.rescheduleButton}
                        onPress={() => handleReschedule(session.id)}
                      >
                        <Text style={styles.rescheduleButtonText}>Reschedule</Text>
                      </TouchableOpacity>
                    </>
                  )}
                  {session.status === 'accepted' && (
                    <TouchableOpacity style={styles.viewButton}>
                      <Text style={styles.viewButtonText}>View Details</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))
          )}

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Session Status Information</Text>
            <View style={styles.infoItem}>
              <View style={[styles.infoDot, { backgroundColor: '#ff9800' }]} />
              <Text style={styles.infoText}>Pending: Waiting for counselor approval</Text>
            </View>
            <View style={styles.infoItem}>
              <View style={[styles.infoDot, { backgroundColor: '#4caf50' }]} />
              <Text style={styles.infoText}>Accepted: Session confirmed by counselor</Text>
            </View>
            <View style={styles.infoItem}>
              <View style={[styles.infoDot, { backgroundColor: '#f44336' }]} />
              <Text style={styles.infoText}>Cancelled: Session has been cancelled</Text>
            </View>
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
    padding: 24,
    backgroundColor: '#4a6fa5',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: 16,
  },
  emptyState: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    marginVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  sessionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  counselorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  sessionDate: {
    fontSize: 14,
    color: '#4a6fa5',
    fontWeight: '600',
  },
  sessionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
  },
  reasonLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  reasonText: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#ffeaea',
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#e74c3c',
    fontWeight: '600',
  },
  rescheduleButton: {
    flex: 1,
    backgroundColor: '#f0f7ff',
    padding: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: 'center',
  },
  rescheduleButtonText: {
    color: '#4a6fa5',
    fontWeight: '600',
  },
  viewButton: {
    flex: 1,
    backgroundColor: '#4a6fa5',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#f0f7ff',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#34495e',
  },
});

export default PendingScreen;