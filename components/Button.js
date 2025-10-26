import React from "react";
import { Text } from "react-native";
import { Box, Pressable } from "@gluestack-ui/themed";

export default function Button({ text, onPress }) {
  return (
    <Pressable onPress={onPress} _pressed={{ opacity: 0.9 }}>
      <Box
        bg="#AA0002" // warna merah
        py={12}
        px={20}
        borderRadius={8}
        my={5}
        justifyContent="center"
        alignItems="center"
      >
        <Text style={{ color: "#fff", fontWeight: "bold", textAlign: "center" }}>
          {text}
        </Text>
      </Box>
    </Pressable>
  );
}
