import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchFromAPi } from "../utils/fetchData";
import { Box } from "@mui/material";
import Channelcard from "./Channelcard";
import Videos from "./Videos";

function ChannelDetail() {
  const { id } = useParams();
  const [channelDetail, setChannelDetail] = useState(null);
  const [videos, setVideos] = useState([]);

  console.log(channelDetail, videos);
  useEffect(() => {
    fetchFromAPi(`channels?part=snippet&id=${id}`).then((data) =>
      setChannelDetail(data?.items[0])
    );

    fetchFromAPi(`search?channelId=${id}&part=snippet&order=date`).then(
      (data) => setVideos(data?.items)
    );
  }, [id]);
  return (
    <Box minHeight="95vh">
      <Box>
        <div
          style={{
            background: "grey",
            zIndex: 10,
            height: "300px",
          }}
        />
        <Channelcard channelDetail={channelDetail} mTop="-102px" />
      </Box>
      <Box display="flex" p="2">
        <Box sx={{ mr: { sm: "100px" } }} />
        <Videos videos={videos} />
      </Box>
    </Box>
  );
}

export default ChannelDetail;
