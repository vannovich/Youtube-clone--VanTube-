import { Box, Stack } from "@mui/material";
import React from "react";
import VideoCard from "./VideoCard";
import Channelcard from "./Channelcard";

function Videos({ videos, directionXY }) {
  if (!videos?.length) return "Loading...";
  return (
    <Stack
      direction={directionXY || "row"}
      flexWrap="wrap"
      justifyContent="start"
      gap={2}
    >
      {videos.map((item, idx) => (
        <Box key={idx}>
          {item.id.videoId && <VideoCard video={item} />}
          {item.id.channelId && <Channelcard channelDetail={item} />}
        </Box>
      ))}
    </Stack>
  );
}

export default Videos;
