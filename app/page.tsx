"use client";

import { useEffect, useState } from "react";

type Exercise = {
  id: string;
  name: string;
  sets: string;
  reps: string;
  weight: string;
  notes: string;
};

type Workout = {
  id: string;
  date: string;
  title: string;
  notes: string;
  exercises: Exercise[];
};

type Difficulty = "easy" | "medium" | "hard";
type ToningFocus = "full" | "upper" | "lower";
type WorkoutType = "toning" | "cardio" | "calisthenics" | "cyclingProgram";

type LibraryExercise = {
  name: string;
  sets: string;
  reps: string;
  notes?: string;
};

type LibraryWorkout = {
  title: string;
  notes: string;
  duration: number;
  difficulty: Difficulty;
  exercises: LibraryExercise[];
};

type WorkoutLibrary = {
  toning: Record<ToningFocus, LibraryWorkout[]>;
  cardio: LibraryWorkout[];
  calisthenics: LibraryWorkout[];
  cyclingProgram: LibraryWorkout[];
};

const STORAGE_KEY = "workout-recorder-generator-v7";

const COLORS = {
  page: "#f4f9ff",
  card: "#eaf4ff",
  cardAlt: "#f7fbff",
  border: "#bfd8f2",
  text: "#23415f",
  subtext: "#5f7d99",
  button: "#8fbce6",
  buttonText: "#14324d",
  buttonSecondary: "#d9ebfb",
  white: "#ffffff",
};

