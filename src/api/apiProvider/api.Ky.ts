import ky from "ky";
import { refreshTokenHandler } from "../handlers/refreshTokenHandler";
import { defaultUrl } from "./defaultUrl";
import { getAccessToken} from "./tokenStore";


export const Api =  ky.create({
  prefixUrl: defaultUrl,
  hooks: {
    beforeRequest: [
      async (request) => {
        const accessToken = await getAccessToken();

        if (accessToken) {
          request.headers.set("Authorization", `Bearer ${accessToken}`);
        }

      },
    ],
    afterResponse: [
      refreshTokenHandler
    ],
  },
});




