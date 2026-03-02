import { View, Text, StyleSheet, Image, TextInput, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function TravelScreen() {
  const categories = [
    { id: 1, name: 'sadsdas', icon: 'home-city' },
    { id: 2, name: 'sadasd', icon: 'home-city' },
    { id: 3, name: 'asdasd', icon: 'home-city' },
    { id: 4, name: 'asdsad', icon: 'home-city' },
    { id: 5, name: 'asdasd', icon: 'home-city' },
    { id: 6, name: 'asdsss', icon: 'home-city' },
    { id: 7, name: 'asdsd', icon: 'home-city' },
    { id: 8, name: 'asdasda', icon: 'home-city' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <View style={styles.searchRow}>
            <View style={styles.searchBar}>
              <TextInput placeholder="sadjksdkjaskd" style={styles.searchInput} />
              <MaterialCommunityIcons name="magnify" size={20} color="#999" />
            </View>
          </View>
          
          <View style={styles.profileRow}>
            <View style={styles.userInfo}>
              <Image 
                source={{ uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }} 
                style={styles.profilePic} 
              />
              <View>
                <Text style={styles.welcomeText}>Welcome!</Text>
                <Text style={styles.userName}>Cleiton</Text>
              </View>
            </View>
          </View>
        </View>


        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categoria</Text>
            <MaterialCommunityIcons name="menu" size={28} color="#098d14" />
          </View>


          <View style={styles.categoryGrid}>
            {categories.map((item) => (
              <View key={item.id} style={styles.categoryItem}>
                <TouchableOpacity style={styles.iconCircle}>
                  <MaterialCommunityIcons name={item.icon} size={30} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.categoryName}>{item.name}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Psdasdas</Text>
            <MaterialCommunityIcons name="menu" size={28} color="#098d14" />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            <Image source={{ uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }} style={styles.destImage} />
            <Image source={{ uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }} style={styles.destImage} />
            <Image source={{ uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }} style={styles.destImage} />
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ajhdajsdjash</Text>
          <View style={styles.recommendedRow}>
             <Image source={{ uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }} style={styles.recImage} />
             <Image source={{ uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }} style={styles.recImage} />
          </View>
        </View>
         <View style={styles.tabBar}>
                        <TouchableOpacity style={styles.tabItem}>
                            <MaterialCommunityIcons name="home-outline" size={28} color="#fff" />
                            <Text style={styles.tabText}>Home</Text>
                        </TouchableOpacity>
        
                        <TouchableOpacity style={styles.tabItem}>
                            <FontAwesome5 name="stethoscope" size={24} color="#fff" />
                            <Text style={styles.tabText}>Doutor</Text>
                        </TouchableOpacity>
        
                        <TouchableOpacity style={styles.tabItem}>
                            <MaterialCommunityIcons name="calendar-month-outline" size={28} color="#fff" />
                            <Text style={styles.tabText}>Aasdasd</Text>
                        </TouchableOpacity>
        
                        <TouchableOpacity style={styles.tabItem}>
                            <MaterialCommunityIcons name="account-circle-outline" size={28} color="#fff" />
                            <Text style={styles.tabText}>Perfil</Text>
                        </TouchableOpacity>
                    </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#098d14',
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 0,
  },
  searchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  logoWrapper: { marginRight: 15 },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    alignItems: 'center',
    height: 45,
  },
  searchInput: { flex: 1 },
  profileRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  profilePic: { width: 50, height: 50, borderRadius: 25, marginRight: 12, borderWidth: 2, borderColor: '#fff' },
  welcomeText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  userName: { color: '#E0E0E0', fontSize: 14 },
  bellButton: { backgroundColor: '#fff', padding: 8, borderRadius: 20 },

  section: { padding: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap', 
    justifyContent: 'flex-start',
  },
  categoryItem: {
    width: '25%', 
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#098d14',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  categoryName: { fontSize: 12, color: '#444' },

  horizontalScroll: { flexDirection: 'row' },
  destImage: { width: 130, height: 130, borderRadius: 20, marginRight: 15 },
  recommendedRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  recImage: { width: '48%', height: 150, borderRadius: 20 },
   tabBar: {
        position: 'absolute',
        bottom: 0,
        flexDirection: 'row',
        backgroundColor: '#098d14',
        width: '100%',
        height: 85,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingBottom: 15,
        elevation: 10,
    },
    tabItem: { alignItems: 'center', justifyContent: 'center' },
    tabText: { color: '#fff', fontSize: 11, marginTop: 4 }
});
