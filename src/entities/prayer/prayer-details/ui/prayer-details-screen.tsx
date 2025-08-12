import React from "react";
import { FlatList, SafeAreaView, Text } from "react-native";

import { CreateCommentForm } from "../../../../features/comment/create-comment/ui/create-comment-form.tsx";
import { useGetPrayerCommentsQuery } from "../../../comments/api/api.ts";
import CommentBlock from "../../../comments/comment/ui/comment.tsx";
import { Comment } from "../../../comments/types/types.ts";
import { useGetPrayerByIdQuery } from "../../api/api.ts";
import { PrayerActions } from "../actions/ui/prayer-actions.tsx";
import { PrayerStatsGrid } from "../stats-grid/ui/prayer-stats-grid.tsx";
import { styles } from "./styles.ts";

type Props = {
  prayerId: number;
};

const PrayerDetailsScreen = ({ prayerId }: Props) => {
  const { data: prayerData, refetch: refetchPrayer } =
    useGetPrayerByIdQuery(prayerId);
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
            <PrayerStatsGrid prayerData={prayerData} />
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
