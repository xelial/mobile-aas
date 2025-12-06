import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const CompletedScreen = () => {
  const completedSessions = [
    {
      id: '1',
      counselor: 'Dr. Sarah Wilson',
      date: '2024-01-05',
      time: '10:00 AM',
      duration: '60 minutes',
      topic: 'Academic Performance Improvement',
      rating: 5,
      feedback: 'Very helpful session. Got good advice for time management.',
    },
    {
      id: '2',
      counselor: 'Prof. Michael Chen',
      date: '2023-12-20',
      time: '2:00 PM',
      duration: '45 minutes',
      topic: 'Career Path Discussion',
      rating: 4,
      feedback: 'Good insights about career options in tech industry.',
    },
    {
      id: '3',
      counselor: 'Ms. Lisa Park',
      date: '2023-12-10',
      time: '11:30 AM',
      duration: '90 minutes',
      topic: 'Stress Management Techniques',
      rating: 5,
      feedback: 'Learned effective relaxation techniques.',
    },
  ];

  const renderStars = (rating: number) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Completed Sessions</Text>
          <Text style={styles.subtitle}>Your counseling history</Text>
        </View>

        <View style={styles.content}>
          {completedSessions.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>✅</Text>
              <Text style={styles.emptyStateTitle}>No Completed Sessions</Text>
              <Text style={styles.emptyStateText}>
                You havent completed any counseling sessions yet.
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryTitle}>Session Summary</Text>
                <View style={styles.summaryStats}>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{completedSessions.length}</Text>
                    <Text style={styles.statLabel}>Total Sessions</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>
                      {completedSessions.reduce((acc, session) => acc + session.rating, 0) / completedSessions.length}
                    </Text>
                    <Text style={styles.statLabel}>Avg Rating</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>
                      {Math.max(...completedSessions.map(s => s.rating))}
                    </Text>
                    <Text style={styles.statLabel}>Max Rating</Text>
                  </View>
                </View>
              </View>

              {completedSessions.map((session) => (
                <View key={session.id} style={styles.sessionCard}>
                  <View style={styles.sessionHeader}>
                    <View>
                      <Text style={styles.counselorName}>{session.counselor}</Text>
                      <Text style={styles.sessionTopic}>{session.topic}</Text>
                    </View>
                    <View style={styles.ratingContainer}>
                      <Text style={styles.ratingStars}>
                        {renderStars(session.rating)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.sessionDetails}>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Date</Text>
                      <Text style={styles.detailValue}>{session.date}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Time</Text>
                      <Text style={styles.detailValue}>{session.time}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Text style={styles.detailLabel}>Duration</Text>
                      <Text style={styles.detailValue}>{session.duration}</Text>
                    </View>
                  </View>

                  <View style={styles.feedbackSection}>
                    <Text style={styles.feedbackLabel}>Your Feedback:</Text>
                    <Text style={styles.feedbackText}>{session.feedback}</Text>
                  </View>

                  <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.rebookButton}>
                      <Text style={styles.rebookButtonText}>Book Again</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.detailsButton}>
                      <Text style={styles.detailsButtonText}>View Notes</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </>
          )}

          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>Tips for Effective Counseling</Text>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>💡</Text>
              <Text style={styles.tipText}>Be open and honest during sessions</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>💡</Text>
              <Text style={styles.tipText}>Prepare questions beforehand</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>💡</Text>
              <Text style={styles.tipText}>Follow up on agreed action plans</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>💡</Text>
              <Text style={styles.tipText}>Provide honest feedback to help improve services</Text>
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
  summaryCard: {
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
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4a6fa5',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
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
  sessionTopic: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  ratingContainer: {
    backgroundColor: '#fff9e6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingStars: {
    fontSize: 16,
    color: '#ffc107',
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
    flex: 1,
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
  feedbackSection: {
    marginBottom: 16,
  },
  feedbackLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rebookButton: {
    flex: 1,
    backgroundColor: '#4a6fa5',
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
  },
  rebookButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  detailsButton: {
    flex: 1,
    backgroundColor: '#f0f7ff',
    padding: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: 'center',
  },
  detailsButtonText: {
    color: '#4a6fa5',
    fontWeight: '600',
  },
  tipsCard: {
    backgroundColor: '#f0f7ff',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  tipIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#34495e',
    flex: 1,
  },
});

export default CompletedScreen;