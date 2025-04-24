// seed.js
const mongoose = require("mongoose");
const Exercise = require("../models/ExerciseModel");

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/fitfuel", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define exercises for different categories
const exercises = [
  // Mobility
  {
    name: "Rope Climb",
    category: "mobility",
    img: "/images/exercise/RopeClimb.gif",
  },
  {
    name: "Push Up Toe Touch",
    category: "mobility",
    img: "/images/exercise/PushUpToeTouch.gif",
  },
  { name: "Dips", category: "mobility", img: "/images/exercise/Dips.gif" },
  {
    name: "Cossack Squat",
    category: "mobility",
    img: "/images/exercise/CossackSquat.gif",
  },
  { name: "Cat Cow", category: "mobility", img: "/images/exercise/CatCow.gif" },
  {
    name: "Kneeling Spine Rotation",
    category: "mobility",
    img: "/images/exercise/KneelingSpineRotation.gif",
  },
  {
    name: "Pistol Squat",
    category: "mobility",
    img: "/images/exercise/PistolSquat.gif",
  },
  {
    name: "Shoulder Rotation",
    category: "mobility",
    img: "/images/exercise/ShoulderRotation.gif",
  },

  // Quads
  {
    name: "Smith Machine Squat",
    category: "quads",
    img: "/images/exercise/SmithMachineSquat.gif",
  },
  {
    name: "Barbell Squat",
    category: "quads",
    img: "/images/exercise/BarbellSquat.gif",
  },
  {
    name: "Leg Press",
    category: "quads",
    img: "/images/exercise/LegPress.gif",
  },
  {
    name: "Leg Extension",
    category: "quads",
    img: "/images/exercise/LegExtension.gif",
  },
  { name: "Deadlift", category: "quads", img: "/images/exercise/Deadlift.gif" },
  {
    name: "Sumo Squat",
    category: "quads",
    img: "/images/exercise/SumoSquat.gif",
  },
  {
    name: "Bulgarian Split Squat",
    category: "quads",
    img: "/images/exercise/BulgarianSplitSquat.gif",
  },
  {
    name: "Hack Squat",
    category: "quads",
    img: "/images/exercise/HackSquat.gif",
  },
  {
    name: "Bodyweight Squat",
    category: "quads",
    img: "/images/exercise/BodyweightSquat.gif",
  },
  {
    name: "Belt Squat",
    category: "quads",
    img: "/images/exercise/BeltSquat.gif",
  },
  {
    name: "Bodyweight Sissy Squat",
    category: "quads",
    img: "/images/exercise/BodyweightSissySquat.gif",
  },
  { name: "Lunges", category: "quads", img: "/images/exercise/Lunges.gif" },

  // Shoulders
  {
    name: "Barbell Shoulder Press",
    category: "shoulders",
    img: "/images/exercise/BarbellShoulderPress.gif",
  },
  {
    name: "Dumbell Shoulder Press",
    category: "shoulders",
    img: "/images/exercise/DumbellShoulderPress.gif",
  },
  {
    name: "Dumbell Lateral Raise",
    category: "shoulders",
    img: "/images/exercise/DumbellLateralRaise.gif",
  },
  {
    name: "Cable Lateral Raise",
    category: "shoulders",
    img: "/images/exercise/CableLateralRaise.gif",
  },
  {
    name: "Smith Shoulder Press",
    category: "shoulders",
    img: "/images/exercise/SmithShoulderPress.gif",
  },
  {
    name: "Machine Shoulder Press",
    category: "shoulders",
    img: "/images/exercise/MachineShoulderPress.gif",
  },
  {
    name: "Cable Front Raise",
    category: "shoulders",
    img: "/images/exercise/CableFrontRaise.gif",
  },
  {
    name: "Face Pull Down",
    category: "shoulders",
    img: "/images/exercise/FacePullDown.gif",
  },
  {
    name: "Rear Delt Machine Fly",
    category: "shoulders",
    img: "/images/exercise/RearDeltMachineFly.gif",
  },
  {
    name: "Bent Over Lateral Raise",
    category: "shoulders",
    img: "/images/exercise/BentOverLateralRaise.gif",
  },
  {
    name: "EZ Bar Upright Row",
    category: "shoulders",
    img: "/images/exercise/EZBarUprightRow.gif",
  },
  {
    name: "Cross Cable Rear Delt",
    category: "shoulders",
    img: "/images/exercise/CrossCableRearDelt.gif",
  },

  // Traps
  {
    name: "Dumbell Shrug",
    category: "traps",
    img: "/images/exercise/DumbellShrug.gif",
  },
  {
    name: "Barbell Shrug",
    category: "traps",
    img: "/images/exercise/BarbellShrug.gif",
  },
  {
    name: "Dumbell Lateral Raise",
    category: "traps",
    img: "/images/exercise/DumbellLateralRaise.gif",
  },
  {
    name: "Cable Lateral Raise",
    category: "traps",
    img: "/images/exercise/CableLateralRaise.gif",
  },
  {
    name: "Rear Delt Machine Fly",
    category: "traps",
    img: "/images/exercise/RearDeltMachineFly.gif",
  },
  {
    name: "EZ Bar Upright Row",
    category: "traps",
    img: "/images/exercise/EZBarUprightRow.gif",
  },
  {
    name: "Face Pull Down",
    category: "traps",
    img: "/images/exercise/FacePullDown.gif",
  },
  {
    name: "Bent Over Lateral Raise",
    category: "traps",
    img: "/images/exercise/BentOverLateralRaise.gif",
  },

  // Triceps
  {
    name: "JM Press",
    category: "triceps",
    img: "/images/exercise/JMPress.gif",
  },
  {
    name: "Triceps Pushdown",
    category: "triceps",
    img: "/images/exercise/TricepsPushdown.gif",
  },
  { name: "Dips", category: "triceps", img: "/images/exercise/Dips.gif" },
  {
    name: "Rope Triceps Extension",
    category: "triceps",
    img: "/images/exercise/RopeTricepsExtension.gif",
  },
  {
    name: "Diamond Pushup",
    category: "triceps",
    img: "/images/exercise/DiamondPushup.gif",
  },
  {
    name: "Dumbell Tricep Extension",
    category: "triceps",
    img: "/images/exercise/DumbellTricepExtension.gif",
  },
  {
    name: "Bench Dips",
    category: "triceps",
    img: "/images/exercise/BenchDips.gif",
  },
  {
    name: "Rope Pushdown",
    category: "triceps",
    img: "/images/exercise/RopePushdown.gif",
  },
  {
    name: "Close Grip Bench Press",
    category: "triceps",
    img: "/images/exercise/CloseGripBenchPress.gif",
  },
  {
    name: "Skull Crusher",
    category: "triceps",
    img: "/images/exercise/SkullCrusher.gif",
  },
  {
    name: "One Arm Cable Pushdown",
    category: "triceps",
    img: "/images/exercise/OneArmCablePushdown.gif",
  },
  {
    name: "Bodyweight Skull Crusher",
    category: "triceps",
    img: "/images/exercise/BodyweightSkullCrusher.gif",
  },
];

// Seed the database
Exercise.insertMany(exercises)
  .then(() => {
    console.log("Data seeded successfully");
    mongoose.connection.close();
  })
  .catch((error) => {
    console.error("Error seeding data:", error);
    mongoose.connection.close();
  });
