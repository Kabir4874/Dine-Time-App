import { useRouter } from "expo-router";
import { Formik } from "formik";
import {
  Image,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../assets/Colors";
import logo from "../../assets/images/dinetimelogo.png";
import entryImage from "../../assets/images/Frame.png";
import validationSchema from "../../utils/authSchema";

const Signup = () => {
  const router = useRouter();
  const handleSignup = () => {};
  return (
    <SafeAreaView className={`bg-secondary`}>
      <StatusBar
        barStyle={"light-content"}
        backgroundColor={Colors.SECONDARY}
      />
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 flex justify-center items-center">
          <Image source={logo} style={{ width: 300, height: 200 }} />
          <Text className="text-lg text-center text-white font-bold mb-10 -mt-8">
            Let&apos;s get you started
          </Text>
          <View className="w-5/6">
            <Formik
              initialValues={{ email: "", password: "" }}
              validationSchema={validationSchema}
              onSubmit={handleSignup}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <View className="w-full">
                  <Text className="text-primary mt-4 mb-2">Email</Text>
                  <TextInput
                    onChangeText={handleChange("email")}
                    onBlur={handleBlur("email")}
                    value={values.email}
                    keyboardType="email-address"
                    className="h-10 border border-white text-white rounded px-2"
                  />
                  {touched.email && errors.email && (
                    <Text className="text-red-500 text-xs mb-2 mt-1">
                      {errors.email}
                    </Text>
                  )}
                  <Text className="text-primary mt-4 mb-2">Password</Text>
                  <TextInput
                    onChangeText={handleChange("password")}
                    onBlur={handleBlur("password")}
                    value={values.password}
                    secureTextEntry
                    className="h-10 border border-white text-white rounded px-2"
                  />
                  {touched.password && errors.password && (
                    <Text className="text-red-500 text-xs mb-2 mt-1">
                      {errors.password}
                    </Text>
                  )}
                  <TouchableOpacity
                    onPress={handleSubmit}
                    className="p-2 mt-4 bg-primary text-black rounded-lg"
                  >
                    <Text className="text-lg font-semibold text-center">
                      Sign Up
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
            <View className="mt-4 flex justify-center items-center">
              <TouchableOpacity
                onPress={() => router.push("/signin")}
                className="flex flex-row gap-1 items-center justify-center"
              >
                <Text className="text-white font-semibold">
                  Already a User?{" "}
                </Text>
                <Text className="text-center font-semibold my-4 underline text-primary">
                  Sign In
                </Text>
              </TouchableOpacity>
              <Text className="text-center text-lg font-semibold my-4 text-white">
                <View className="border-b-2 border-primary p-2 mb-4 w-24" /> or{" "}
                <View className="border-b-2 border-primary p-2 mb-4 w-24" />
              </Text>
              <TouchableOpacity
                onPress={() => router.push("/home")}
                className="flex flex-row gap-1 items-center justify-center"
              >
                <Text className="text-white font-semibold">Be a </Text>
                <Text className="text-center font-semibold my-4 underline text-primary">
                  Guest User
                </Text>
              </TouchableOpacity>
            </View>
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
};

export default Signup;
