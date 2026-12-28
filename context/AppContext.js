import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

import { AuthContext } from "./AuthContext";
import { supabase } from "../lib/supabase";
import { deleteFiles } from "../lib/files";

const SUBJECT_COLORS = ["#B5DCF7", "#E3CBFE", "#F4E79F"];

// turns a database row into the shape the task cards expect
function toTask(row) {
  const [year, month, day] = row.due_date.split("-").map(Number);
  const due = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((due - today) / 86400000);

  let remaining = `${days} Days Left`;
  if (days < 0) remaining = "Overdue";
  if (days === 0) remaining = "Due Today";
  if (days === 1) remaining = "Due Tomorrow";

  return {
    id: row.id,
    subjectId: row.subject_id,
    subject: (row.type === "exam" ? "Exam: " : "") + (row.subjects?.name || ""),
    title: row.title,
    description: row.description,
    dueDate: row.due_date,
    time: due.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    status: row.done ? "Done" : "Pending",
    section: days < 0 ? "Past" : days === 0 ? "Today" : "Upcoming",
    remaining: row.done ? null : remaining,
  };
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { user: authUser } = useContext(AuthContext);
  const userId = authUser?.id;

  const [subjects, setSubjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [image, setImage] = useState(null);
  const currentUser = useRef(userId);
  currentUser.current = userId;

  const reload = useCallback(async () => {
    if (!userId) return;

    const [subjectResult, taskResult] = await Promise.all([
      supabase.from("subjects").select("id, name, code, owner_id, notes(count)").order("created_at"),
      supabase.from("tasks").select("*, subjects(name)").order("due_date"),
    ]);

    // ignore answers that arrive after logout or an account switch
    if (currentUser.current !== userId) return;

    if (subjectResult.error || taskResult.error) {
      console.warn(subjectResult.error || taskResult.error);
      setError(true);
    } else {
      setError(false);
      setSubjects(
        subjectResult.data.map((row, index) => ({
          id: row.id,
          name: row.name,
          code: row.code,
          isOwner: row.owner_id === userId,
          materials: row.notes?.[0]?.count || 0,
          color: SUBJECT_COLORS[index % SUBJECT_COLORS.length],
        }))
      );
      setTasks(taskResult.data.map(toTask));
    }
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    setSubjects([]);
    setTasks([]);
    setError(false);
    setLoading(true);
    setImage(userId ? localStorage.getItem(`avatar-${userId}`) : null);
    reload();
  }, [userId, reload]);

  const addSubject = useCallback(async (name) => {
    const { data, error } = await supabase.from("subjects").insert({ name }).select("id").single();
    if (error) throw error;
    await reload();
    return data.id;
  }, [reload]);

  const joinSubject = useCallback(async (code) => {
    const { data, error } = await supabase.rpc("join_subject", { p_code: code });
    if (error) throw error;
    await reload();
    return data;
  }, [reload]);

  // owner deletes the subject for everyone, a member only leaves it
  const removeSubject = useCallback(async (id) => {
    const subject = subjects.find((item) => item.id === id);
    // uploaded files are not removed by the database, so delete them first
    if (subject?.isOwner) {
      const { data, error } = await supabase
        .from("notes")
        .select("file_path")
        .eq("subject_id", id)
        .not("file_path", "is", null);
      if (error) throw error;
      await deleteFiles(data.map((note) => note.file_path));
    }

    const query = subject?.isOwner
      ? supabase.from("subjects").delete().eq("id", id)
      : supabase.from("subject_members").delete().eq("subject_id", id).eq("user_id", userId);

    const { error } = await query;
    if (error) throw error;
    await reload();
  }, [subjects, userId, reload]);

  const renameSubject = useCallback(async (id, name) => {
    const { error } = await supabase.from("subjects").update({ name }).eq("id", id);
    if (error) throw error;
    await reload();
  }, [reload]);

  // receives the object made by CreateTaskModal (deadline is DD/MM/YYYY)
  const addTask = useCallback(async (task) => {
    const [day, month, year] = task.deadline.split("/");
    const { error } = await supabase.from("tasks").insert({
      subject_id: task.subjectId,
      title: task.title,
      description: task.description,
      type: task.type,
      due_date: `${year}-${month}-${day}`,
    });
    if (error) throw error;
    await reload();
  }, [reload]);

  const toggleTask = useCallback(async (id) => {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    const { error } = await supabase
      .from("tasks")
      .update({ done: task.status !== "Done" })
      .eq("id", id);

    if (error) Alert.alert("Could not update", "Check your internet and try again.");
    await reload();
  }, [tasks, reload]);

  // the photo stays on this phone only (no file storage)
  const pickProfileImage = useCallback(async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow gallery access to choose a picture.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets?.length > 0) {
      const uri = result.assets[0].uri;
      localStorage.setItem(`avatar-${userId}`, uri);
      setImage(uri);
    }
  }, [userId]);

  const user = useMemo(
    () => ({ id: userId, name: authUser?.name || "", email: authUser?.email || "", image }),
    [userId, authUser?.name, authUser?.email, image]
  );

  const value = {
    subjects,
    tasks,
    user,
    loading,
    error,
    reload,
    addSubject,
    joinSubject,
    removeSubject,
    renameSubject,
    addTask,
    toggleTask,
    pickProfileImage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside <AppProvider>");
  return context;
}