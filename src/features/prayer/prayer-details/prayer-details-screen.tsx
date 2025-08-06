import { FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";

import { COLORS } from "../../../shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../shared/assets/styles/typography.ts";
import { Button } from "../../../shared/ui/buttons/button/ui/button.tsx";
import { formatDate } from "../../../shared/utils/format-date.ts";
import SubscribeButton from "../../../widgets/subscribe-button/ui/subscribe-button.tsx";
import { useGetPrayerByIdQuery } from "../api/api.ts";

type Props = {
  prayerId: number;
};
const PrayerDetailsScreen = ({ prayerId }: Props) => {
  const { data } = useGetPrayerByIdQuery(prayerId);
  const gridData = data
    ? [
        { id: 1, value: formatDate(data.createdAt), label: "Date" },
        { id: 2, value: data.completesCount, label: "Total prayers" },
        { id: 3, value: data.otherPrayCount, label: "Other prayers" },
        { id: 4, value: data.myPrayCount, label: "My prayers" },
      ]
    : [];
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.gridContainer}>
        <FlatList
          data={gridData}
          renderItem={({ item }) => (
            <View style={styles.block}>
              <Text style={TYPOGRAPHY.Headline3_Regular_18pt}>
                {item.label}
              </Text>
              <Text style={TYPOGRAPHY.Headline1_SemiBold_20pt}>
                {item.value}
              </Text>
            </View>
          )}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          scrollEnabled={false}
          contentContainerStyle={styles.flatListContent}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button size="large" variant="primary" text="Prayed" />
        <SubscribeButton isFollowing={true} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 16,
  },
  gridContainer: {
    width: "100%",
    alignItems: "center",
    marginVertical: 12,
  },
  flatListContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  block: {
    width: 150,
    height: 109,
    backgroundColor: COLORS.GRAYSCALE_100,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 28,
    margin: 6,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    marginVertical: 20,
    gap: 8,
  },
});

export default PrayerDetailsScreen;
