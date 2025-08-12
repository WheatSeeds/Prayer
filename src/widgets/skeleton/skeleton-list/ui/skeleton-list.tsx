import React from "react";

import Skeleton from "../../ui/skeleton.tsx";

const SkeletonList = () => {
  return (
    <>
      <Skeleton width={311} height={76} borderRadius={24} />
      <Skeleton width={311} height={76} borderRadius={24} />
      <Skeleton width={311} height={76} borderRadius={24} />
      <Skeleton width={311} height={76} borderRadius={24} />
    </>
  );
};

export default SkeletonList;
