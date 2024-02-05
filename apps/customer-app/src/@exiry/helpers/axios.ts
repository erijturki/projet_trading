import axios from "axios";
import Cookies from "universal-cookie";
import urlJoin from "url-join";

const gqlApiUrl = process.env.NEXT_PUBLIC_GQL_API_URL || "";
const apiUrl = gqlApiUrl.replace("/graphql", "");

export function axiosFactory() {
  const baseUrl = urlJoin(apiUrl, `/api/v1/`);
  let token = "";
  if (typeof window !== "undefined") {
    const cookies = new Cookies();
    token = cookies.get("tkr_auth_token") || null;
  }

  const axiosInstance = axios.create({
    baseURL: baseUrl,
    headers: {
      authorization: "Bearer " + token,
    },
  });

  return axiosInstance;
}
