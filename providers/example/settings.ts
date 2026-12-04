
import { ProviderContext, SettingsField } from "../types";

export const getSettingsSchema = async function ({
  providerContext,
}: {
  providerContext: ProviderContext;
}): Promise<SettingsField[]> {
  return [
    {
      key: "manifestUrl",
      type: "text",
      label: "MPD Manifest URL",
      description: "Enter your authorized MPEG-DASH MPD URL",
      placeholder: "https://example.com/live/manifest.mpd",
      defaultValue: "",
    },
    {
      key: "userAgent",
      type: "text",
      label: "User-Agent",
      description: "Custom HTTP User-Agent header",
      placeholder: "Mozilla/5.0 ...",
      defaultValue: "",
    },
    {
      key: "cookie",
      type: "text",
      label: "Cookie",
      description: "Custom HTTP Cookie header",
      placeholder: "session=value",
      defaultValue: "",
    },
    {
      key: "referer",
      type: "text",
      label: "Referer",
      placeholder: "https://example.com/",
      defaultValue: "",
    },
    {
      key: "origin",
      type: "text",
      label: "Origin",
      placeholder: "https://example.com",
      defaultValue: "",
    },
    {
      key: "clearKeyId",
      type: "text",
      label: "ClearKey KID",
      description: "32-character hexadecimal KID",
      placeholder: "00112233445566778899aabbccddeeff",
      defaultValue: "",
    },
    {
      key: "clearKeyValue",
      type: "text",
      label: "ClearKey KEY",
      description: "32-character hexadecimal key",
      placeholder: "Enter authorized ClearKey",
      defaultValue: "",
    },
    {
      key: "preferredQuality",
      type: "select",
      label: "Preferred Quality",
      description: "Default streaming quality",
      options: [
        { label: "Auto (Best Available)", value: "auto" },
        { label: "2160p 4K", value: "2160" },
        { label: "1080p Full HD", value: "1080" },
        { label: "720p HD", value: "720" },
        { label: "480p SD", value: "480" },
      ],
      defaultValue: "auto",
    },
    {
      key: "allowedResolutions",
      type: "multiselect",
      label: "Allowed Video Resolutions",
      options: [
        { label: "4K (2160p)", value: "2160" },
        { label: "1080p Full HD", value: "1080" },
        { label: "720p HD", value: "720" },
        { label: "480p SD", value: "480" },
      ],
      defaultValue: ["2160", "1080", "720", "480"],
    },
    {
      key: "baseUrlOverride",
      type: "text",
      label: "Custom Domain / Mirror URL",
      placeholder: "https://example.com",
      defaultValue: "",
    },
    {
      key: "autoSubtitles",
      type: "toggle",
      label: "Auto-enable subtitles",
      defaultValue: true,
    },
    {
      key: "requestTimeoutSecs",
      type: "number",
      label: "Request Timeout (seconds)",
      defaultValue: 15,
      min: 5,
      max: 60,
    },
  ];
};
