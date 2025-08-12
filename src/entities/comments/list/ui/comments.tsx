import { CreateCommentForm } from "@features/comment/create-comment/ui/create-comment-form";
import { ListView } from "@widgets/list-view/ui/list-view";
import React from "react";
import { Text, View } from "react-native";

import { useGetPrayerCommentsQuery } from "../../api/api";
import CommentBlock from "../../comment/ui/comment";
import { Comment } from "../../types/types";
import { styles } from "./styles";
type CommentsProps = {
  prayerId: number;
};

const Comments = ({ prayerId }: CommentsProps) => {
  const { data, refetch } = useGetPrayerCommentsQuery({ prayerId, limit: 20 });
  return (
    <View style={styles.root}>
      <Text style={styles.label}>Comments</Text>
      <CreateCommentForm refetch={refetch} prayerId={prayerId} />
      <ListView<Comment>
        data={data?.data}
        renderItem={({ item }) => <CommentBlock comment={item} />}
        itemSpacing={16}
        emptyComponent={<Text>No comments yet</Text>}
      />
    </View>
  );
};

export default Comments;
