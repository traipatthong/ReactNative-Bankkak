import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Ex13() {
  return (
    <View style={styles.container}>
      <View style={styles.colorStripContainer}>
        <View style={styles.box1} />
        <View style={styles.box2} />
        <View style={styles.box3} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',    
    alignItems: 'center',         
  },
  colorStripContainer: {
    flexDirection: 'row',
    width: '100%', 
    justifyContent: 'space-between',  
  },
  box1: {
    width: 100, 
    height: 100, 
    backgroundColor: '#50E3C2'
  },
  box2: {
    width: 100, 
    height: 100, 
    backgroundColor: '#4A90E2'
  },
  box3: {
    width: 100, 
    height: 100, 
    backgroundColor: '#9013FE'
  },
});