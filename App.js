import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import all screens
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import ReportUploadScreen from './screens/ReportUploadScreen';
import DailyRoutineScreen from './screens/DailyRoutineScreen';
import BPTrackingScreen from './screens/BPTrackingScreen';
import HomeScreen from './screens/HomeScreen';
import BookAppointmentScreen from './screens/BookAppointmentScreen';
import GetPrescriptionScreen from './screens/GetPrescriptionScreen';
import UploadExtraReportsScreen from './screens/UploadExtraReportsScreen';
import AccountScreen from './screens/AccountScreen';
import EmergencyContactsScreen from './screens/EmergencyContactsScreen';





const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        
        {/* First screen user sees */}
        <Stack.Screen name="Login" component={LoginScreen} />
        
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="ReportUpload" component={ReportUploadScreen} />
        <Stack.Screen name="DailyRoutine" component={DailyRoutineScreen} />
        <Stack.Screen name="BPTracking" component={BPTrackingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="BookAppointment" component={BookAppointmentScreen} />
        <Stack.Screen name="GetPrescription" component={GetPrescriptionScreen} />
        <Stack.Screen name="Account" component={AccountScreen} />
        <Stack.Screen name="UploadExtraReports" component={UploadExtraReportsScreen} />
        <Stack.Screen name="EmergencyContacts" component={EmergencyContactsScreen} />







      
      </Stack.Navigator>
    </NavigationContainer>
  );
}
