import React from "react";
import { Text, View } from "react-native";

import { CreateCommentForm } from "../../../../features/comment/create-comment/ui/create-comment-form.tsx";
import { ListView } from "../../../../widgets/list-view/ui/list-view.tsx";
import { useGetPrayerCommentsQuery } from "../../api/api.ts";
import CommentBlock from "../../comment/ui/comment.tsx";
import { Comment } from "../../types/types.ts";
import { styles } from "./styles.ts";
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
