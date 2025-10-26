import React, { useState, useRef } from "react";
import { StatusBar, Animated, Dimensions } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Box } from "@gluestack-ui/themed";
import Header from "./components/Header";
import Button from "./components/Button";
import Separator from "./components/Separator";
import List from "./screens/List";
import Article from "./screens/Article";

const { width } = Dimensions.get("window");

export default function App() {
  const [page, setPage] = useState("list");
  const [drawerVisible, setDrawerVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-width * 0.7)).current;

  const openDrawer = () => {
    setDrawerVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: -width * 0.7,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setDrawerVisible(false));
  };

  const changePage = (pageName) => {
    setPage(pageName);
    closeDrawer();
  };

  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor="#AA0002" barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <Box flex={1} bg="#fff">
          <Header onMenuPress={openDrawer} />

          <Box flex={1}>
            {page === "list" ? <List /> : <Article />}
          </Box>

          {drawerVisible && (
            <Animated.View
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: width * 0.7,
                transform: [{ translateX: slideAnim }],
                zIndex: 10,
              }}
            >
              <Box
                flex={1}
                bg="#AA0002" // drawer merah solid
                p="30px"
                borderTopRightRadius="16px"
                borderBottomRightRadius="16px"
                shadowColor="#000"
                shadowOpacity={0.3}
                shadowRadius={6}
                elevation={10}
              >
                <Button text="List" onPress={() => changePage("list")} />
                <Separator height={20} />
                <Button text="Article" onPress={() => changePage("article")} />
                <Separator height={20} />
                <Button text="Close" onPress={closeDrawer} />
              </Box>
            </Animated.View>
          )}
        </Box>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
