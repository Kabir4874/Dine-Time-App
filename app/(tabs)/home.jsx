import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../assets/Colors";
import logo from "../../assets/images/dinetimelogo.png";

const Home = () => {
  return (
    <SafeAreaView style={{ backgroundColor: Colors.SECONDARY }}>
      <View className="flex items-center">
        <View className="bg-shade w-11/12 rounded-lg shadow-lg flex flex-row justify-between items-center p-2">
          <View className="flex flex-row">
            <Text className={`h-10 pt-3 text-white`}>Welcome to </Text>
            <Image resizeMode="cover" className="w-20 h-12" source={logo} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Home;
