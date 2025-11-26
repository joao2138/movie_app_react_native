import { useApiHandler } from "@/src/api/apiHandler/useApiHandler";
import { Api } from "@/src/api/apiProvider/api.Ky";
import { Movie } from "@/src/api/movieResponsetypes";
import HighlightList from "@/src/components/homeScreen/HighlightList";
import LoadingIndicator from "@/src/components/ListView/LoadingIndicator";
import Spacer from "@/src/components/spacer/spacer";
import { Picker } from "@react-native-picker/picker";
import { useEffect, useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const GENRES = [
    "todos",
    "suspense",
    "terror",
    "ação",
    "ficção científica",
    "aventura",
    "mistério",
    "romance",
    "drama",
    "histórico",
    "esportes",
    "comédia",
    "fantasia",
  ];

  const [selectedGenre, setGenre] = useState(GENRES[0]);

  const { isLoading, onSuccess } = useApiHandler({
    apiFN: async () => await Api("api/movie/destaques").json<Movie[]>(),
  });

  useEffect(() => {
    onSuccess((moviesResponse) => {
      setMovies(moviesResponse);
    });
  }, []);

  const filteredGenres = movies.filter((item) => {
    if (selectedGenre === "todos") return true;

    return item.genres.includes(selectedGenre);
  });

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingIndicator />
        <Text>Carregando filmes...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.highlightSection}>
        <Text style={styles.sectionTitle}>Filmes em Destaque</Text>
        <HighlightList movies={movies.slice(0, 6)} />

        <Spacer size={20} />

        <Text style={styles.sectionTitle}>Filtre por gêneros</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedGenre}
            style={styles.picker}
            onValueChange={(itemValue, itemIndex) => setGenre(itemValue)}
          >
            {GENRES.map((genre) => (
              <Picker.Item key={genre} label={genre} value={genre} />
            ))}
          </Picker>
        </View>

        <HighlightList movies={filteredGenres.slice(0, 6).reverse()} />
      </View>

      <View style={styles.mainContent}>
        <Text style={styles.sectionTitle}>Mais para Assistir</Text>
        <Text style={styles.placeholderText}>
          Use a busca para pesquisar por mais filmes
        </Text>
        <Spacer height={20} />
        <Text style={styles.sectionTitle}>Favoritos</Text>
        <Text style={styles.placeholderText}>
          Você também pode favoritar filmes para encontra-los mais tarde
        </Text>
        <Spacer height={20} />
        <Text style={styles.sectionTitle}>Perfil</Text>
        <Text style={styles.placeholderText}>
          Acesse seu perfil clicando no icone de avatar no topo
        </Text>
        <Spacer height={100} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#555",
    paddingHorizontal: 15,
    marginBottom: 5,
  },
  highlightSection: {
    paddingVertical: 15,
  },
  mainContent: {
    paddingVertical: 20,
  },
  placeholderText: {
    color: "#888",
    fontSize: 16,
    paddingHorizontal: 15,
  },
  picker: {
    height: 50,
    width: "100%",
    color: "#333",
    ...Platform.select({
      web: {
        outlineWidth: 0,
        outlineColor: "transparent",
        ":focus": {
          boxShadow: "0 0 0 3px rgba(0, 123, 255, 0.5)",
        },
        borderWidth: 0,
        paddingHorizontal: 4,
      },
    }),
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 15,
    margin: 0,
    padding: 0,
    marginHorizontal: 15,
    overflow: "hidden",
  },
});
