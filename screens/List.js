import React, { useState } from "react";
import { FlatList, Image, Dimensions } from "react-native";
import { Box, Text, Pressable } from "@gluestack-ui/themed";
import Separator from "../components/Separator";

const { width } = Dimensions.get("window");

const datas = [
  {
    id: 1,
    title: "Mahasiswa Baru Telkom University Surabaya 2025 Siap Ukir Prestasi",
    image: "https://cdn-1.timesmedia.co.id/images/2025/09/16/Telkom-University.jpg",
  },
  {
    id: 2,
    title: "Tel-U Makassar Gelar Sosialisasi Makassar Techno Park",
    image: "https://imagedelivery.net/H6_s_Eb_ylTWnSEV3HlmYQ/2c44fdcc-fbe2-41c5-ac3c-e31f014ffb00/public",
  },
  {
    id: 3,
    title: "Telkom | Telkom Luncurkan AI Center of Excellence untuk Percepat Adopsi AI di Indonesia",
    image: "https://www.telkom.co.id/minio/show/data/image_upload/news/1756567750763_original_Foto%201%20-%202025-08-30T222138.620.webp",
  },
  {
    id: 4,
    title: "Sambut Usia 58 Tahun, Telkom Kembali Gelar Digiland 2023",
    image: "https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1634025439/01h4n93xty0zdj7xta0db15vqr.jpg",
  },
];

const List = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handlePress = (item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const renderItem = ({ item }) => (
    <Pressable onPress={() => handlePress(item)}>
      <Box px={15} py={15} borderBottomWidth={1} borderBottomColor="#dddddd">
        <Image
          source={{ uri: item.image }}
          style={{ height: 200, width: "100%", borderRadius: 10, resizeMode: "cover" }}
        />
        <Text fontSize={16} fontWeight="bold" mt={2}>
          {item.title}
        </Text>
      </Box>
    </Pressable>
  );

  return (
    <Box flex={1} bg="#fff">
      <FlatList
        data={datas}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      />

      {/* Modal */}
      {modalVisible && selectedItem && (
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          zIndex={1000}
          bg="rgba(170,0,2,0.5)" // overlay merah transparan
          justifyContent="center"
          alignItems="center"
          p={15}
        >
          <Box
            bg="#fff" // konten modal putih
            borderRadius={15}
            p={25}
            width={width * 0.85}
            maxHeight="80%"
            shadowColor="#000"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.25}
            shadowRadius={4}
            elevation={5}
          >
            <Text fontSize={20} fontWeight="bold" color="#AA0002" textAlign="center" mb={15}>
              Artikel Dipilih
            </Text>

            <Image
              source={{ uri: selectedItem.image }}
              style={{ width: "100%", height: 180, borderRadius: 10, resizeMode: "cover" }}
            />

            <Separator height={10} />

            <Text fontSize={16} color="#333" textAlign="center" lineHeight={22}>
              {selectedItem.title}
            </Text>

            <Separator height={20} />

            <Pressable onPress={() => setModalVisible(false)} _pressed={{ opacity: 0.7 }}>
              <Box
                bg="#AA0002"
                py={12}
                px={20}
                borderRadius={8}
                justifyContent="center"
                alignItems="center"
              >
                <Text color="#fff" fontWeight="bold">
                  Close
                </Text>
              </Box>
            </Pressable>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default List;
