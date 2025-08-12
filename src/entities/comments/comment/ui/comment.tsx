import { formatDate } from "@shared/utils/format-date";
import React from "react";
import { Text, View } from "react-native";

import { Comment } from "../../types/types";
import { styles } from "./styles";

type CommentProps = {
  comment: Comment;
};

const CommentBlock = ({ comment }: CommentProps) => {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.user}>{comment.prayerId}</Text>
        <Text style={styles.date}>{formatDate(comment.createdAt)}</Text>
      </View>
      <Text style={styles.body}>{comment.body}</Text>
    </View>
  );
};

export default CommentBlock;
