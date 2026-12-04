
import { Post, ProviderContext } from "../types";

type Channel = {
  title: string;
  link: string;
  image: string;
  group: string;
};

const PAGE_SIZE = 100;

function getAttribute(line: string, name: string): string {
  const regex = new RegExp(
    `${name}="([^"]*)"`,
    "i"
  );

  return regex.exec(line)?.[1] || "";
}

async function loadChannels(
  providerContext: ProviderContext,
  signal: AbortSignal
): Promise<Channel[]> {

  const { axios, kvStore } = providerContext;

  const playlistUrl =
    (await kvStore.get<string>("playlistUrl")) || "";

  if (!playlistUrl) {
    return [];
  }

  const response = await axios.get<string>(
    playlistUrl,
    { signal }
  );

  const content =
    typeof response.data === "string"
      ? response.data
      : String(response.data ?? "");

  const lines = content
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/);

  const channels: Channel[] = [];

  let infoLine = "";

  for (const rawLine of lines) {

    const line = rawLine.trim();

    if (!line) continue;

    if (line.startsWith("#EXTINF:")) {
      infoLine = line;
      continue;
    }

    if (line.startsWith("#")) continue;

    if (!infoLine) continue;

    const commaIndex = infoLine.indexOf(",");

    const titleFromLine =
      commaIndex >= 0
        ? infoLine.substring(commaIndex + 1).trim()
        : "";

    const title =
      getAttribute(infoLine, "tvg-name") ||
      titleFromLine ||
      "Unknown Channel";

    const image =
      getAttribute(infoLine, "tvg-logo");

    const group =
      getAttribute(infoLine, "group-title");

    if (/^https?:\/\//i.test(line)) {
      channels.push({
        title,
        link: line,
        image,
        group,
      });
    }

    infoLine = "";
  }

  return channels;
}

function toPosts(channels: Channel[]): Post[] {
  return channels.map((channel) => ({
    title: channel.title,
    link: channel.link,
    image: channel.image,
    tag: channel.group || undefined,
  }));
}

export const getPosts = async function ({
  filter,
  page,
  providerValue,
  signal,
  providerContext,
}: {
  filter: string;
  page: number;
  providerValue: string;
  signal: AbortSignal;
  providerContext: ProviderContext;
}): Promise<Post[]> {

  const channels = await loadChannels(
    providerContext,
    signal
  );

  const pageNumber = Math.max(0, page - 1);

  const start = pageNumber * PAGE_SIZE;

  return toPosts(
    channels.slice(start, start + PAGE_SIZE)
  );
};

export const getSearchPosts = async function ({
  searchQuery,
  page,
  providerValue,
  signal,
  providerContext,
}: {
  searchQuery: string;
  page: number;
  providerValue: string;
  signal: AbortSignal;
  providerContext: ProviderContext;
}): Promise<Post[]> {

  const channels = await loadChannels(
    providerContext,
    signal
  );

  const query = searchQuery
    .trim()
    .toLowerCase();

  const filtered = channels.filter((channel) =>
    channel.title.toLowerCase().includes(query)
  );

  const pageNumber = Math.max(0, page - 1);
  const start = pageNumber * PAGE_SIZE;

  return toPosts(
    filtered.slice(start, start + PAGE_SIZE)
  );
};
