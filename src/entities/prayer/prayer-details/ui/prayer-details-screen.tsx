import { CreateCommentForm } from "@features/comment/create-comment/ui/create-comment-form";
import SkeletonGrid from "@widgets/skeleton/skeleton-grid/ui/skeleton-grid.tsx";
import React from "react";
import { FlatList, SafeAreaView, Text } from "react-native";

import { useGetPrayerCommentsQuery } from "../../../comments/api/api";
import CommentBlock from "../../../comments/comment/ui/comment";
import { Comment } from "../../../comments/types/types";
import { useGetPrayerByIdQuery } from "../../api/api";
import { PrayerActions } from "../actions/ui/prayer-actions";
import { PrayerStatsGrid } from "../stats-grid/ui/prayer-stats-grid";
import { styles } from "./styles";

type Props = {
  prayerId: number;
};

const PrayerDetailsScreen = ({ prayerId }: Props) => {
  const {
    data: prayerData,
    refetch: refetchPrayer,
    isLoading,
  } = useGetPrayerByIdQuery(prayerId);
  const { data: commentsData, refetch: refetchComments } =
    useGetPrayerCommentsQuery({ prayerId, limit: 20 });

  if (!prayerData) return null;
  const comments: Comment[] = commentsData?.data ?? [];
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CommentBlock comment={item} />}
        ListHeaderComponent={
          <>
            {isLoading ? (
              <SkeletonGrid />
            ) : (
              <PrayerStatsGrid prayerData={prayerData} />
            )}
            <PrayerActions
              prayerId={prayerId}
              refetch={refetchPrayer}
              lastPrayerTime={
                prayerData.lastPrayerEvent?.createdAt ??
                new Date().toISOString()
              }
            />
            <Text style={styles.sectionTitle}>Comments</Text>
          </>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No comments yet</Text>
        }
        contentContainerStyle={styles.contentContainer}
      />
      <CreateCommentForm prayerId={prayerId} refetch={refetchComments} />
    </SafeAreaView>
  );
};

export default PrayerDetailsScreen;
