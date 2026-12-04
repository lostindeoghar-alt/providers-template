
import { Stream, ProviderContext } from "../types";

export const getStream = async function ({
  link,
  type,
  signal,
  providerContext,
  isDownload,
}: {
  link: string;
  type: string;
  signal?: AbortSignal;
  providerContext: ProviderContext;
  isDownload?: boolean;
}): Promise<Stream[]> {

  const { kvStore } = providerContext;

  // Read provider settings
  const manifestUrl =
    (await kvStore.get<string>("manifestUrl")) || link;

  const userAgent =
    (await kvStore.get<string>("userAgent")) || "";

  const cookie =
    (await kvStore.get<string>("cookie")) || "";

  const referer =
    (await kvStore.get<string>("referer")) || "";

  const origin =
    (await kvStore.get<string>("origin")) || "";

  const clearKeyId =
    (await kvStore.get<string>("clearKeyId")) || "";

  const clearKeyValue =
    (await kvStore.get<string>("clearKeyValue")) || "";

  const preferredQuality =
    (await kvStore.get<string>("preferredQuality")) || "auto";

  // Validate manifest URL
  if (!manifestUrl || !/^https?:\/\//i.test(manifestUrl)) {
    return [];
  }

  // Prepare HTTP headers
  const headers: Record<string, string> = {};

  if (userAgent) headers["User-Agent"] = userAgent;
  if (cookie) headers["Cookie"] = cookie;
  if (referer) headers["Referer"] = referer;
  if (origin) headers["Origin"] = origin;

  // Validate ClearKey values
  const validKid = /^[a-fA-F0-9]{32}$/.test(clearKeyId);
  const validKey = /^[a-fA-F0-9]{32}$/.test(clearKeyValue);

  const hasClearKey = validKid && validKey;

  // DRM configuration
  const drm = hasClearKey
    ? {
        type: "clearkey" as const,
        clearKeys: {
          [clearKeyId.toLowerCase()]: clearKeyValue.toLowerCase(),
        },
      }
    : undefined;

  // DRM streams are not downloadable
  if (isDownload && drm) {
    return [];
  }

  // Return Live TV stream
  const stream: Stream = {
    server: "Live TV",
    link: manifestUrl,
    type: "mpd",
    quality:
      preferredQuality === "auto" ? "1080" : preferredQuality,
    headers,
    ...(drm ? { drm } : {}),
  };

  return [stream];
};
