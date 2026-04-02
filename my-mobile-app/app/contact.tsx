import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  Image, 
  ImageBackground, 
  TouchableOpacity, 
  SafeAreaView, 
  Alert,
  StyleSheet,
  Dimensions
} from "react-native";
import axios from "axios";
import { Mail, Phone, MapPin } from "lucide-react-native";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";

const BACKEND_URL = "http://192.168.8.100:3000/api";

export default function ContactScreen() {
  const [adminDetails, setAdminDetails] = useState<any>({});

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/contact/get`);
        if (res.data?.data) setAdminDetails(res.data.data);
      } catch (err) {
        console.error("Fetch Admin Error:", err);
      }
    };
    fetchAdmin();
  }, []);

  return (
    // මුළු Screen එකම flex: 1 විය යුතුයි
    <SafeAreaView style={styles.mainContainer}>
      <Header />
      {/* Scrollable Content */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        <ImageBackground 
          source={{ uri: 'https://images.pexels.com/photos/2108845/pexels-photo-2108845.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' }}
          style={{ height: 300, justifyContent: 'center', alignItems: 'center' }}
        >
          <View style={styles.overlay} />
          <Text style={styles.heroText}>Contact Us</Text>
        </ImageBackground>

        <View style={{ padding: 25 }}>
          <Text style={styles.heading}>Let's Start a {"\n"}<Text style={{ color: '#f97316' }}>Conversation</Text></Text>
          
          <View style={styles.infoCard}>
             <Text style={styles.infoText}>📞 {adminDetails.phone || "078 831 6997"}</Text>
             <Text style={styles.infoText}>📍 {adminDetails.address || "Monaragala, Sri Lanka"}</Text>
             <Text style={styles.infoText}>✉️ {adminDetails.email || "travelmate@gmail.com"}</Text>
          </View>

          <View style={styles.imageContainer}>
             <Image source={require("../assets/contact.jpg")} style={styles.circularImage} />
          </View>
        </View>

        <Footer />
      </ScrollView>

      {/* --- Floating Components (සැමවිටම ScrollView එකට පිටින්) --- */}
      
      {/* 1. TEST BUTTON - පරීක්ෂාවට පමණි */}
      <View style={styles.testBtnWrapper}>
          <TouchableOpacity 
            style={styles.redBtn}
            onPress={() => Alert.alert("Working", "Layout is stable!")}
          >
            <Text style={{ color: 'white', fontWeight: 'bold' }}>TEST</Text>
          </TouchableOpacity>
      </View>

      {/* 2. CONTACT FORM */}
      <ContactForm />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1, 
    backgroundColor: 'white',
    position: 'relative', // absolute දේවල් පාලනය කිරීමට
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  heroText: { color: 'white', fontSize: 40, fontWeight: '900' },
  heading: { fontSize: 32, fontWeight: 'bold', color: '#111827' },
  infoCard: { backgroundColor: '#fff7ed', padding: 25, borderRadius: 30, marginTop: 20 },
  infoText: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  imageContainer: { alignItems: 'center', marginTop: 30 },
  circularImage: { width: 250, height: 250, borderRadius: 125, borderWidth: 5, borderColor: '#eee' },
  
  // Floating Button එක අතුරුදහන් වීම වැළැක්වීමට මෙම styles බලන්න
  testBtnWrapper: {
    position: 'absolute',
    bottom: 120, // ContactForm එකට උඩින් තැබීමට
    right: 20,
    zIndex: 9999, // ඉතා ඉහළ අගයක්
    elevation: 20, // Android සඳහා
  },
  redBtn: {
    backgroundColor: 'red',
    padding: 15,
    borderRadius: 50,
    minWidth: 60,
    alignItems: 'center',
  }
});