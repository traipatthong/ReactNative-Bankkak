import React from 'react';
import { View } from 'react-native';

export default function Ex02() {
  return (
    <View style={{ flex: 1, flexDirection: 'row' }}>
      <View style={{ width: '15%', backgroundColor: '#50E3C2' }} />
      <View style={{ flex: 1, backgroundColor: '#FFFFFF' }} />
    </View>
  );
}

