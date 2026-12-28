import { useCallback, useEffect, useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Linking, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { ArrowLeft } from "lucide-react-native";
import { openPdf } from "../lib/openFile";
import LoadState from "../components/LoadState";
import { useApp } from "../context/AppContext";
import { supabase } from "../lib/supabase";
import { deleteFiles, fileUrl, MAX_BYTES, uploadFile } from "../lib/files";

export default function NotePad() {
  const router = useRouter();
  const { subjectId, noteId } = useLocalSearchParams();
  const { subjects, user, reload } = useApp();
  const subject = subjects.find((item) => item.id === subjectId);

  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [description, setDescription] = useState("");
  const [saved, setSaved] = useState(null); // file already uploaded
  const [picked, setPicked] = useState(null); // new file chosen on this phone
  const [preview, setPreview] = useState(null);
  const [authorId, setAuthorId] = useState(null);
  const [loading, setLoading] = useState(Boolean(noteId));
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!noteId) return;
    setLoading(true);
    const { data, error } = await supabase.from("notes").select("*").eq("id", noteId).single();
    setFailed(Boolean(error));
    if (data) {
      setTitle(data.title);
      setLink(data.link || "");
      setDescription(data.description);
      if (data.file_path) {
        setSaved({ path: data.file_path, name: data.file_name });
        fileUrl(data.file_path).then(setPreview).catch(() => setPreview(null));
      }
      setAuthorId(data.author_id);
    }
    setLoading(false);
  }, [noteId]);

  useEffect(() => {
    load();
  }, [load]);

  const canEdit = !noteId || authorId === user.id;
  const canDelete = Boolean(noteId) && (authorId === user.id || subject?.isOwner);

  function choose(file) {
    if (file.size && file.size > MAX_BYTES) {
      Alert.alert("File too large", "Please choose a file smaller than 5 MB.");
      return;
    }
    setPicked(file);
  }

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.6 });
    if (result.canceled) return;
    const image = result.assets[0];
    choose({
      uri: image.uri,
      name: image.fileName || "Photo",
      mimeType: image.mimeType || "image/jpeg",
      size: image.fileSize,
    });
  }

  async function pickPdf() {
    const result = await DocumentPicker.getDocumentAsync({ type: "application/pdf", copyToCacheDirectory: true });
    if (result.canceled) return;
    const pdf = result.assets[0];
    choose({ uri: pdf.uri, name: pdf.name, mimeType: "application/pdf", size: pdf.size });
  }

  async function save() {
    if (!title.trim()) {
      Alert.alert("Title required", "Please give the material a title.");
      return;
    }
    if (link.trim() && !link.trim().startsWith("https://")) {
      Alert.alert("Check the link", "The link must start with https://");
      return;
    }
    if (!description.trim() && !link.trim() && !picked && !saved) {
      Alert.alert("Nothing to save", "Add a description, a link, an image or a PDF.");
      return;
    }

    setBusy(true);
    let newPath = null;
    try {
      if (picked) newPath = await uploadFile(picked, subjectId, user.id);

      const values = {
        title: title.trim(),
        description: description.trim(),
        link: link.trim() || null,
        file_path: newPath || saved?.path || null,
        file_name: picked?.name || saved?.name || null,
      };
      const { error } = noteId
        ? await supabase.from("notes").update(values).eq("id", noteId)
        : await supabase.from("notes").insert({ ...values, subject_id: subjectId });
      if (error) throw error;

      // remove the file that was replaced
      if (newPath && saved) await deleteFiles([saved.path]).catch(console.warn);
      reload();
      router.back();
    } catch (error) {
      if (newPath) await deleteFiles([newPath]).catch(console.warn);
      Alert.alert("Could not save", error.message || "Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  const shown = picked || saved;
  const isImage = picked ? picked.mimeType.startsWith("image/") : saved && !saved.path.endsWith(".pdf");
  const imageUri = picked ? picked.uri : preview;

  function confirmDelete() {
    Alert.alert("Delete material", "This removes it for all members.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            if (saved) await deleteFiles([saved.path]);
          } catch {
            Alert.alert("Could not delete", "Check your internet and try again.");
            return;
          }
          const { error } = await supabase.from("notes").delete().eq("id", noteId);
          if (error) {
            Alert.alert("Could not delete", "Check your internet and try again.");
            return;
          }
          reload();
          router.back();
        },
      },
    ]);
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Pressable style={styles.back} onPress={() => router.back()}>
          <ArrowLeft size={21} color="#000000" />
        </Pressable>

        <Text style={styles.heading}>{!noteId ? "Add material" : canEdit ? "Edit material" : "Study material"}</Text>

        {loading || failed ? (
          <LoadState loading={loading} error={failed} onRetry={load} />
        ) : (
          <View>
            <TextInput style={styles.input} placeholder="Title" placeholderTextColor="#92969A" value={title} onChangeText={setTitle} editable={canEdit} />
            {(canEdit || description !== "") && (
              <TextInput
                style={[styles.input, styles.description]}
                placeholder="Short description (optional)"
                placeholderTextColor="#92969A"
                value={description}
                onChangeText={setDescription}
                editable={canEdit}
                maxLength={500}
                multiline
                textAlignVertical="top"
              />
            )}

            {isImage && imageUri && (
              <Image source={{ uri: imageUri }} style={styles.preview} resizeMode="contain" />
            )}
            {shown && <Text style={styles.fileName}>{shown.name}</Text>}
            {!picked && saved && preview && (
              <Pressable
                onPress={() =>
                  (saved.path.endsWith(".pdf") ? openPdf(saved.path) : Linking.openURL(preview)).catch((error) =>
                    Alert.alert("Could not open", error.message)
                  )
                }
              >
                <Text style={styles.link}>Open file</Text>
              </Pressable>
            )}
            {canEdit && (
              <View style={styles.pickRow}>
                <Pressable style={styles.pick} onPress={pickImage}>
                  <Text style={styles.pickText}>Add image</Text>
                </Pressable>
                <Pressable style={[styles.pick, styles.pickPdf]} onPress={pickPdf}>
                  <Text style={styles.pickText}>Add PDF</Text>
                </Pressable>
              </View>
            )}

            {canEdit && (
              <TextInput
                style={styles.input}
                placeholder="Google Drive link (optional)"
                placeholderTextColor="#92969A"
                value={link}
                onChangeText={setLink}
                autoCapitalize="none"
                autoCorrect={false}
              />
            )}
            {link.startsWith("https://") && (
              <Pressable onPress={() => Linking.openURL(link).catch(() => Alert.alert("Could not open the link"))}>
                <Text style={styles.link}>Open link</Text>
              </Pressable>
            )}
            {canEdit && (
              <Pressable style={styles.save} onPress={save} disabled={busy}>
                <Text style={styles.saveText}>{busy ? "Saving..." : "Save"}</Text>
              </Pressable>
            )}
            {canDelete && (
              <Pressable onPress={confirmDelete}>
                <Text style={styles.delete}>Delete material</Text>
              </Pressable>
            )}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFFFFF" },
  content: { padding: 20, paddingTop: 55, paddingBottom: 40 },
  back: { width: 42, height: 42, borderRadius: 14, backgroundColor: "#B5DCF7", alignItems: "center", justifyContent: "center", marginBottom: 20 },
  heading: { fontSize: 25, fontWeight: "bold", color: "#1B1B22", marginBottom: 18 },
  input: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEAF3", borderRadius: 15, padding: 15, fontSize: 14, color: "#24212B", marginBottom: 12 },
  description: { minHeight: 90 },
  preview: { width: "100%", height: 220, borderRadius: 15, marginBottom: 8 },
  fileName: { fontSize: 12, color: "#72787D", marginBottom: 8 },
  pickRow: { flexDirection: "row", gap: 10, marginBottom: 12 },
  pick: { flex: 1, backgroundColor: "#B5DCF7", borderRadius: 15, paddingVertical: 13, alignItems: "center" },
  pickPdf: { backgroundColor: "#F4E79F" },
  pickText: { fontSize: 12, fontWeight: "bold", color: "#1B1B22" },
  link: { color: "#2F6F99", fontWeight: "bold", marginVertical: 8 },
  save: { backgroundColor: "#1B1B22", borderRadius: 16, paddingVertical: 17, alignItems: "center", marginTop: 14 },
  saveText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 13 },
  delete: { textAlign: "center", color: "#D14343", marginTop: 18, fontWeight: "600" },
});