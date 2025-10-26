import React, { useState } from "react";
import { ScrollView, Image, Modal, Dimensions } from "react-native";
import { Box, Text, Pressable } from "@gluestack-ui/themed";
import Separator from "../components/Separator";

const { width } = Dimensions.get("window");

const Article = () => {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <Box flex={1} bg="#fff">
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Logo */}
        <Image
          source={{
            uri: "https://smb.telkomuniversity.ac.id/wp-content/uploads/2025/01/Banner-TUS.jpg",
          }}
          style={{
            height: 100,
            width: width - 30,
            resizeMode: "contain",
            marginVertical: 15,
            alignSelf: "center",
          }}
        />

        {/* Title */}
        <Box px={15} py={20} bg="#eeeeee">
          <Text fontSize={22} fontWeight="bold" color="#222">
            Telkom University Jakarta
          </Text>
        </Box>

        {/* Content */}
        <Box p={15}>
          <Image
            source={{
              uri: "https://smb.telkomuniversity.ac.id/wp-content/uploads/2023/07/Mahasiswa-Baru.jpg",
            }}
            style={{
              height: 220,
              width: "100%",
              borderRadius: 10,
              resizeMode: "cover",
            }}
          />

          <Separator height={10} />

          <Text fontSize={16} lineHeight={24}>
            <Text fontWeight="bold">Surabaya, September 2024</Text> - Telkom University saat ini membuka kampus di Jakarta. Dengan menggunakan kurikulum yang sama seperti kampus utama menjadikan Telkom University Jakarta memiliki kualitas yang terakreditasi Unggul dari BAN-PT. Lokasi Kampus Jakarta sendiri terbagi menjadi 3 (tiga) lokasi, yaitu:
          </Text>

          <Separator height={20} />

          {/* Tombol Share */}
          <Pressable onPress={() => setModalVisible(true)} _pressed={{ opacity: 0.7 }}>
            <Box
              bg="#AA0002"
              py={12}
              px={20}
              borderRadius={8}
              alignItems="center"
              justifyContent="center"
              my={5}
            >
              <Text color="#fff" fontWeight="bold">
                Share
              </Text>
            </Box>
          </Pressable>
        </Box>
      </ScrollView>

      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Box flex={1} bg="rgba(0,0,0,0.5)" justifyContent="center" alignItems="center">
          <Box
            bg="#fff"
            borderRadius={15}
            p={25}
            width={width * 0.85}
            shadowColor="#000"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.25}
            shadowRadius={4}
            elevation={5}
          >
            <Text fontSize={20} fontWeight="bold" color="#AA0002" textAlign="center" mb={15}>
              Share Article
            </Text>
            <Text fontSize={16} color="#333" textAlign="center" lineHeight={22}>
              Artikel "Telkom University Jakarta" siap untuk dibagikan!
            </Text>

            <Separator height={20} />

            <Pressable onPress={() => setModalVisible(false)} _pressed={{ opacity: 0.7 }}>
              <Box
                bg="#AA0002"
                py={12}
                px={20}
                borderRadius={8}
                alignItems="center"
                justifyContent="center"
              >
                <Text color="#fff" fontWeight="bold">
                  Close
                </Text>
              </Box>
            </Pressable>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Article;
