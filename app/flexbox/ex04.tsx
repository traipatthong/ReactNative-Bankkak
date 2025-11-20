import React from 'react';
import { View } from 'react-native';

export default function Ex04() {
  return (
    <View style={{ flex: 1 }}>

      {/* แถบด้านซ้ายตามภาพ */}
      <View style={{ width: '30%' }}>
        <View style={{ height: 100, backgroundColor: '#50E3C2' }} />
        <View style={{ height: 100, backgroundColor: '#4A90E2' }} />
        <View style={{ height: 100, backgroundColor: '#9013FE' }} />
      </View>

      {/* พื้นหลังขาวส่วนที่เหลือ (อัตโนมัติ) */}
      
    </View>
  );
}
