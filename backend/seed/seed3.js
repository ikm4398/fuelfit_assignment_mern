// seed.js
const mongoose = require("mongoose");
const Exercise = require("../models/ExerciseModel");

mongoose.connect("mongodb://localhost:27017/fitfuel", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const exercises = [
  // Ab exercises
  { name: "Leg Raise", category: "abs", img: "/images/exercise/legRaise.gif" },
  {
    name: "Assisted Leg Raise",
    category: "abs",
    img: "/images/exercise/assistedLegRaise.gif",
  },
  { name: "Plank", category: "abs", img: "/images/exercise/plank.gif" },
  {
    name: "Kneeling Cable Crunch",
    category: "abs",
    img: "/images/exercise/kneelingCableCrunch.gif",
  },
  {
    name: "Machine Abs Crunch",
    category: "abs",
    img: "/images/exercise/machineAbsCrunch.gif",
  },
  {
    name: "Lying Leg Raise",
    category: "abs",
    img: "/images/exercise/lyingLegRaise.gif",
  },
  { name: "Sit-up", category: "abs", img: "/images/exercise/situp.gif" },
  {
    name: "Heel Touch",
    category: "abs",
    img: "/images/exercise/heelTouch.gif",
  },
  { name: "Crunches", category: "abs", img: "/images/exercise/crunches.gif" },
  {
    name: "Alternating Raises",
    category: "abs",
    img: "/images/exercise/alternatingRaises.gif",
  },
  {
    name: "Leg Pull-in",
    category: "abs",
    img: "/images/exercise/legPullin.gif",
  },
  {
    name: "Dragon Flag",
    category: "abs",
    img: "/images/exercise/dragonFlag.gif",
  },

  // Adductor exercises
  {
    name: "Cable Adduction",
    category: "adductor",
    img: "/images/exercise/CableAdduction.gif",
  },
  {
    name: "Adduction Machine",
    category: "adductor",
    img: "/images/exercise/AdductionMachine.gif",
  },
  {
    name: "Sumo Squat",
    category: "adductor",
    img: "/images/exercise/SumoSquat.gif",
  },
  {
    name: "Sumo Deadlift",
    category: "adductor",
    img: "/images/exercise/SumoDeadlift.gif",
  },
  {
    name: "Lateral Lunge",
    category: "adductor",
    img: "/images/exercise/LateralLunge.gif",
  },
  {
    name: "Adductor Stretch",
    category: "adductor",
    img: "/images/exercise/AdductorStretch.gif",
  },
  {
    name: "Leg Press",
    category: "adductor",
    img: "/images/exercise/LegPress.gif",
  },
  {
    name: "Barbell Squat",
    category: "adductor",
    img: "/images/exercise/BarbellSquat.gif",
  },

  // Back exercises
  {
    name: "Lat Pulldown",
    category: "back",
    img: "/images/exercise/LatPulldown.gif",
  },
  { name: "Pull Up", category: "back", img: "/images/exercise/PullUp.gif" },
  {
    name: "Machine Row",
    category: "back",
    img: "/images/exercise/MachineRow.gif",
  },
  {
    name: "Barbell Row",
    category: "back",
    img: "/images/exercise/BarbellRow.gif",
  },
  { name: "Cable Row", category: "back", img: "/images/exercise/CableRow.gif" },
  {
    name: "One Arm Lat Pulldown",
    category: "back",
    img: "/images/exercise/OneArmLatPulldown.gif",
  },
  {
    name: "Lat Extension",
    category: "back",
    img: "/images/exercise/LatExtension.gif",
  },
  {
    name: "Face Pull Down",
    category: "back",
    img: "/images/exercise/FacePullDown.gif",
  },
  {
    name: "Dumbell Row",
    category: "back",
    img: "/images/exercise/DumbellRow.gif",
  },
  { name: "Muscle Up", category: "back", img: "/images/exercise/MuscleUp.gif" },
  { name: "Deadlift", category: "back", img: "/images/exercise/Deadlift.gif" },
  {
    name: "Close Grip Chinup",
    category: "back",
    img: "/images/exercise/CloseGripChinup.gif",
  },

  // Biceps exercises
  {
    name: "Dumbell Curl",
    category: "biceps",
    img: "/images/exercise/DumbellCurl.gif",
  },
  {
    name: "Barbell Curl",
    category: "biceps",
    img: "/images/exercise/BarbellCurl.gif",
  },
  {
    name: "Concentration Curl",
    category: "biceps",
    img: "/images/exercise/ConcentrationCurl.gif",
  },
  {
    name: "EZ Bar Peacher Curl",
    category: "biceps",
    img: "/images/exercise/EZBarPeacherCurl.gif",
  },
  {
    name: "Dumbell Peacher Curl",
    category: "biceps",
    img: "/images/exercise/DumbellPeacherCurl.gif",
  },
  {
    name: "Hammer Curl",
    category: "biceps",
    img: "/images/exercise/HammerCurl.gif",
  },
  {
    name: "Incline Dumbell Curl",
    category: "biceps",
    img: "/images/exercise/InclineDumbellCurl.gif",
  },
  {
    name: "Stretched Cable Curl",
    category: "biceps",
    img: "/images/exercise/StretchedCableCurl.gif",
  },
  {
    name: "Overhead Cable Curl",
    category: "biceps",
    img: "/images/exercise/OverheadCableCurl.gif",
  },
  {
    name: "Rope Hammer Curl",
    category: "biceps",
    img: "/images/exercise/RopeHammerCurl.gif",
  },
  { name: "Chin Up", category: "biceps", img: "/images/exercise/ChinUp.gif" },
  {
    name: "Spider Curl",
    category: "biceps",
    img: "/images/exercise/SpiderCurl.gif",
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
