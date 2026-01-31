import { useGetdashboardMutation } from "@/services/modules/Home";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  FlatList,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { storage } from "@/App";


const { width } = Dimensions.get("window");

const Home = () => {
  const navigation = useNavigation<any>();

  const [getDashboard, { isLoading }] = useGetdashboardMutation();
  const [user, setUser] = useState<any>(null);
  const [dashboard, setDashboard] = useState<any>(null);

  const getdata = async () => {
    try {
      const res = await getDashboard({}).unwrap();
      console.log("API RESPONSE:", res);

      if (res?.status) {
        setUser(res.user);
        setDashboard(res.dashboard);
      }
    } catch (error) {
      console.error("Dashboard error:", error);
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  const handleSignOut = () => {
    // remove token
    storage.delete("token");
    storage.delete("user");

    // reset navigation
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  if (isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#59036A" />
        <Text style={{ marginTop: 10 }}>Loading dashboard...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* USER CARD */}
      <View style={styles.card}>
        <Text style={styles.userText}>User ID: {user?.userid}</Text>
        <Text style={styles.userText}>Name: {user?.name}</Text>
        <Text style={styles.userText}>Mobile: {user?.mobile}</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleSignOut}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      {/* CAROUSEL */}
      <FlatList
        data={dashboard?.carousel || []}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        style={styles.carousel}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.banner} />
        )}
      />

      {/* STUDENTS */}
      <View style={[styles.card,{backgroundColor:dashboard?.color?.dynamic_color ?? 0}]}>
        <Text style={styles.sectionTitle}>Students</Text>

        <View style={[styles.row,]}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>
              {dashboard?.student?.Boy ?? 0}
            </Text>
            <Text style={styles.statLabel}>Boys</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statValue}>
              {dashboard?.student?.Girl ?? 0}
            </Text>
            <Text style={styles.statLabel}>Girls</Text>
          </View>
        </View>
      </View>

      {/* FEES */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Fees Summary</Text>

        <View style={styles.amountRow}>
          <Text>Total</Text>
          <Text>₹ {dashboard?.amount?.Total ?? 0}</Text>
        </View>

        <View style={styles.amountRow}>
          <Text>Paid</Text>
          <Text style={{ color: "green" }}>
            ₹ {dashboard?.amount?.Paid ?? 0}
          </Text>
        </View>

        <View style={styles.amountRow}>
          <Text>Due</Text>
          <Text style={{ color: "red" }}>
            ₹ {dashboard?.amount?.due ?? 0}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    margin: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },

  userText: {
    color: "#000",
    marginTop: 4,
  },

  logoutBtn: {
    marginTop: 16,
    backgroundColor: "#59036A",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontWeight: "600",
  },

  carousel: {
    marginVertical: 10,
  },

  banner: {
    width: width - 32,
    height: 160,
    marginHorizontal: 16,
    borderRadius: 12,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statBox: {
    width: "48%",
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
  },

  statValue: {
    fontSize: 22,
    fontWeight: "bold",
  },

  statLabel: {
    marginTop: 6,
    color: "#666",
  },

  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
});