const WORKOUT_LIBRARY: WorkoutLibrary = {
  toning: {
    full: [
      {
        title: "Easy Full Body Toning 20",
        duration: 20,
        difficulty: "easy",
        notes: "Short full-body toning session with simple movements.",
        exercises: [
          { name: "Bodyweight squats", sets: "2", reps: "12" },
          { name: "Glute bridges", sets: "2", reps: "15" },
          { name: "Wall push-ups", sets: "2", reps: "10" },
        ],
      },
      {
        title: "Easy Full Body Toning 30",
        duration: 30,
        difficulty: "easy",
        notes: "Steady full-body toning with short rests.",
        exercises: [
          { name: "Bodyweight squats", sets: "3", reps: "12" },
          { name: "Glute bridges", sets: "3", reps: "15" },
          { name: "Incline push-ups", sets: "3", reps: "10" },
          { name: "Reverse lunges", sets: "3", reps: "10 each side" },
        ],
      },
      {
        title: "Medium Full Body Toning 30",
        duration: 30,
        difficulty: "medium",
        notes: "Moderate full-body toning with slightly higher effort.",
        exercises: [
          { name: "Squats", sets: "3", reps: "15" },
          { name: "Push-ups", sets: "3", reps: "12" },
          { name: "Walking lunges", sets: "3", reps: "12 each side" },
          { name: "Plank", sets: "3", reps: "30 sec" },
        ],
      },
      {
        title: "Medium Full Body Toning 45",
        duration: 45,
        difficulty: "medium",
        notes: "Longer full-body toning session with more total volume.",
        exercises: [
          { name: "Jump squats", sets: "4", reps: "12" },
          { name: "Push-ups", sets: "4", reps: "10-12" },
          { name: "Reverse lunges", sets: "4", reps: "12 each side" },
          { name: "Glute bridges", sets: "4", reps: "15" },
          { name: "Plank shoulder taps", sets: "3", reps: "20" },
        ],
      },
      {
        title: "Hard Full Body Toning 30",
        duration: 30,
        difficulty: "hard",
        notes: "Short but challenging full-body toning circuit.",
        exercises: [
          { name: "Jump squats", sets: "4", reps: "15" },
          { name: "Push-ups", sets: "4", reps: "15" },
          { name: "Walking lunges", sets: "4", reps: "14 each side" },
          { name: "Mountain climbers", sets: "4", reps: "30 sec" },
        ],
      },
      {
        title: "Hard Full Body Toning 45",
        duration: 45,
        difficulty: "hard",
        notes: "High-volume full-body toning session with minimal rest.",
        exercises: [
          { name: "Jump squats", sets: "5", reps: "15" },
          { name: "Push-ups", sets: "5", reps: "15" },
          { name: "Bulgarian split squats", sets: "4", reps: "12 each side" },
          { name: "Glute bridges", sets: "4", reps: "20" },
          { name: "Mountain climbers", sets: "4", reps: "40 sec" },
          { name: "Side plank", sets: "3", reps: "30 sec each side" },
        ],
      },
    ],
    upper: [
      {
        title: "Easy Upper Body Toning 20",
        duration: 20,
        difficulty: "easy",
        notes: "Gentle upper body session focusing on pressing and posture.",
        exercises: [
          { name: "Wall push-ups", sets: "2", reps: "10" },
          { name: "Arm circles", sets: "2", reps: "30 sec" },
          { name: "Shoulder taps", sets: "2", reps: "12 each side" },
        ],
      },
      {
        title: "Easy Upper Body Toning 30",
        duration: 30,
        difficulty: "easy",
        notes: "Steady upper body toning workout with basic bodyweight movements.",
        exercises: [
          { name: "Incline push-ups", sets: "3", reps: "10" },
          { name: "Arm circles", sets: "3", reps: "30 sec" },
          { name: "Shoulder taps", sets: "3", reps: "12 each side" },
          { name: "Plank", sets: "3", reps: "20 sec" },
        ],
      },
      {
        title: "Medium Upper Body Toning 30",
        duration: 30,
        difficulty: "medium",
        notes: "Balanced upper body toning session with moderate effort.",
        exercises: [
          { name: "Push-ups", sets: "3", reps: "12" },
          { name: "Pike push-ups", sets: "3", reps: "8" },
          { name: "Plank shoulder taps", sets: "3", reps: "20" },
          { name: "Tricep dips on chair", sets: "3", reps: "10" },
        ],
      },
      {
        title: "Medium Upper Body Toning 45",
        duration: 45,
        difficulty: "medium",
        notes: "Longer upper body toning workout with more volume.",
        exercises: [
          { name: "Push-ups", sets: "4", reps: "12" },
          { name: "Pike push-ups", sets: "4", reps: "8-10" },
          { name: "Tricep dips on chair", sets: "4", reps: "12" },
          { name: "Plank shoulder taps", sets: "4", reps: "20" },
          { name: "Arm pulses", sets: "3", reps: "30 sec" },
        ],
      },
      {
        title: "Hard Upper Body Toning 30",
        duration: 30,
        difficulty: "hard",
        notes: "Challenging upper body workout with minimal rest.",
        exercises: [
          { name: "Push-ups", sets: "4", reps: "15" },
          { name: "Pike push-ups", sets: "4", reps: "10" },
          { name: "Tricep dips on chair", sets: "4", reps: "15" },
          { name: "Plank shoulder taps", sets: "4", reps: "24" },
        ],
      },
      {
        title: "Hard Upper Body Toning 45",
        duration: 45,
        difficulty: "hard",
        notes: "High-volume upper body toning session.",
        exercises: [
          { name: "Push-ups", sets: "5", reps: "15" },
          { name: "Pike push-ups", sets: "5", reps: "10" },
          { name: "Tricep dips on chair", sets: "5", reps: "15" },
          { name: "Plank shoulder taps", sets: "5", reps: "24" },
          { name: "Arm pulses", sets: "4", reps: "40 sec" },
        ],
      },
    ],
    lower: [
      {
        title: "Easy Lower Body Toning 20",
        duration: 20,
        difficulty: "easy",
        notes: "Short lower body session focused on glutes and legs.",
        exercises: [
          { name: "Bodyweight squats", sets: "2", reps: "12" },
          { name: "Glute bridges", sets: "2", reps: "15" },
          { name: "Calf raises", sets: "2", reps: "15" },
        ],
      },
      {
        title: "Easy Lower Body Toning 30",
        duration: 30,
        difficulty: "easy",
        notes: "Steady lower body toning workout with controlled reps.",
        exercises: [
          { name: "Bodyweight squats", sets: "3", reps: "12" },
          { name: "Reverse lunges", sets: "3", reps: "10 each side" },
          { name: "Glute bridges", sets: "3", reps: "15" },
          { name: "Calf raises", sets: "3", reps: "15" },
        ],
      },
      {
        title: "Medium Lower Body Toning 30",
        duration: 30,
        difficulty: "medium",
        notes: "Moderate lower body toning workout with more volume.",
        exercises: [
          { name: "Squats", sets: "3", reps: "15" },
          { name: "Walking lunges", sets: "3", reps: "12 each side" },
          { name: "Glute bridges", sets: "3", reps: "18" },
          { name: "Wall sit", sets: "3", reps: "30 sec" },
        ],
      },
      {
        title: "Medium Lower Body Toning 45",
        duration: 45,
        difficulty: "medium",
        notes: "Longer lower body toning session for legs and glutes.",
        exercises: [
          { name: "Squats", sets: "4", reps: "15" },
          { name: "Reverse lunges", sets: "4", reps: "12 each side" },
          { name: "Glute bridges", sets: "4", reps: "20" },
          { name: "Wall sit", sets: "4", reps: "40 sec" },
          { name: "Calf raises", sets: "4", reps: "20" },
        ],
      },
      {
        title: "Hard Lower Body Toning 30",
        duration: 30,
        difficulty: "hard",
        notes: "Short challenging lower body session with minimal rest.",
        exercises: [
          { name: "Jump squats", sets: "4", reps: "15" },
          { name: "Walking lunges", sets: "4", reps: "14 each side" },
          { name: "Bulgarian split squats", sets: "3", reps: "10 each side" },
          { name: "Wall sit", sets: "3", reps: "45 sec" },
        ],
      },
      {
        title: "Hard Lower Body Toning 45",
        duration: 45,
        difficulty: "hard",
        notes: "High-volume lower body toning workout.",
        exercises: [
          { name: "Jump squats", sets: "5", reps: "15" },
          { name: "Bulgarian split squats", sets: "4", reps: "12 each side" },
          { name: "Walking lunges", sets: "4", reps: "14 each side" },
          { name: "Glute bridges", sets: "4", reps: "20" },
          { name: "Wall sit", sets: "4", reps: "45 sec" },
        ],
      },
    ],
  },

  cardio: [
    {
      title: "Easy Cardio 20",
      duration: 20,
      difficulty: "easy",
      notes: "Low-impact cardio for easy steady movement.",
      exercises: [
        { name: "March in place", sets: "2", reps: "2 min" },
        { name: "Step jacks", sets: "3", reps: "30 sec" },
        { name: "High knee march", sets: "3", reps: "30 sec" },
      ],
    },
    {
      title: "Easy Cardio 30",
      duration: 30,
      difficulty: "easy",
      notes: "Gentle cardio with low-impact intervals.",
      exercises: [
        { name: "March in place", sets: "1", reps: "3 min" },
        { name: "Step jacks", sets: "4", reps: "40 sec" },
        { name: "Fast feet", sets: "3", reps: "20 sec" },
        { name: "Bodyweight squats", sets: "3", reps: "12" },
      ],
    },
    {
      title: "Medium Cardio 20",
      duration: 20,
      difficulty: "medium",
      notes: "Moderate cardio intervals to raise heart rate.",
      exercises: [
        { name: "Jumping jacks", sets: "3", reps: "45 sec" },
        { name: "High knees", sets: "3", reps: "30 sec" },
        { name: "Mountain climbers", sets: "3", reps: "30 sec" },
      ],
    },
    {
      title: "Medium Cardio 30",
      duration: 30,
      difficulty: "medium",
      notes: "Balanced cardio session with moderate intensity.",
      exercises: [
        { name: "Jumping jacks", sets: "4", reps: "45 sec" },
        { name: "Skater hops", sets: "4", reps: "30 sec" },
        { name: "High knees", sets: "4", reps: "30 sec" },
        { name: "Plank", sets: "3", reps: "30 sec" },
      ],
    },
    {
      title: "Hard Cardio 20",
      duration: 20,
      difficulty: "hard",
      notes: "Short hard cardio bursts with little rest.",
      exercises: [
        { name: "Burpees", sets: "4", reps: "10" },
        { name: "Jumping jacks", sets: "4", reps: "45 sec" },
        { name: "Mountain climbers", sets: "4", reps: "30 sec" },
      ],
    },
    {
      title: "Hard Cardio 30",
      duration: 30,
      difficulty: "hard",
      notes: "Hard interval cardio with sustained effort.",
      exercises: [
        { name: "Burpees", sets: "5", reps: "10" },
        { name: "High knees", sets: "5", reps: "40 sec" },
        { name: "Skater hops", sets: "5", reps: "35 sec" },
        { name: "Mountain climbers", sets: "4", reps: "40 sec" },
      ],
    },
  ],

  calisthenics: [
    {
      title: "Easy Calisthenics 20",
      duration: 20,
      difficulty: "easy",
      notes: "Beginner-friendly bodyweight basics.",
      exercises: [
        { name: "Incline push-ups", sets: "2", reps: "10" },
        { name: "Bodyweight squats", sets: "2", reps: "15" },
        { name: "Bird-dog", sets: "2", reps: "10 each side" },
      ],
    },
    {
      title: "Easy Calisthenics 30",
      duration: 30,
      difficulty: "easy",
      notes: "Steady calisthenics foundation workout.",
      exercises: [
        { name: "Incline push-ups", sets: "3", reps: "10" },
        { name: "Bodyweight squats", sets: "3", reps: "15" },
        { name: "Glute bridges", sets: "3", reps: "15" },
        { name: "Plank", sets: "3", reps: "20 sec" },
      ],
    },
    {
      title: "Medium Calisthenics 20",
      duration: 20,
      difficulty: "medium",
      notes: "Moderate bodyweight session with classic patterns.",
      exercises: [
        { name: "Push-ups", sets: "3", reps: "12" },
        { name: "Lunges", sets: "3", reps: "10 each side" },
        { name: "Plank", sets: "3", reps: "30 sec" },
      ],
    },
    {
      title: "Medium Calisthenics 30",
      duration: 30,
      difficulty: "medium",
      notes: "Balanced calisthenics session for strength and control.",
      exercises: [
        { name: "Push-ups", sets: "4", reps: "12" },
        { name: "Bodyweight squats", sets: "4", reps: "15" },
        { name: "Pike push-ups", sets: "3", reps: "8" },
        { name: "Plank shoulder taps", sets: "3", reps: "20" },
      ],
    },
    {
      title: "Hard Calisthenics 20",
      duration: 20,
      difficulty: "hard",
      notes: "Short challenging bodyweight session.",
      exercises: [
        { name: "Push-ups", sets: "4", reps: "15" },
        { name: "Bulgarian split squats", sets: "3", reps: "12 each side" },
        { name: "Pike push-ups", sets: "3", reps: "10" },
      ],
    },
    {
      title: "Hard Calisthenics 30",
      duration: 30,
      difficulty: "hard",
      notes: "Demanding calisthenics workout with higher volume.",
      exercises: [
        { name: "Push-ups", sets: "5", reps: "15" },
        { name: "Bulgarian split squats", sets: "4", reps: "12 each side" },
        { name: "Pike push-ups", sets: "4", reps: "10" },
        { name: "Plank shoulder taps", sets: "4", reps: "24" },
      ],
    },
  ],

  cyclingProgram: [
    {
      title: "Cycling Program",
      duration: 45,
      difficulty: "medium",
      notes:
        "Warmup Circuit: rest up to 30 sec between sets, 10–15 sec between exercises, then 30 sec before plyometrics. Plyometrics Circuit: rest up to 2 min between sets, 1 min between exercises, then up to 2 min before strength. Strength Circuit: rest up to 40 sec between sets, 20 sec between exercises, then 1 min before conditioning. Conditioning Circuit: rest up to 40 sec between sets, 20 sec between exercises.",
      exercises: [
        {
          name: "Warmup Circuit — Forearm Plank Ankle Rock",
          sets: "3",
          reps: "10–15",
        },
        {
          name: "Warmup Circuit — Loaded Beast Push-Up",
          sets: "3",
          reps: "5–10",
        },
        {
          name: "Warmup Circuit — Inchworm Walkout",
          sets: "3",
          reps: "3–5",
        },
        {
          name: "Warmup Circuit — Beast Crawl",
          sets: "3",
          reps: "15 sec forward + 15 sec backward",
        },
        {
          name: "Warmup Circuit — Windmill",
          sets: "3",
          reps: "3–5 per side",
        },
        {
          name: "Plyometrics Circuit — Tuck Jump",
          sets: "2",
          reps: "3–7",
        },
        {
          name: "Plyometrics Circuit — Split Lunge Jump",
          sets: "3",
          reps: "3–7 per leg",
        },
        {
          name: "Strength Circuit — Tempo Push-Up",
          sets: "2–4",
          reps: "8–12",
        },
        {
          name: "Strength Circuit — Tempo Split Squat",
          sets: "2–4",
          reps: "8–12 per leg",
        },
        {
          name: "Strength Circuit — Hollow Knee Tuck",
          sets: "2–4",
          reps: "8–12",
        },
        {
          name: "Strength Circuit — Superman Pulse",
          sets: "1–2",
          reps: "5–8",
        },
        {
          name: "Conditioning Circuit — Sprinter Sit-Up",
          sets: "2–4",
          reps: "8–12 per side",
        },
        {
          name: "Conditioning Circuit — Single-Leg Romanian Deadlift to Sprinter Stance",
          sets: "3",
          reps: "5–8 per side",
        },
      ],
    },
  ],
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function formatDisplayDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function emptyExercise(): Exercise {
  return {
    id: crypto.randomUUID(),
    name: "",
    sets: "",
    reps: "",
    weight: "",
    notes: "",
  };
}

function getClosestWorkout(
  workoutType: WorkoutType,
  difficulty: Difficulty,
  duration: number,
  toningFocus: ToningFocus
): LibraryWorkout | null {
  let options: LibraryWorkout[] = [];

  if (workoutType === "toning") {
    options = WORKOUT_LIBRARY.toning[toningFocus];
  } else if (workoutType === "cardio") {
    options = WORKOUT_LIBRARY.cardio;
  } else if (workoutType === "calisthenics") {
    options = WORKOUT_LIBRARY.calisthenics;
  } else {
    options = WORKOUT_LIBRARY.cyclingProgram;
  }

  if (options.length === 0) return null;

  let sameDifficulty = options.filter((w) => w.difficulty === difficulty);
  if (sameDifficulty.length === 0) sameDifficulty = options;

  let best = sameDifficulty[0];
  let bestScore = Math.abs(best.duration - duration);

  for (const workout of sameDifficulty) {
    const score = Math.abs(workout.duration - duration);
    if (score < bestScore) {
      best = workout;
      bestScore = score;
    }
  }

  return best;
}

function getWeekBeginning(dateString: string) {
  const date = new Date(dateString + "T00:00:00");
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  return date.toISOString().slice(0, 10);
}

function makeExportText(workouts: Workout[]) {
  if (workouts.length === 0) {
    return "No workouts saved yet.";
  }

  return workouts
    .map((workout) => {
      const exerciseText =
        workout.exercises.length === 0
          ? "No exercises recorded."
          : workout.exercises
              .map((exercise, index) => {
                const details = [
                  exercise.sets ? `${exercise.sets} sets` : "",
                  exercise.reps ? `${exercise.reps} reps` : "",
                  exercise.weight || "",
                ]
                  .filter(Boolean)
                  .join(" • ");

                return [
                  `Exercise ${index + 1}: ${exercise.name || "Exercise"}`,
                  details ? `  ${details}` : "",
                  exercise.notes ? `  Notes: ${exercise.notes}` : "",
                ]
                  .filter(Boolean)
                  .join("\n");
              })
              .join("\n\n");

      return [
        `WEEK BEGINNING: ${formatDisplayDate(getWeekBeginning(workout.date))}`,
        `DATE: ${formatDisplayDate(workout.date)}`,
        `WORKOUT: ${workout.title}`,
        workout.notes ? `WORKOUT NOTES: ${workout.notes}` : "",
        "",
        "EXERCISES",
        exerciseText,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n========================================\n\n");
}

export default function Home() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [date, setDate] = useState(todayISO());
  const [title, setTitle] = useState("");
  const [workoutNotes, setWorkoutNotes] = useState("");
  const [exercises, setExercises] = useState<Exercise[]>([emptyExercise()]);
  const [workoutType, setWorkoutType] = useState<WorkoutType>("toning");
  const [toningFocus, setToningFocus] = useState<ToningFocus>("full");
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [duration, setDuration] = useState("20");
  const [exportText, setExportText] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setWorkouts(JSON.parse(saved));
      } catch {
        setWorkouts([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
  }, [workouts]);

  function updateExercise(id: string, field: keyof Exercise, value: string) {
    setExercises((prev) =>
      prev.map((exercise) =>
        exercise.id === id ? { ...exercise, [field]: value } : exercise
      )
    );
  }

  function addExercise() {
    setExercises((prev) => [...prev, emptyExercise()]);
  }

  function removeExercise(id: string) {
    setExercises((prev) => {
      if (prev.length === 1) return [emptyExercise()];
      return prev.filter((exercise) => exercise.id !== id);
    });
  }

  function generateWorkout() {
    const picked = getClosestWorkout(
      workoutType,
      difficulty,
      Number(duration),
      toningFocus
    );
    if (!picked) return;

    setTitle(picked.title);

    const focusText =
      workoutType === "toning"
        ? ` ${
            toningFocus === "full"
              ? "Full body"
              : toningFocus === "upper"
              ? "Upper body"
              : "Lower body"
          } focus.`
        : workoutType === "cyclingProgram"
        ? " Cycling-specific program."
        : "";

    setWorkoutNotes(
      `${picked.notes}${focusText} Generated for ${picked.duration} minutes, ${picked.difficulty} difficulty.`
    );

    setExercises(
      picked.exercises.map((ex) => ({
        id: crypto.randomUUID(),
        name: ex.name,
        sets: ex.sets,
        reps: ex.reps,
        weight: "",
        notes: ex.notes || "",
      }))
    );
  }

  function saveWorkout() {
    const cleanedExercises = exercises.filter(
      (exercise) =>
        exercise.name.trim() ||
        exercise.sets.trim() ||
        exercise.reps.trim() ||
        exercise.weight.trim() ||
        exercise.notes.trim()
    );

    if (!title.trim() && cleanedExercises.length === 0) return;

    const newWorkout: Workout = {
      id: crypto.randomUUID(),
      date,
      title: title.trim() || "Workout",
      notes: workoutNotes.trim(),
      exercises: cleanedExercises.map((exercise) => ({
        ...exercise,
        name: exercise.name.trim(),
        sets: exercise.sets.trim(),
        reps: exercise.reps.trim(),
        weight: exercise.weight.trim(),
        notes: exercise.notes.trim(),
      })),
    };

    setWorkouts([newWorkout, ...workouts]);
    setDate(todayISO());
    setTitle("");
    setWorkoutNotes("");
    setExercises([emptyExercise()]);
  }

  function deleteWorkout(id: string) {
    setWorkouts((prev) => prev.filter((workout) => workout.id !== id));
  }

  function exportWorkouts() {
    setExportText(makeExportText(workouts));
  }

  function clearExportText() {
    setExportText("");
  }

  async function copyExportText() {
    try {
      await navigator.clipboard.writeText(exportText || makeExportText(workouts));
      alert("Export text copied.");
    } catch {
      alert("Copy failed. Please copy the text manually.");
    }
  }

  return (
    <main
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
        background: COLORS.page,
        color: COLORS.text,
        minHeight: "100vh",
      }}
    >
      <h1 style={{ fontSize: 32, marginBottom: 8, color: COLORS.text }}>
        Workout Recorder
      </h1>
      <p style={{ marginBottom: 24, color: COLORS.subtext }}>
        Record a full workout session with multiple exercises.
      </p>

      <div
        style={{
          border: `1px solid ${COLORS.border}`,
          borderRadius: 16,
          padding: 16,
          marginBottom: 24,
          background: COLORS.card,
        }}
      >
        <h2 style={{ marginTop: 0 }}>Generate Workout</h2>

        <div style={{ display: "grid", gap: 12, marginBottom: 20 }}>
          <label>
            Workout type
            <br />
            <select
              value={workoutType}
              onChange={(e) => setWorkoutType(e.target.value as WorkoutType)}
              style={{
                padding: 10,
                marginTop: 4,
                minWidth: 180,
                borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.white,
                color: COLORS.text,
              }}
            >
              <option value="toning">Toning</option>
              <option value="cardio">Cardio</option>
              <option value="calisthenics">Calisthenics</option>
              <option value="cyclingProgram">Cycling program</option>
            </select>
          </label>

          {workoutType === "toning" && (
            <label>
              Toning focus
              <br />
              <select
                value={toningFocus}
                onChange={(e) => setToningFocus(e.target.value as ToningFocus)}
                style={{
                  padding: 10,
                  marginTop: 4,
                  minWidth: 180,
                  borderRadius: 8,
                  border: `1px solid ${COLORS.border}`,
                  background: COLORS.white,
                  color: COLORS.text,
                }}
              >
                <option value="full">Full body</option>
                <option value="upper">Upper body</option>
                <option value="lower">Lower body</option>
              </select>
            </label>
          )}

          <label>
            Duration
            <br />
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              style={{
                padding: 10,
                marginTop: 4,
                minWidth: 180,
                borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.white,
                color: COLORS.text,
              }}
            >
              <option value="20">20 minutes</option>
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
            </select>
          </label>

          <label>
            Difficulty
            <br />
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              style={{
                padding: 10,
                marginTop: 4,
                minWidth: 180,
                borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.white,
                color: COLORS.text,
              }}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>

          <div>
            <button
              onClick={generateWorkout}
              style={{
                padding: 10,
                background: COLORS.button,
                color: COLORS.buttonText,
                border: "none",
                borderRadius: 10,
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Generate
            </button>
          </div>
        </div>

        <h2 style={{ marginTop: 0 }}>Add Workout</h2>

        <div style={{ display: "grid", gap: 12 }}>
          <label>
            Date
            <br />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                width: "100%",
                padding: 8,
                marginTop: 4,
                borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.white,
                color: COLORS.text,
              }}
            />
          </label>

          <label>
            Workout title
            <br />
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Push day / Legs / Cardio"
              style={{
                width: "100%",
                padding: 8,
                marginTop: 4,
                borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.white,
                color: COLORS.text,
              }}
            />
          </label>

          <label>
            Workout notes
            <br />
            <textarea
              value={workoutNotes}
              onChange={(e) => setWorkoutNotes(e.target.value)}
              placeholder="General notes for the whole workout"
              style={{
                width: "100%",
                padding: 8,
                marginTop: 4,
                minHeight: 70,
                borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.white,
                color: COLORS.text,
              }}
            />
          </label>
        </div>

        <h3 style={{ marginTop: 24 }}>Exercises</h3>

        <div style={{ display: "grid", gap: 16 }}>
          {exercises.map((exercise, index) => (
            <div
              key={exercise.id}
              style={{
                border: `1px solid ${COLORS.border}`,
                borderRadius: 12,
                padding: 14,
                background: COLORS.cardAlt,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <strong>Exercise {index + 1}</strong>
                <button
                  onClick={() => removeExercise(exercise.id)}
                  style={{
                    padding: "6px 10px",
                    borderRadius: 8,
                    border: `1px solid ${COLORS.border}`,
                    background: COLORS.white,
                    color: COLORS.text,
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                <label>
                  Exercise name
                  <br />
                  <input
                    value={exercise.name}
                    onChange={(e) =>
                      updateExercise(exercise.id, "name", e.target.value)
                    }
                    placeholder="Bench press"
                    style={{
                      width: "100%",
                      padding: 8,
                      marginTop: 4,
                      borderRadius: 8,
                      border: `1px solid ${COLORS.border}`,
                      background: COLORS.white,
                      color: COLORS.text,
                    }}
                  />
                </label>

                <label>
                  Sets
                  <br />
                  <input
                    value={exercise.sets}
                    onChange={(e) =>
                      updateExercise(exercise.id, "sets", e.target.value)
                    }
                    placeholder="3"
                    style={{
                      width: "100%",
                      padding: 8,
                      marginTop: 4,
                      borderRadius: 8,
                      border: `1px solid ${COLORS.border}`,
                      background: COLORS.white,
                      color: COLORS.text,
                    }}
                  />
                </label>

                <label>
                  Reps
                  <br />
                  <input
                    value={exercise.reps}
                    onChange={(e) =>
                      updateExercise(exercise.id, "reps", e.target.value)
                    }
                    placeholder="10"
                    style={{
                      width: "100%",
                      padding: 8,
                      marginTop: 4,
                      borderRadius: 8,
                      border: `1px solid ${COLORS.border}`,
                      background: COLORS.white,
                      color: COLORS.text,
                    }}
                  />
                </label>

                <label>
                  Weight
                  <br />
                  <input
                    value={exercise.weight}
                    onChange={(e) =>
                      updateExercise(exercise.id, "weight", e.target.value)
                    }
                    placeholder="20 kg"
                    style={{
                      width: "100%",
                      padding: 8,
                      marginTop: 4,
                      borderRadius: 8,
                      border: `1px solid ${COLORS.border}`,
                      background: COLORS.white,
                      color: COLORS.text,
                    }}
                  />
                </label>

                <label>
                  Notes
                  <br />
                  <textarea
                    value={exercise.notes}
                    onChange={(e) =>
                      updateExercise(exercise.id, "notes", e.target.value)
                    }
                    placeholder="Notes for this exercise"
                    style={{
                      width: "100%",
                      padding: 8,
                      marginTop: 4,
                      minHeight: 70,
                      borderRadius: 8,
                      border: `1px solid ${COLORS.border}`,
                      background: COLORS.white,
                      color: COLORS.text,
                    }}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            onClick={addExercise}
            style={{
              padding: 12,
              borderRadius: 10,
              border: `1px solid ${COLORS.border}`,
              background: COLORS.buttonSecondary,
              color: COLORS.text,
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            Add Another Exercise
          </button>

          <button
            onClick={saveWorkout}
            style={{
              padding: 12,
              borderRadius: 10,
              border: "none",
              background: COLORS.button,
              color: COLORS.buttonText,
              fontSize: 16,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Save Workout
          </button>

          <button
            onClick={exportWorkouts}
            style={{
              padding: 12,
              borderRadius: 10,
              border: `1px solid ${COLORS.border}`,
              background: COLORS.white,
              color: COLORS.text,
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            Export Text
          </button>
        </div>

        {exportText && (
          <div
            style={{
              marginTop: 20,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 12,
              padding: 14,
              background: COLORS.cardAlt,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "center",
                marginBottom: 10,
                flexWrap: "wrap",
              }}
            >
              <strong>Exported text</strong>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button
                  onClick={copyExportText}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 8,
                    border: "none",
                    background: COLORS.button,
                    color: COLORS.buttonText,
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Copy
                </button>

                <button
                  onClick={clearExportText}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 8,
                    border: `1px solid ${COLORS.border}`,
                    background: COLORS.white,
                    color: COLORS.text,
                    cursor: "pointer",
                  }}
                >
                  Clear Export
                </button>
              </div>
            </div>

            <textarea
              readOnly
              value={exportText}
              style={{
                width: "100%",
                minHeight: 260,
                padding: 10,
                borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                background: COLORS.white,
                color: COLORS.text,
              }}
            />
          </div>
        )}
      </div>

      <div>
        <h2>Workout History</h2>

        {workouts.length === 0 ? (
          <p style={{ color: COLORS.subtext }}>No workouts saved yet.</p>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {workouts.map((workout) => (
              <div
                key={workout.id}
                style={{
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 12,
                  padding: 16,
                  background: COLORS.card,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                    alignItems: "start",
                  }}
                >
                  <div>
                    <div style={{ color: COLORS.subtext, fontSize: 14 }}>
                      {formatDisplayDate(workout.date)}
                    </div>
                    <div style={{ fontWeight: "bold", fontSize: 22 }}>
                      {workout.title}
                    </div>
                    {workout.notes && (
                      <div style={{ marginTop: 8, color: COLORS.subtext }}>
                        {workout.notes}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => deleteWorkout(workout.id)}
                    style={{
                      padding: "8px 10px",
                      borderRadius: 8,
                      border: `1px solid ${COLORS.border}`,
                      background: COLORS.white,
                      color: COLORS.text,
                      cursor: "pointer",
                      height: 40,
                    }}
                  >
                    Delete
                  </button>
                </div>

                <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
                  {workout.exercises.length === 0 ? (
                    <div style={{ color: COLORS.subtext }}>No exercises recorded.</div>
                  ) : (
                    workout.exercises.map((exercise) => (
                      <div
                        key={exercise.id}
                        style={{
                          border: `1px solid ${COLORS.border}`,
                          borderRadius: 10,
                          padding: 12,
                          background: COLORS.white,
                        }}
                      >
                        <div style={{ fontWeight: "bold" }}>
                          {exercise.name || "Exercise"}
                        </div>
                        <div style={{ marginTop: 6, color: COLORS.text }}>
                          {[
                            exercise.sets && `${exercise.sets} sets`,
                            exercise.reps && `${exercise.reps} reps`,
                            exercise.weight,
                          ]
                            .filter(Boolean)
                            .join(" • ") || "No details"}
                        </div>
                        {exercise.notes && (
                          <div style={{ marginTop: 6, color: COLORS.subtext }}>
                            {exercise.notes}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}