import { View, StyleSheet, Text, Image, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

export default function Home() {
    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={styles.main} contentContainerStyle={{ paddingBottom: 100 }}>
                <View style={styles.containerHeader}>
                    <View style={styles.containerImage}>
                        <Image
                            style={styles.profilePic}
                            source={{ uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }}
                        />
                        <View>
                            <Text style={styles.welcomeText}>Welcome!</Text>
                            <Text style={styles.userName}>Cleiton</Text>
                        </View>
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder="Search here..."
                        placeholderTextColor="#999"
                    />
                </View>

                <View style={styles.content}>
                    <View style={styles.textosHeader}>
                        <Text style={styles.titleSection}>Categories</Text>
                        <TouchableOpacity>
                            <Text style={styles.showAll}>Todos</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.containerGrid}>
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <TouchableOpacity key={item} style={styles.categoryCard}>
                                <View style={styles.iconCircle}>
                                    <MaterialCommunityIcons name="home-city" size={28} color="#fff" />
                                </View>
                                <Text style={styles.categoryLabel}>Categoria</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.titleSection}>Doutores</Text>

                    <View style={styles.doctorCard}>
                        <Image
                            style={styles.profilePic}
                            source={{ uri: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png" }}
                        />
                        <View>
                            <Text style={styles.doctorName}>dr. Olivia Wilson</Text>
                            <Text style={styles.doctorSub}>Consultant - Physiotherapy</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>


            <View style={styles.tabBar}>
                <TouchableOpacity style={styles.tabItem}>
                    <MaterialCommunityIcons name="home-outline" size={28} color="#fff" />
                    <Text style={styles.tabText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.tabItem}>
                    <FontAwesome5 name="home-outline" size={24} color="#fff" />
                    <Text style={styles.tabText}>Doutor</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.tabItem}>
                    <MaterialCommunityIcons name="home-outline" size={28} color="#fff" />
                    <Text style={styles.tabText}>Aasdasd</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.tabItem}>
                    <MaterialCommunityIcons name="home-outline" size={28} color="#fff" />
                    <Text style={styles.tabText}>Perfil</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    main: { flex: 1, backgroundColor: "#F8F9FE" },
    containerHeader: {
        backgroundColor: "#098d14",
        paddingBottom: 25,
        paddingTop: 40,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    containerImage: {
        flexDirection: "row",
        paddingHorizontal: 20,
        alignItems: 'center',
        marginBottom: 20
    },
    profilePic: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 12
    },
    welcomeText: {
        fontSize: 16,
        color: "#EEE"
    },
    userName: {
        fontSize: 20,
        color: "#fff",
        fontWeight: "bold"
    },
    input: {
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 15,
        marginHorizontal: 20,
        elevation: 5
    },
    content: {
        padding: 20
    },
    textosHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center',
        marginBottom: 15
    },
    titleSection: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333"
    },
    showAll: { 
        color: "#098d14",
         fontWeight: "bold"
         },

    containerGrid: { 
        flexDirection: "row",
         flexWrap: "wrap",
          justifyContent: "space-between",
           marginBottom: 20 },
    categoryCard: { width: '30%',
         backgroundColor: "#fff",
          padding: 15,
           borderRadius: 20,
            alignItems: "center",
             marginBottom: 15,
              elevation: 3 },
    iconCircle: { 
        width: 50,
         height: 50,
          backgroundColor: '#098d14',
           borderRadius: 25,
            justifyContent: 'center',
             alignItems: 'center' },
    categoryLabel: { 
        fontSize: 12, color: "#666", marginTop: 8 },

    doctorCard: { flexDirection: 'row', backgroundColor: '#fff', padding: 15, borderRadius: 20, marginTop: 10, alignItems: 'center', elevation: 2 },
    doctorName: { fontWeight: 'bold', fontSize: 16 },
    doctorSub: { color: '#888', fontSize: 13 },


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
