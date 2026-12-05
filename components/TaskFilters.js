
import { ScrollView, Pressable, Text, StyleSheet } from "react-native";

const filters = ["All Tasks", "Pending", "Completed", "In Progress"];

export default function TaskFilters({ selectedFilter, setSelectedFilter }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.filterList}
    >
      {filters.map((filter) => (
        <Pressable
          key={filter}
          style={[
            styles.filterButton,
            selectedFilter === filter && styles.selectedFilter,
          ]}
          onPress={() => setSelectedFilter(filter)}
        >
          <Text
            style={[
              styles.filterText,
              selectedFilter === filter && styles.selectedFilterText,
            ]}
          >
            {filter}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  filterList: {
    gap: 9,
    marginBottom: 28,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0EDF3",
  },
  selectedFilter: {
    backgroundColor: "#E3CBFE",
    borderColor: "#E3CBFE",
  },
  filterText: {
    fontSize: 12,
    color: "#555555",
    fontWeight: "500",
  },
  selectedFilterText: {
    color: "#000000",
    fontWeight: "bold",
  },
});
