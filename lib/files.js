import { File } from "expo-file-system";
import { supabase } from "./supabase";

export const MAX_BYTES = 5 * 1024 * 1024;

// uploads a picked file and returns its path in the bucket
export async function uploadFile(picked, subjectId, userId) {
  const data = await new File(picked.uri).arrayBuffer();
  if (data.byteLength > MAX_BYTES) throw new Error("The file must be smaller than 5 MB.");

  const extension = { "application/pdf": "pdf", "image/png": "png", "image/webp": "webp" }[picked.mimeType] || "jpg";
  const path = `${subjectId}/${userId}/${Date.now()}.${extension}`;

  const { error } = await supabase.storage
    .from("materials")
    .upload(path, data, { contentType: picked.mimeType });
  if (error) throw error;
  return path;
}

// temporary private link, valid for one hour
export async function fileUrl(path) {
  const { data, error } = await supabase.storage.from("materials").createSignedUrl(path, 3600);
  if (error) throw error;
  return data.signedUrl;
}

export async function deleteFiles(paths) {
  if (paths.length === 0) return;
  const { error } = await supabase.storage.from("materials").remove(paths);
  if (error) throw error;
}
