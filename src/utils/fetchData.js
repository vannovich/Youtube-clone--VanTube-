import axios from "axios";

const baseUrl = "https://youtube-v31.p.rapidapi.com";
const options = {
  method: "GET",
  url: baseUrl,
  params: {
    // relatedToVideoId: "7ghhRHRP6t4",
    // part: "id,snippet",
    // type: "video",
    maxResults: "50",
  },
  headers: {
    "x-rapidapi-key": "c222a8eb31mshb91d8bb682a79efp19e425jsnd0813ab11665",
    "x-rapidapi-host": "youtube-v31.p.rapidapi.com",
  },
};

// c222a8eb31mshb91d8bb682a79efp19e425jsnd0813ab11665
// a2022db0admsh645b7d39441235dp138d11jsne857fa77408f
export const fetchFromAPi = async (url) => {
  const { data } = await axios.get(`${baseUrl}/${url}`, options);
  return data;
};
