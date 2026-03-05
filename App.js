import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  Linking,
  ScrollView,
} from "react-native";
import axios from "axios";

const API_KEY = "54899060-8416772eac476493a290bd2a5";

export default function App() {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("towers");

  const [orientation, setOrientation] = useState("all");
  const [imageType, setImageType] = useState("photo");
  const [color, setColor] = useState("");
  const [order, setOrder] = useState("popular");
  const [editors, setEditors] = useState(false);

  const [showFilters, setShowFilters] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const [currentTab, setCurrentTab] = useState("gallery");
  const [favorites, setFavorites] = useState([]);

  const fetchImages = () => {
    let url = `https://pixabay.com/api/?key=${API_KEY}&q=${query}&per_page=20&image_type=${imageType}&order=${order}`;

    if (orientation !== "all") {
      url += `&orientation=${orientation}`;
    }
    if (color !== "") {
      url += `&colors=${color}`;
    }
    if (editors) {
      url += `&editors_choice=true`;
    }

    axios
      .get(url)
      .then((response) => {
        setImages(response.data.hits);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const toggleFavorite = (item) => {
    if (favorites.some((fav) => fav.id === item.id)) {
      setFavorites(favorites.filter((fav) => fav.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  const isFavorite = (item) => {
    return favorites.some((fav) => fav.id === item.id);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => setSelectedImage(item)}
    >
      <Image source={{ uri: item.webformatURL }} style={styles.image} />
      <View style={styles.overlay}>
        <Text style={styles.author}>{item.user}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderGalleryHeader = () => (
    <View>
      <TextInput
        style={styles.search}
        placeholder="Search images..."
        value={query}
        onChangeText={setQuery}
      />

      <TouchableOpacity style={styles.searchBtn} onPress={fetchImages}>
        <Text style={styles.searchText}>Search</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.filterToggle}
        onPress={() => setShowFilters(!showFilters)}
      >
        <Text style={styles.filterToggleText}>
          {showFilters ? "Hide Filters" : "Show Filters"}
        </Text>
      </TouchableOpacity>

      {showFilters && (
        <View style={styles.filtersView}>
          <Text style={styles.filterTitle}>Orientation</Text>
          <View style={styles.filters}>
            {["all", "horizontal", "vertical"].map((opt) => (
              <TouchableOpacity
                key={opt}
                style={[styles.filterBtn, orientation === opt && styles.filterBtnActive]}
                onPress={() => setOrientation(opt)}
              >
                <Text style={orientation === opt ? styles.filterTextActive : null}>
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.filterTitle}>Type</Text>
          <View style={styles.filters}>
            {["photo", "illustration", "vector"].map((opt) => (
              <TouchableOpacity
                key={opt}
                style={[styles.filterBtn, imageType === opt && styles.filterBtnActive]}
                onPress={() => setImageType(opt)}
              >
                <Text style={imageType === opt ? styles.filterTextActive : null}>
                  {opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.filterTitle}>Color</Text>
          <View style={styles.filters}>
            {["", "blue", "red", "green"].map((opt) => (
              <TouchableOpacity
                key={opt}
                style={[styles.filterBtn, color === opt && styles.filterBtnActive]}
                onPress={() => setColor(opt)}
              >
                <Text style={color === opt ? styles.filterTextActive : null}>
                  {opt === "" ? "Any" : opt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );

  const renderProfileHeader = () => (
    <View>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>
        <Text style={styles.profileName}>My Account</Text>
        <Text style={styles.profileStats}>Saved Items: {favorites.length}</Text>
      </View>
      <Text style={styles.sectionTitle}>My Favorites</Text>
    </View>
  );

  if (selectedImage) {
    return (
      <ScrollView style={styles.container}>
        <Image
          source={{ uri: selectedImage.largeImageURL }}
          style={styles.detailImage}
        />

        <View style={styles.detailInfo}>
          <Text style={styles.detailAuthor}>{selectedImage.user}</Text>

          <View style={styles.stats}>
            <Text style={styles.stat}>👁 {selectedImage.views}</Text>
            <Text style={styles.stat}>❤️ {selectedImage.likes}</Text>
            <Text style={styles.stat}>💬 {selectedImage.comments}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.favoriteBtn}
          onPress={() => toggleFavorite(selectedImage)}
        >
          <Text style={styles.favoriteText}>
            {isFavorite(selectedImage) ? "Remove from Favorites ⭐" : "Save to Favorites 🤍"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.downloadBtn}
          onPress={() => Linking.openURL(selectedImage.largeImageURL)}
        >
          <Text style={styles.downloadText}>Download</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => setSelectedImage(null)}
        >
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {currentTab === "gallery" ? "Image Gallery" : "User Profile"}
      </Text>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, currentTab === "gallery" && styles.activeTab]}
          onPress={() => setCurrentTab("gallery")}
        >
          <Text style={[styles.tabText, currentTab === "gallery" && styles.activeTabText]}>
            Gallery
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, currentTab === "profile" && styles.activeTab]}
          onPress={() => setCurrentTab("profile")}
        >
          <Text style={[styles.tabText, currentTab === "profile" && styles.activeTabText]}>
            Profile
          </Text>
        </TouchableOpacity>
      </View>

      {currentTab === "gallery" && (
        <FlatList
          ListHeaderComponent={renderGalleryHeader}
          data={images}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between" }}
        />
      )}

      {currentTab === "profile" && (
        <View style={styles.profileContainer}>
          {favorites.length === 0 ? (
            <View>
              {renderProfileHeader()}
              <Text style={styles.emptyText}>You haven't saved any images yet.</Text>
            </View>
          ) : (
            <FlatList
              ListHeaderComponent={renderProfileHeader}
              data={favorites}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderItem}
              numColumns={2}
              columnWrapperStyle={{ justifyContent: "space-between" }}
            />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 15,
    backgroundColor: "#f2f4f8",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#e5e7eb",
    padding: 4,
    borderRadius: 12,
    marginBottom: 15,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: "#fff",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabText: {
    fontWeight: "bold",
    color: "#6b7280",
  },
  activeTabText: {
    color: "#3b82f6",
  },
  search: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },
  searchBtn: {
    backgroundColor: "#3b82f6",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  searchText: {
    color: "#fff",
    fontWeight: "bold",
  },
  filterToggle: {
    backgroundColor: "#e5e7eb",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  filterToggleText: {
    fontWeight: "bold",
  },
  filtersView: {
    marginBottom: 10,
  },
  filterTitle: {
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 5,
    textTransform: "capitalize",
  },
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 5,
  },
  filterBtn: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    elevation: 1,
  },
  filterBtnActive: {
    backgroundColor: "#3b82f6",
  },
  filterTextActive: {
    color: "#fff",
  },
  card: {
    width: "48%",
    marginBottom: 15,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 180,
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 6,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  author: {
    color: "#fff",
    fontWeight: "bold",
  },
  detailImage: {
    width: "100%",
    height: 320,
    borderRadius: 14,
    marginBottom: 15,
  },
  detailInfo: {
    marginBottom: 20,
  },
  detailAuthor: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  stat: {
    fontSize: 16,
  },
  favoriteBtn: {
    backgroundColor: "#f59e0b",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  favoriteText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  downloadBtn: {
    backgroundColor: "#22c55e",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  downloadText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  backBtn: {
    backgroundColor: "#e5e7eb",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 40,
  },
  backText: {
    fontWeight: "bold",
  },
  profileContainer: {
    flex: 1,
  },
  profileHeader: {
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    marginBottom: 20,
    elevation: 2,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#cbd5e1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarText: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "bold",
  },
  profileName: {
    fontSize: 22,
    fontWeight: "bold",
  },
  profileStats: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  emptyText: {
    textAlign: "center",
    color: "#94a3b8",
    marginTop: 30,
    fontSize: 16,
  },
});