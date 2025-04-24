// seed.js
const mongoose = require("mongoose");
const Exercise = require("../models/ExerciseModel");

mongoose.connect("mongodb://localhost:27017/fitfuel", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Exercise data categorized
const exercises = [
  // Calves
  {
    name: "Dumbell Curl",
    category: "calves",
    img: "/images/exercise/DumbellCurl.gif",
  },
  {
    name: "Barbell Curl",
    category: "calves",
    img: "/images/exercise/BarbellCurl.gif",
  },
  {
    name: "Concentration Curl",
    category: "calves",
    img: "/images/exercise/ConcentrationCurl.gif",
  },
  {
    name: "EZ Bar Peacher Curl",
    category: "calves",
    img: "/images/exercise/EZBarPeacherCurl.gif",
  },
  {
    name: "Dumbell Peacher Curl",
    category: "calves",
    img: "/images/exercise/DumbellPeacherCurl.gif",
  },
  {
    name: "Hammer Curl",
    category: "calves",
    img: "/images/exercise/HammerCurl.gif",
  },
  {
    name: "Incline Dumbell Curl",
    category: "calves",
    img: "/images/exercise/InclineDumbellCurl.gif",
  },
  {
    name: "Stretched Cable Curl",
    category: "calves",
    img: "/images/exercise/StretchedCableCurl.gif",
  },
  {
    name: "Overhead Cable Curl",
    category: "calves",
    img: "/images/exercise/OverheadCableCurl.gif",
  },
  {
    name: "Rope Hammer Curl",
    category: "calves",
    img: "/images/exercise/RopeHammerCurl.gif",
  },
  { name: "Chin Up", category: "calves", img: "/images/exercise/ChinUp.gif" },
  {
    name: "Spider Curl",
    category: "calves",
    img: "/images/exercise/SpiderCurl.gif",
  },

  // Cardio
  { name: "Cycling", category: "cardio", img: "/images/exercise/Cycling.gif" },
  { name: "Walking", category: "cardio", img: "/images/exercise/Walking.gif" },
  { name: "Running", category: "cardio", img: "/images/exercise/Running.gif" },
  {
    name: "Jump Rope",
    category: "cardio",
    img: "/images/exercise/JumpRope.gif",
  },
  {
    name: "Incline Treadmill",
    category: "cardio",
    img: "/images/exercise/InclineTreadmill.gif",
  },
  {
    name: "Stair Climber Machine",
    category: "cardio",
    img: "/images/exercise/StairClimberMachine.gif",
  },
  {
    name: "Jumping Jack",
    category: "cardio",
    img: "/images/exercise/JumpingJack.gif",
  },
  {
    name: "Battle Rope",
    category: "cardio",
    img: "/images/exercise/BattleRope.gif",
  },

  // Chest
  {
    name: "Bench Press",
    category: "chest",
    img: "/images/exercise/BenchPress.gif",
  },
  {
    name: "Incline Bench Press",
    category: "chest",
    img: "/images/exercise/InclineBenchPress.gif",
  },
  {
    name: "Cable Fly",
    category: "chest",
    img: "/images/exercise/CableFly.gif",
  },
  {
    name: "Incline Smith Press",
    category: "chest",
    img: "/images/exercise/InclineSmithPress.gif",
  },
  { name: "Push Ups", category: "chest", img: "/images/exercise/PushUps.gif" },
  { name: "Dips", category: "chest", img: "/images/exercise/Dips.gif" },
  {
    name: "Dumbell Fly",
    category: "chest",
    img: "/images/exercise/DumbellFly.gif",
  },
  {
    name: "Flat Dumbell Press",
    category: "chest",
    img: "/images/exercise/FlatDumbellPress.gif",
  },
  {
    name: "Incline Dumbell Press",
    category: "chest",
    img: "/images/exercise/InclineDumbellPress.gif",
  },
  { name: "Pec Deck", category: "chest", img: "/images/exercise/PecDeck.gif" },
  {
    name: "Machine Press",
    category: "chest",
    img: "/images/exercise/MachinePress.gif",
  },
  {
    name: "Kneeling Push Ups",
    category: "chest",
    img: "/images/exercise/KneelingPushUps.gif",
  },

  // Forearm
  {
    name: "Wrist Roller",
    category: "forearm",
    img: "/images/exercise/WristRoller.gif",
  },
  {
    name: "Dumbell Wrist Curl",
    category: "forearm",
    img: "/images/exercise/DumbellWristCurl.gif",
  },
  {
    name: "Barbell Reverse Curl",
    category: "forearm",
    img: "/images/exercise/BarbellReverseCurl.gif",
  },
  {
    name: "Hand Gripper",
    category: "forearm",
    img: "/images/exercise/HandGripper.gif",
  },
  {
    name: "Dumbell Reverse Curl",
    category: "forearm",
    img: "/images/exercise/DumbellReverseCurl.gif",
  },
  {
    name: "Peacher Hammer Curl",
    category: "forearm",
    img: "/images/exercise/PeacherHammerCurl.gif",
  },
  {
    name: "Barbell Back Wrist Curl",
    category: "forearm",
    img: "/images/exercise/BarbellBackWristCurl.gif",
  },
  {
    name: "Barbell Wrist Curl",
    category: "forearm",
    img: "/images/exercise/BarbellWristCurl.gif",
  },

  // Glutes
  {
    name: "Romanian Deadlift",
    category: "glutes",
    img: "/images/exercise/RomanianDeadlift.gif",
  },
  {
    name: "Barbell Hip Thrust",
    category: "glutes",
    img: "/images/exercise/BarbellHipThrust.gif",
  },
  {
    name: "Bulgarian Split Squat",
    category: "glutes",
    img: "/images/exercise/BulgarianSplitSquat.gif",
  },
  {
    name: "Good Morning",
    category: "glutes",
    img: "/images/exercise/GoodMorning.gif",
  },
  {
    name: "Smith Machine Squat",
    category: "glutes",
    img: "/images/exercise/SmithMachineSquat.gif",
  },
  {
    name: "Barbell Squat",
    category: "glutes",
    img: "/images/exercise/BarbellSquat.gif",
  },
  {
    name: "Deadlift",
    category: "glutes",
    img: "/images/exercise/Deadlift.gif",
  },
  {
    name: "Sumo Squat",
    category: "glutes",
    img: "/images/exercise/SumoSquat.gif",
  },

  // Hamstring
  {
    name: "Leg Curl",
    category: "hamstring",
    img: "/images/exercise/LegCurl.gif",
  },
  {
    name: "Seated Leg Curl",
    category: "hamstring",
    img: "/images/exercise/SeatedLegCurl.gif",
  },
  {
    name: "Romanian Deadlift",
    category: "hamstring",
    img: "/images/exercise/RomanianDeadlift.gif",
  },
  {
    name: "Good Morning",
    category: "hamstring",
    img: "/images/exercise/GoodMorning.gif",
  },
  {
    name: "Bodyweight Hamstring Curl",
    category: "hamstring",
    img: "/images/exercise/BodyweightHamstringCurl.gif",
  },
  {
    name: "Deadlift",
    category: "hamstring",
    img: "/images/exercise/Deadlift.gif",
  },
  {
    name: "Barbell Squat",
    category: "hamstring",
    img: "/images/exercise/BarbellSquat.gif",
  },
  {
    name: "Smith Machine Squat",
    category: "hamstring",
    img: "/images/exercise/SmithMachineSquat.gif",
  },
  {
    name: "Leg Press",
    category: "hamstring",
    img: "/images/exercise/LegPress.gif",
  },
  {
    name: "Sumo Squat",
    category: "hamstring",
    img: "/images/exercise/SumoSquat.gif",
  },
  {
    name: "Hack Squat",
    category: "hamstring",
    img: "/images/exercise/HackSquat.gif",
  },
  {
    name: "Bulgarian Split Squat",
    category: "hamstring",
    img: "/images/exercise/BulgarianSplitSquat.gif",
  },
];

Exercise.insertMany(exercises)
  .then(() => {
    console.log("Data seeded successfully");
    mongoose.connection.close();
  })
  .catch((error) => {
    console.error("Error seeding data:", error);
    mongoose.connection.close();
  });
