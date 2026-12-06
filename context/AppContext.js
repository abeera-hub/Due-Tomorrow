
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

import { AuthContext } from "./AuthContext";
import { tasks as initialTasks, subjects as initialSubjects } from "../data/DummyData";
import profile from "../data/profile";

const SUBJECT_COLORS = ["#B5DCF7", "#E3CBFE", "#F4E79F"];

function generateSubjectCode(subjects) {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code;

  do {
    code = "DT-";

    for (let i = 0; i < 6; i++) {
      code += characters[Math.floor(Math.random() * characters.length)];
    }
  } while (subjects.some((subject) => subject.code === code));

  return code;
}

function createInitialAccount(authUser) {
  const subjects = [];

  initialSubjects.forEach((subject) => {
    subjects.push({
      ...subject,
      code: subject.code || generateSubjectCode(subjects),
    });
  });

  return {
    tasks: [...initialTasks],
    subjects,
    user: {
      name: authUser?.name || profile.name,
      email: authUser?.email || profile.email,
      image: null,
    },
  };
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { user: authUser } = useContext(AuthContext);

  const accountKey = authUser?.email?.toLowerCase() || "guest";

  const initialAccount = useMemo(
    () => createInitialAccount(authUser),
    [accountKey]
  );

  const [accounts, setAccounts] = useState({});

  useEffect(() => {
    setAccounts((previous) => {
      if (previous[accountKey]) {
        return previous;
      }

      return {
        ...previous,
        [accountKey]: initialAccount,
      };
    });
  }, [accountKey, initialAccount]);

  const account = accounts[accountKey] || initialAccount;

  function updateAccount(update) {
    setAccounts((previous) => {
      const current = previous[accountKey] || initialAccount;

      return {
        ...previous,
        [accountKey]: update(current),
      };
    });
  }

  const { tasks, subjects, user } = account;

  const toggleTask = useCallback((id) => {
    updateAccount((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Done" ? "Pending" : "Done" }
          : task
      ),
    }));
  }, [accountKey, initialAccount]);

  const addTask = useCallback((task) => {
    updateAccount((current) => ({
      ...current,
      tasks: [task, ...current.tasks],
    }));
  }, [accountKey, initialAccount]);

  const addSubject = useCallback((name) => {
    updateAccount((current) => ({
      ...current,
      subjects: [
        ...current.subjects,
        {
          id: Date.now().toString(),
          name,
          code: generateSubjectCode(current.subjects),
          materials: 0,
          color: SUBJECT_COLORS[current.subjects.length % SUBJECT_COLORS.length],
        },
      ],
    }));
  }, [accountKey, initialAccount]);

  const removeSubject = useCallback((id) => {
    updateAccount((current) => ({
      ...current,
      subjects: current.subjects.filter((subject) => subject.id !== id),
    }));
  }, [accountKey, initialAccount]);

  const updateSubject = useCallback((id, changes) => {
    updateAccount((current) => ({
      ...current,
      subjects: current.subjects.map((subject) =>
        subject.id === id ? { ...subject, ...changes } : subject
      ),
    }));
  }, [accountKey, initialAccount]);

  const updateUser = useCallback((changes) => {
    updateAccount((current) => ({
      ...current,
      user: { ...current.user, ...changes },
    }));
  }, [accountKey, initialAccount]);

  const pickProfileImage = useCallback(async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Please allow gallery access to choose a picture."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets?.length > 0) {
      updateAccount((current) => ({
        ...current,
        user: {
          ...current.user,
          image: result.assets[0].uri,
        },
      }));
    }
  }, [accountKey, initialAccount]);

  const stats = useMemo(() => {
    const done = tasks.filter((task) => task.status === "Done").length;

    return {
      total: tasks.length,
      done,
      pending: tasks.length - done,
    };
  }, [tasks]);

  const value = useMemo(
    () => ({
      tasks,
      subjects,
      user,
      stats,
      toggleTask,
      addTask,
      addSubject,
      removeSubject,
      updateSubject,
      updateUser,
      pickProfileImage,
    }),
    [
      tasks,
      subjects,
      user,
      stats,
      toggleTask,
      addTask,
      addSubject,
      removeSubject,
      updateSubject,
      updateUser,
      pickProfileImage,
    ]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used inside <AppProvider>");
  }

  return context;
}
