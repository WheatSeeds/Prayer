import React from "react";
import { Text } from "react-native";

import SvgCheckSubscribe from "../../../shared/assets/icons/components/check-subscribe.tsx";
import { Button } from "../../../shared/ui/buttons/button/ui/button.tsx";

type SubscribeButtonProps = {
  isFollowing?: boolean;
};

const SubscribeButton = ({ isFollowing }: SubscribeButtonProps) => {
  return (
    <Button variant="secondary" size={"large"} text={""}>
      {isFollowing ? (
        <>
          <Text>Following</Text>
          <SvgCheckSubscribe />
        </>
      ) : (
        <Text>Follow</Text>
      )}
    </Button>
  );
};

export default SubscribeButton;
