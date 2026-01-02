import { useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../assets/Colors";
import logo from "../assets/images/dinetimelogo.png";
import entryImage from "../assets/images/Frame.png";

export default function Index() {
  const router = useRouter();
  return (
    <SafeAreaView className={`bg-secondary`}>
      <StatusBar
        barStyle={"light-content"}
        backgroundColor={Colors.SECONDARY}
      />
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 flex justify-center items-center">
          <Image source={logo} style={{ width: 300, height: 300 }} />
          <View className="w-3/4">
            <TouchableOpacity
              onPress={() => router.push("/signup")}
              className="p-2 m-2 bg-primary text-black rounded-lg"
            >
              <Text className="text-lg font-semibold text-center">Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push("/home")}
              className="p-2 m-2 border border-primary text-black rounded-lg max-w-fit"
            >
              <Text className="text-lg font-semibold text-primary text-center">
                Guest User
              </Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text className="text-center text-lg font-semibold my-4 text-white">
              <View className="border-b-2 border-primary p-2 mb-4 w-24" /> or{" "}
              <View className="border-b-2 border-primary p-2 mb-4 w-24" />
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/signin")}
              className="flex flex-row gap-1 items-center justify-center"
            >
              <Text className="text-white font-semibold">Already a User? </Text>
              <Text className="text-center font-semibold my-4 underline text-primary">
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View className="flex-1">
          <Image
            source={entryImage}
            className="w-full h-full"
            resizeMode="contain"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
