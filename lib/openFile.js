import { Platform } from "react-native";
import { File, Paths } from "expo-file-system";
import * as IntentLauncher from "expo-intent-launcher";
import * as WebBrowser from "expo-web-browser";
import { fileUrl } from "./files";

export async function openPdf(path) {
  const url = await fileUrl(path);

  // iPhone and web can show a PDF in the browser
  if (Platform.OS !== "android") {
    await WebBrowser.openBrowserAsync(url);
    return;
  }

  // Android: download it, then open it in the phone's PDF viewer
  const target = new File(Paths.cache, path.split("/").pop());
  const file = target.exists ? target : await File.downloadFileAsync(url, target);

  try {
    await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
      data: file.contentUri,
      type: "application/pdf",
      flags: 1, // lets the viewer read the file
    });
  } catch {
    throw new Error("No PDF viewer found. Install a PDF reader and try again.");
  }
}