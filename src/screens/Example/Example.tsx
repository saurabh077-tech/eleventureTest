import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TextInput,
  Button,
  Image,
} from "react-native";

import { useGetUsersMutation } from "@/services/modules/login";
import { RootScreenProps } from "@/navigation/types";
import { Paths } from "@/navigation/paths";

const Example = ({ navigation }: RootScreenProps) => {
  const [userid, setUserid] = useState("");
  const [password, setPassword] = useState("");

  const [getUsersTrigger, { isLoading }] = useGetUsersMutation();

  const onPress = async () => {
    console.log("BUTTON PRESSED");

    try {
      const res = await getUsersTrigger({
        userid,
        password,
      }).unwrap(); // ✅ already JSON

      console.log("API RESPONSE:", res);

      if (res?.status === true) {
        navigation.navigate(Paths.OtpScreen, res);
      } else {
        console.log("Login failed:", res?.message);
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView>
        {/* Email */}
        <Image source={require("@/assets/Screenshot.png")} style={styles.banner} />
        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={userid}
          onChangeText={setUserid}
          style={styles.input}
        />

        {/* Password */}
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />

        {/* Sign In */}
        <Button
          title={isLoading ? "Signing In..." : "Sign In"}
          onPress={onPress}
          disabled={isLoading}
        />

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.orText}>or continue with</Text>
          <View style={styles.divider} />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Example;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    backgroundColor: "#fff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D3D3D3",
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    color:"#000"
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#D3D3D3",
  },
  orText: {
    marginHorizontal: 10,
    color: "gray",
  },
   banner: {
    width:"90%",
    resizeMode:"contain",
    height: 160,
    marginHorizontal: 16,
    borderRadius: 12,
  }
});
