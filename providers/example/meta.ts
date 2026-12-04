import { Info, ProviderContext } from "../types";

export const getMeta = async function ({
  link,
  providerContext,
}: {
  link: string;
  providerContext: ProviderContext;
}): Promise<Info> {

  let channelTitle = "Live TV Channel";

  try {
    const url = new URL(link);
    channelTitle = url.hostname;
  } catch {
    channelTitle = "Live TV Channel";
  }

  return {
    title: channelTitle,
    synopsis: "Live television streaming channel.",
    image: "",
    imdbId: "",
    type: "tv",

    linkList: [
      {
        title: "Live TV",
        directLinks: [
          {
            title: "Watch Live",
            link: link,
            type: "movie",
            description: "Live TV Stream",
          },
        ],
      },
    ],
  };
};
