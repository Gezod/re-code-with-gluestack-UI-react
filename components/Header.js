import React from "react";
import { Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Box, Pressable } from "@gluestack-ui/themed";

const Header = ({ onMenuPress }) => {
  const ICON_SIZE = 22; 
  const ICON_SPACING = 16; 
  const PADDING_TOP = ICON_SIZE / 2 + 4;
  const insets = useSafeAreaInsets();

  const icons = [
    require("../assets/facebook.png"),
    require("../assets/youtube.png"),
    require("../assets/twitter.png"),
    require("../assets/search.png"),
  ];

  return (
    <Box
      style={{
        backgroundColor: "#AA0002",
        paddingHorizontal: 10,
        paddingTop: PADDING_TOP,
        paddingBottom: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Menu button */}
      <Pressable
        onPress={onMenuPress}
        p={8}
        borderRadius={4}
        _pressed={{ backgroundColor: "#AA0002" }} // tetap merah saat ditekan
      >
        <Image
          source={require("../assets/menu.png")}
          style={{ width: ICON_SIZE, height: ICON_SIZE, tintColor: "#fff" }}
        />
      </Pressable>

      {/* Ikon sosial */}
      <Box style={{ flexDirection: "row", alignItems: "center" }}>
        {icons.map((src, idx) => (
          <Pressable
            key={idx}
            p={6}
            borderRadius={4}
            _pressed={{ opacity: 0.7 }}
            style={{ marginRight: idx < icons.length - 1 ? ICON_SPACING : 0 }}
          >
            <Image
              source={src}
              style={{
                width: ICON_SIZE,
                height: ICON_SIZE,
                tintColor: "#fff",
                resizeMode: "contain",
              }}
            />
          </Pressable>
        ))}
      </Box>
    </Box>
  );
};

export default Header;
