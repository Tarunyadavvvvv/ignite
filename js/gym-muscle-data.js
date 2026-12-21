/* GYM_MUSCLE_DATA entries share form cues in movement-guides.js.
   Keep explicit ids when editing names or groups so saved links still work.
   Picks are ordered by their role for the stated goal. Unranked lists use teaching order. */
window.GYM_MUSCLE_DATA = [
  {
    key: "warmup", label: "Warm-Up", emoji: "🔥", accent: "orange",
    note: "Start with easy movement, then rehearse your first lift with a light load. Choose extra drills for the areas you plan to train.",
    muscles: [
      { label: "General",
        exercises: [
          { name: "Light Cardio (Jumping Jacks / Brisk Walk)", equipment: "Bodyweight", id: "warmup-must-before-every-session-light-cardio-jumping-jacks-brisk-walk" },
          { name: "Warm-Up Sets", equipment: "Light training load",
            note: "Practice the exercise you plan to do first. Keep these sets easy enough to leave you fresh." },
          { name: "World's Greatest Stretch", equipment: "Bodyweight", id: "warmup-must-before-every-session-world-s-greatest-stretch" }
        ]
      },
      { label: "Back",
        exercises: [
          { name: "Cat-Cow", equipment: "Bodyweight", id: "warmup-must-before-back-cat-cow" },
          { name: "Band Pull-Apart", equipment: "Resistance Band", id: "warmup-must-before-back-band-pull-apart" }
        ]
      },
      { label: "Biceps / Arms",
        exercises: [
          { name: "Wrist Circles & Wrist Flexor Stretch", equipment: "Bodyweight", id: "warmup-must-before-biceps-arms-wrist-circles-wrist-flexor-stretch" },
          { name: "Light Band Curl", equipment: "Resistance Band", id: "warmup-must-before-biceps-arms-light-band-curl-empty-hand-rehearsal" }
        ]
      },
      { label: "Chest",
        exercises: [
          { name: "Arm Circles (Forward & Backward)", equipment: "Bodyweight", id: "warmup-must-before-chest-arm-circles-forward-backward" },
          { name: "Scapular Push-Up", equipment: "Bodyweight", id: "warmup-must-before-chest-scapular-push-up" }
        ]
      },
      { label: "Triceps",
        exercises: [
          { name: "Cross-Body Arm Swing", equipment: "Bodyweight", id: "warmup-must-before-triceps-cross-body-arm-swing" },
          { name: "Light Band Pushdown", equipment: "Resistance Band", id: "warmup-must-before-triceps-light-band-pushdown" }
        ]
      },
      { label: "Legs",
        exercises: [
          { name: "Bodyweight Squat", equipment: "Bodyweight", id: "warmup-must-before-legs-bodyweight-squat-slow-full-depth" },
          { name: "Leg Swings (Front-to-Back & Lateral)", equipment: "Bodyweight", id: "warmup-must-before-legs-leg-swings-front-to-back-lateral" },
          { name: "Seated 90/90 Hip Rotation", equipment: "Bodyweight", id: "warmup-must-before-legs-hip-circles-90-90-rotation" }
        ]
      },
      { label: "Shoulders",
        exercises: [
          { name: "Arm Circles (Forward & Backward)", equipment: "Bodyweight", id: "warmup-must-before-shoulders-arm-circles-forward-backward" },
          { name: "Band Shoulder Pass-Through", equipment: "Resistance Band", id: "warmup-must-before-shoulders-band-shoulder-dislocate" }
        ]
      },
      { label: "Core",
        exercises: [
          { name: "Dead Bug (Activation)", equipment: "Bodyweight", id: "warmup-must-before-core-dead-bug-activation" },
          { name: "Bird Dog", equipment: "Bodyweight", id: "warmup-must-before-core-bird-dog" }
        ]
      }
    ]
  },
  {
    key: "back", label: "Back", emoji: "🔙", accent: "pink",
    note: "Choose a pull or row for your main goal. For upper back work, the same movement may train several areas together.",
    muscles: [
      { label: "Lats",
        tip: "Choose a pulldown for adjustable resistance or a pull-up for bodyweight strength. Straight-arm work uses less elbow bend than either.",
        exercises: [
          { name: "Lat Pulldown", equipment: "Cable Machine", pick: "first",
            images: ["assets/demos/lat-pulldown.webp"] },
          { name: "Pull-Up", equipment: "Bodyweight", pick: "first", id: "back-lats-pull-up-chin-up",
            images: ["assets/demos/pull-ups.webp"] },
          { name: "Assisted Pull-Up", equipment: "Machine", pick: "alternative" },
          { name: "Chin-Up", equipment: "Pull-Up Bar", pick: "alternative" },
          { name: "Single-Arm Cable Pulldown", equipment: "Cable Machine", pick: "alternative" },
          { name: "Straight-Arm Pulldown", equipment: "Cable Machine", pick: "support",
            images: ["assets/demos/straight-arm-pulldown.webp"] },
          { name: "Seated Cable Row (Wide Grip)", equipment: "Cable Machine", pick: "support",
            images: ["assets/demos/seated-cable-row-wide-grip.webp"] }
        ]
      },
      { label: "Upper Traps",
        tip: "Shrugs move the shoulders against resistance. Carries challenge your grip and the ability to hold the shoulders steady.",
        exercises: [
          { name: "Dumbbell Shrug", equipment: "Dumbbells", pick: "first",
            images: ["assets/demos/dumbbell-shrug.webp"] },
          { name: "Barbell Shrug", equipment: "Barbell", pick: "first",
            images: ["assets/demos/barbell-shrug.webp"] },
          { name: "Cable Shrug", equipment: "Cable Machine", pick: "alternative",
            images: ["assets/demos/cable-shrug.webp"] },
          { name: "Farmer's Carry", equipment: "Dumbbells / Kettlebells", pick: "support",
            images: ["assets/demos/farmers-carry.webp"] }
        ]
      },
      { label: "Middle Traps",
        tip: "Start with a supported row for a stable torso. Reverse flies and face pulls change the arm path and involve the rear shoulders.",
        exercises: [
          { name: "Chest-Supported Row", equipment: "Dumbbells / Machine", pick: "first",
            images: ["assets/demos/chest-supported-rows.webp"] },
          { name: "Seated Cable Row (Neutral Grip)", equipment: "Cable Machine", pick: "first",
            images: ["assets/demos/seated-cable-row.webp"] },
          { name: "Reverse Fly", equipment: "Dumbbells", pick: "alternative",
            images: ["assets/demos/reverse-fly-with-dumbbells.webp"] },
          { name: "Face Pull", equipment: "Cable Machine", pick: "alternative",
            images: ["assets/demos/face-pulls.webp"] }
        ]
      },
      { label: "Lower Traps",
        tip: "Use a light Y-raise for control overhead. Start with the prone version if no incline bench is available.",
        exercises: [
          { name: "Incline Y-Raise", equipment: "Dumbbells", pick: "first",
            images: ["assets/demos/incline-y-raise.webp"] },
          { name: "Prone Trap Raise / Snow Angel", equipment: "Bodyweight", pick: "alternative",
            images: ["assets/demos/prone-trap-raise-snow-angel.webp"] },
          { name: "Face Pull (High Angle)", equipment: "Cable Machine", pick: "alternative",
            images: ["assets/demos/face-pulls-high-angle-png.webp"] }
        ]
      },
      { label: "Rhomboids",
        tip: "Rows let you practice moving your shoulder blades together. Choose a seated row if holding a hip hinge limits the set.",
        exercises: [
          { name: "Seated Cable Row", equipment: "Cable Machine", pick: "first",
            images: ["assets/demos/seated-cable-row.webp"] },
          { name: "Bent-Over Barbell Row", equipment: "Barbell", pick: "first",
            images: ["assets/demos/bent-over-barbell-row.webp"] },
          { name: "Reverse Pec-Deck Fly", equipment: "Machine", pick: "alternative",
            images: ["assets/demos/machine-reverse-fly.webp"] },
          { name: "Face Pull", equipment: "Cable Machine", pick: "alternative",
            images: ["assets/demos/face-pulls.webp"] }
        ]
      },
      { label: "Erector Spinae (Lower Back)",
        tip: "Use a back extension with a comfortable range or a deadlift to practice keeping your trunk steady under load. Use a light load when learning good mornings.",
        exercises: [
          { name: "Back Extension", equipment: "Machine / Bench", pick: "first",
            images: ["assets/demos/back-extension.webp"] },
          { name: "Deadlift", equipment: "Barbell", pick: "first",
            images: ["assets/demos/deadlift.webp"] },
          { name: "Good Morning", equipment: "Barbell", pick: "alternative",
            images: ["assets/demos/good-morning.webp"] },
          { name: "Superman", equipment: "Bodyweight", pick: "support",
            images: ["assets/demos/superman.webp"] }
        ]
      }
    ]
  },
  {
    key: "biceps-arms", label: "Biceps / Arms", emoji: "💪", accent: "orange",
    note: "Choose a curl position and grip you can control. Different grips change how the elbow and wrist work together.",
    muscles: [
      { label: "Biceps • Standard Curls",
        tip: "Dumbbells allow each arm to move independently. A preacher pad supports the upper arms, and a cable gives you another way to load the curl.",
        exercises: [
          { name: "Dumbbell Curl", equipment: "Dumbbells", pick: "first", id: "biceps-arms-biceps-overall-short-head-dumbbell-curl",
            images: ["assets/demos/dumbbell-curl2.webp"] },
          { name: "Barbell Curl", equipment: "Barbell", aliases: ["biceps-arms-forearms-standard-barbell-curl"], pick: "first", id: "biceps-arms-biceps-overall-short-head-barbell-curl" },
          { name: "Preacher Curl", equipment: "Barbell / Machine", pick: "alternative", id: "biceps-arms-biceps-overall-short-head-preacher-curl" },
          { name: "Cable Curl", equipment: "Cable Machine", pick: "alternative", id: "biceps-arms-biceps-overall-short-head-cable-curl" }
        ]
      },
      { label: "Biceps • Curl Variations",
        tip: "An incline bench places the arms behind the torso. The other variations change the line of resistance or elbow path.",
        exercises: [
          { name: "Incline Dumbbell Curl", equipment: "Dumbbells", pick: "first", id: "biceps-arms-biceps-long-head-incline-dumbbell-curl" },
          { name: "Cable Curl (Low Pulley)", equipment: "Cable Machine", pick: "alternative", id: "biceps-arms-biceps-long-head-cable-curl-low-pulley" },
          { name: "Drag Curl", equipment: "Barbell", pick: "alternative", id: "biceps-arms-biceps-long-head-drag-curl" }
        ]
      },
      { label: "Hammer & Reverse Curls",
        tip: "Try a neutral grip first. A palms-down curl adds a different forearm demand.",
        exercises: [
          { name: "Hammer Curl", equipment: "Dumbbells", pick: "first", id: "biceps-arms-brachialis-hammer-curl" },
          { name: "Cross-Body Hammer Curl", equipment: "Dumbbells", pick: "alternative", id: "biceps-arms-brachialis-cross-body-hammer-curl" },
          { name: "Reverse-Grip Curl", equipment: "Barbell", pick: "alternative", id: "biceps-arms-brachialis-reverse-grip-curl" }
        ]
      },
      { label: "Forearms & Grip",
        tip: "Choose wrist curls for flexion, reverse wrist curls for extension and carries for sustained grip.",
        exercises: [
          { name: "Wrist Curl", equipment: "Barbell / Dumbbells", pick: "first", id: "biceps-arms-forearms-wrist-curl" },
          { name: "Reverse Wrist Curl", equipment: "Barbell / Dumbbells", pick: "first", id: "biceps-arms-forearms-reverse-wrist-curl" },
          { name: "Farmer's Carry", equipment: "Dumbbells / Kettlebells", pick: "first", id: "biceps-arms-forearms-farmer-s-carry",
            images: ["assets/demos/farmers-carry.webp"] }
        ]
      }
    ]
  },
  {
    key: "chest", label: "Chest", emoji: "🎽", accent: "green",
    note: "Pick a press angle that fits your goal. The incline, flat and decline groups describe the direction of the exercise.",
    muscles: [
      { label: "Incline Pressing",
        tip: "Incline presses are easy to progress with weight. Elevating the feet increases the challenge of a bodyweight push-up.",
        exercises: [
          { name: "Incline Barbell Bench Press", equipment: "Barbell", pick: "first", id: "chest-upper-chest-incline-barbell-bench-press",
            images: ["assets/demos/incline-bench-press.webp"] },
          { name: "Incline Dumbbell Press", equipment: "Dumbbells", pick: "first", id: "chest-upper-chest-incline-dumbbell-press" },
          { name: "Decline Push-Up (Feet Elevated)", equipment: "Bodyweight", pick: "alternative", id: "chest-upper-chest-decline-push-up-feet-elevated" },
          { name: "Incline Cable Fly (Low-to-High)", equipment: "Cable Machine", pick: "support", id: "chest-upper-chest-incline-cable-fly-low-to-high" }
        ]
      },
      { label: "Horizontal Pressing & Flies",
        tip: "Use a press or push-up as your starting movement. Choose a fly to work through a wide arc with little change in elbow angle.",
        exercises: [
          { name: "Flat Barbell Bench Press", equipment: "Barbell", pick: "first", id: "chest-middle-chest-flat-barbell-bench-press" },
          { name: "Flat Dumbbell Press", equipment: "Dumbbells", pick: "first", id: "chest-middle-chest-flat-dumbbell-press" },
          { name: "Push-Up", equipment: "Bodyweight", pick: "first", id: "chest-middle-chest-push-up" },
          { name: "Machine Chest Press", equipment: "Machine", pick: "alternative" },
          { name: "Flat Cable Fly", equipment: "Cable Machine", pick: "support" },
          { name: "Pec-Deck Fly", equipment: "Machine", pick: "support", id: "chest-middle-chest-flat-cable-fly-pec-deck",
            images: ["assets/demos/miachine-fly.webp"] }
        ]
      },
      { label: "Decline Pressing & Dips",
        tip: "Use a decline press or a dip if the range is comfortable. A hands-elevated push-up is a lighter option.",
        exercises: [
          { name: "Decline Barbell Bench Press", equipment: "Barbell", pick: "first", id: "chest-lower-chest-decline-barbell-bench-press" },
          { name: "Dip (Torso Leaned Forward)", equipment: "Parallel Bars / Assisted Dip Machine", pick: "first", id: "chest-lower-chest-dip-torso-leaned-forward" },
          { name: "Incline Push-Up (Hands Elevated)", equipment: "Bodyweight", pick: "alternative", id: "chest-lower-chest-incline-push-up-hands-elevated" },
          { name: "Cable Fly (High-to-Low)", equipment: "Cable Machine", pick: "support", id: "chest-lower-chest-cable-fly-high-to-low" }
        ]
      }
    ]
  },
  {
    key: "triceps", label: "Triceps", emoji: "🔻", accent: "violet",
    note: "Pick an elbow extension or a press. The groups describe arm position and movement rather than promising to isolate a single triceps head.",
    muscles: [
      { label: "Overhead & Lying Extensions",
        tip: "The overhead position lengthens the long head of the triceps. Choose the cable or dumbbell setup that feels comfortable.",
        exercises: [
          { name: "Overhead Cable Extension (Rope)", equipment: "Cable Machine", pick: "first", id: "triceps-long-head-overhead-cable-extension-rope" },
          { name: "Overhead Dumbbell Extension", equipment: "Dumbbells", pick: "first", id: "triceps-long-head-overhead-dumbbell-extension" },
          { name: "Skull Crusher", equipment: "Barbell / EZ-Bar", pick: "alternative", id: "triceps-long-head-skull-crusher" }
        ]
      },
      { label: "Pushdowns & Kickbacks",
        tip: "Choose a handle that lets you keep your wrists comfortable. Use a kickback if you only have dumbbells.",
        exercises: [
          { name: "Cable Pushdown (Straight Bar)", equipment: "Cable Machine", pick: "first", id: "triceps-lateral-head-cable-pushdown-straight-bar" },
          { name: "Rope Pushdown", equipment: "Cable Machine", pick: "first" },
          { name: "Reverse-Grip Pushdown", equipment: "Cable Machine", pick: "alternative", id: "triceps-medial-head-reverse-grip-pushdown" },
          { name: "Triceps Kickback", equipment: "Dumbbells", pick: "alternative", id: "triceps-medial-head-triceps-kickback" }
        ]
      },
      { label: "Compound Presses",
        tip: "A close-grip press allows gradual changes in load. Push-ups and dips use your body weight and require different levels of control.",
        exercises: [
          { name: "Close-Grip Bench Press", equipment: "Barbell", aliases: ["triceps-medial-head-close-grip-bench-press"], pick: "first", id: "triceps-long-head-close-grip-bench-press" },
          { name: "Diamond Push-Up", equipment: "Bodyweight", pick: "alternative", id: "triceps-lateral-head-diamond-push-up" },
          { name: "Dip (Upright Torso)", equipment: "Parallel Bars / Assisted Dip Machine", pick: "alternative", id: "triceps-lateral-head-dip-upright-torso" }
        ]
      }
    ]
  },
  {
    key: "legs", label: "Legs", emoji: "🦵", accent: "cyan",
    note: "Use the goal listed under each muscle to choose a movement. A compound lift and a single-joint exercise can complement each other.",
    muscles: [
      { label: "Quads",
        tip: "Use squats or leg presses to train the legs together. Leg extensions target knee extension directly and are especially useful for the rectus femoris, a quad muscle that also crosses the hip.",
        exercises: [
          { name: "Barbell Back Squat", equipment: "Barbell", id: "squat", pick: "first",
            images: ["assets/demos/squat-top.webp","assets/demos/squat-bottom.webp"] },
          { name: "Leg Press", equipment: "Machine", pick: "first" },
          { name: "Leg Extension", equipment: "Machine", pick: "first" },
          { name: "Bulgarian Split Squat", equipment: "Dumbbells", pick: "alternative" },
          { name: "Goblet Squat", equipment: "Dumbbell / Kettlebell", pick: "alternative" }
        ]
      },
      { label: "Hamstrings",
        tip: "The Romanian deadlift trains hip extension. For knee flexion, a seated leg curl trains most hamstrings at a longer length than a lying curl. Both curl variations are useful.",
        exercises: [
          { name: "Romanian Deadlift", equipment: "Barbell / Dumbbells", pick: "first" },
          { name: "Seated Leg Curl", equipment: "Machine", pick: "first", id: "legs-hamstrings-lying-seated-leg-curl" },
          { name: "Lying Leg Curl", equipment: "Machine", pick: "alternative" },
          { name: "Nordic Curl", equipment: "Mat / secure ankle support", pick: "alternative" },
          { name: "Good Morning", equipment: "Barbell", pick: "alternative",
            images: ["assets/demos/good-morning.webp"] }
        ]
      },
      { label: "Glutes",
        tip: "Choose hip thrusts to emphasize hip extension or squats to train the thighs and glutes together. Use a split squat for single-leg work.",
        exercises: [
          { name: "Hip Thrust", equipment: "Barbell", pick: "first" },
          { name: "Barbell Back Squat", equipment: "Barbell", pick: "first",
            images: ["assets/demos/squat-top.webp","assets/demos/squat-bottom.webp"] },
          { name: "Romanian Deadlift", equipment: "Barbell / Dumbbells", pick: "alternative" },
          { name: "Bulgarian Split Squat", equipment: "Dumbbells", pick: "alternative" },
          { name: "Cable Kickback", equipment: "Cable Machine", pick: "support" }
        ]
      },
      { label: "Calves",
        tip: "Start with a standing raise for overall calf growth. Seated raises emphasize work with bent knees. Jump rope develops a rhythm of quick contacts.",
        exercises: [
          { name: "Standing Calf Raise", equipment: "Machine / Barbell", pick: "first" },
          { name: "Leg Press Calf Raise", equipment: "Machine", pick: "alternative" },
          { name: "Seated Calf Raise", equipment: "Machine", pick: "alternative" },
          { name: "Jump Rope", equipment: "Jump Rope", pick: "support" }
        ]
      },
      { label: "Adductors (Inner Thigh)",
        tip: "Machines and cables load the inward motion directly. A Copenhagen plank also demands trunk control, and the sumo squat trains multiple muscle groups.",
        exercises: [
          { name: "Hip Adduction Machine", equipment: "Machine", pick: "first" },
          { name: "Cable Hip Adduction", equipment: "Cable Machine", pick: "first" },
          { name: "Copenhagen Plank", equipment: "Sturdy bench", pick: "alternative" },
          { name: "Sumo Squat", equipment: "Barbell / Dumbbell", pick: "alternative" }
        ]
      }
    ]
  },
  {
    key: "shoulders", label: "Shoulders", emoji: "🏔️", accent: "amber",
    note: "Choose a press, raise or reverse fly according to which part of the shoulder you want to train.",
    muscles: [
      { label: "Front Delts",
        tip: "Overhead presses also train the triceps. A front raise works the front of the shoulder without pressing.",
        exercises: [
          { name: "Dumbbell Shoulder Press", equipment: "Dumbbells", pick: "first",
            images: ["assets/demos/dumbbell-shoulder-press.webp"] },
          { name: "Overhead Barbell Press", equipment: "Barbell", pick: "first",
            images: ["assets/demos/overhead-barbell-press.webp"] },
          { name: "Front Raise", equipment: "Dumbbells / Plate", aliases: ["shoulders-rear-delts-front-raise"], pick: "alternative",
            images: ["assets/demos/front-raise.webp"] },
          { name: "Incline Bench Press", equipment: "Barbell", pick: "support",
            images: ["assets/demos/incline-bench-press.webp"] }
        ]
      },
      { label: "Lateral Delts",
        tip: "Cable and dumbbell raises are both good starting choices. A machine can provide support if you prefer a guided path.",
        exercises: [
          { name: "Dumbbell Lateral Raise", equipment: "Dumbbells", pick: "first",
            images: ["assets/demos/dumbbell-lateral-raise.webp"] },
          { name: "Cable Lateral Raise", equipment: "Cable Machine", pick: "first",
            images: ["assets/demos/cable-lateral-raise.webp"] },
          { name: "Machine Lateral Raise", equipment: "Machine", pick: "alternative",
            images: ["assets/demos/machine-lateral-raise.webp"] },
          { name: "Upright Row", equipment: "Barbell / Dumbbells", pick: "support",
            images: ["assets/demos/upright-row.webp"] }
        ]
      },
      { label: "Rear Delts",
        tip: "Reverse flies take the upper arms out to the sides. A wide-elbow row also works the upper back.",
        exercises: [
          { name: "Reverse Pec-Deck Fly", equipment: "Machine", pick: "first",
            images: ["assets/demos/machine-reverse-fly.webp"] },
          { name: "Bent-Over Reverse Fly", equipment: "Dumbbells", pick: "first" },
          { name: "Face Pull", equipment: "Cable Machine", pick: "alternative",
            images: ["assets/demos/face-pulls.webp"] },
          { name: "Chest-Supported Rear Delt Row", equipment: "Dumbbells / Bench", pick: "alternative" }
        ]
      }
    ]
  },
  {
    key: "core", label: "Core", emoji: "🎯", accent: "green",
    note: "Choose by movement. Curling the trunk, resisting rotation and keeping the back steady against extension are different skills.",
    muscles: [
      { label: "Trunk Flexion",
        tip: "Start with a floor crunch or adjust the load with a cable. A sit-up uses a larger range and also involves the hip flexors.",
        exercises: [
          { name: "Cable Crunch", equipment: "Cable Machine", pick: "first", id: "core-upper-abs-rectus-abdominis-cable-crunch",
            images: ["assets/demos/cable-crunch.webp"] },
          { name: "Standard Crunch", equipment: "Bodyweight", pick: "first", id: "core-upper-abs-rectus-abdominis-standard-crunch" },
          { name: "Weighted Decline Sit-Up", equipment: "Weight Plate / Bench", pick: "alternative", id: "core-upper-abs-rectus-abdominis-weighted-decline-sit-up" }
        ]
      },
      { label: "Obliques & Side Support",
        tip: "Use a side plank to resist sideways bending or a woodchopper to train rotation. Both challenge the obliques.",
        exercises: [
          { name: "Side Plank", equipment: "Bodyweight", pick: "first", id: "core-obliques-side-plank" },
          { name: "Cable Woodchopper", equipment: "Cable Machine", pick: "first", id: "core-obliques-cable-woodchopper" },
          { name: "Weighted Russian Twist", equipment: "Medicine Ball / Plate", pick: "alternative", id: "core-obliques-weighted-russian-twist" },
          { name: "Hanging Oblique Raise", equipment: "Pull-Up Bar", pick: "alternative", id: "core-obliques-hanging-oblique-raise" }
        ]
      },
      { label: "Pelvic Curls & Leg Raises",
        tip: "A reverse crunch curls the pelvis off the floor. In a hanging raise, the hip flexors lift the legs while the trunk controls swinging.",
        exercises: [
          { name: "Reverse Crunch", equipment: "Bodyweight", pick: "first", id: "core-lower-abs-hip-flexors-reverse-crunch" },
          { name: "Hanging Knee Raise", equipment: "Pull-Up Bar", pick: "first", id: "core-upper-abs-rectus-abdominis-hanging-knee-raise" },
          { name: "Captain's Chair Leg Raise", equipment: "Machine", pick: "alternative", id: "core-lower-abs-hip-flexors-captain-s-chair-leg-raise" },
          { name: "Lying Leg Raise", equipment: "Bodyweight", pick: "alternative", id: "core-lower-abs-hip-flexors-lying-leg-raise" },
          { name: "Hanging Leg Raise", equipment: "Pull-Up Bar", pick: "alternative", id: "core-lower-abs-hip-flexors-hanging-leg-raise" }
        ]
      },
      { label: "Anti-Rotation & Bracing",
        tip: "Use the Pallof press to resist turning. The dead bug, plank and rollout challenge your ability to resist arching your back.",
        exercises: [
          { name: "Pallof Press", equipment: "Cable Machine", pick: "first", id: "core-deep-core-anti-rotation-stability-pallof-press" },
          { name: "Dead Bug", equipment: "Mat", pick: "first" },
          { name: "Weighted Plank", equipment: "Weight vest", pick: "alternative", id: "core-deep-core-anti-rotation-stability-weighted-plank" },
          { name: "Ab Wheel Rollout", equipment: "Ab Wheel", pick: "alternative", id: "core-deep-core-anti-rotation-stability-ab-wheel-rollout" },
          { name: "Farmer's Carry", equipment: "Dumbbells / Kettlebells", pick: "support", id: "core-deep-core-anti-rotation-stability-farmer-s-carry",
            images: ["assets/demos/farmers-carry.webp"] }
        ]
      }
    ]
  },
  {
    key: "full-body", label: "Full Body", emoji: "🧍", accent: "pink",
    note: "These exercises train different qualities. Pick by goal and skill level. Learn technical lifts with a coach before adding speed or weight.",
    exercises: [
      { name: "Deadlift", equipment: "Barbell", purpose: "Strength",
        images: ["assets/demos/deadlift.webp"] },
      { name: "Kettlebell Swing", equipment: "Kettlebell", purpose: "Hip power" },
      { name: "Clean and Press", equipment: "Barbell", purpose: "Technical power" },
      { name: "Thruster", equipment: "Barbell / Dumbbells", purpose: "Strength endurance" },
      { name: "Burpee", equipment: "Bodyweight", purpose: "Conditioning" }
    ]
  },
  {
    key: "cooldown", label: "Cool-Down", emoji: "🌬️", accent: "cyan",
    note: "Reduce the pace gradually. Choose any stretches that feel comfortable. There is no required stretch for each muscle.",
    muscles: [
      { label: "General",
        exercises: [
          { name: "Walking Cool-Down", equipment: "Bodyweight" },
          { name: "Deep Breathing (Box Breathing)", equipment: "Bodyweight", id: "cooldown-must-after-every-session-deep-breathing-box-breathing" }
        ]
      },
      { label: "Back",
        exercises: [
          { name: "Child's Pose", equipment: "Bodyweight", id: "cooldown-must-after-back-child-s-pose" }
        ]
      },
      { label: "Biceps / Arms",
        exercises: [
          { name: "Biceps Wall Stretch", equipment: "Bodyweight", id: "cooldown-must-after-biceps-arms-biceps-wall-stretch" }
        ]
      },
      { label: "Chest",
        exercises: [
          { name: "Doorway Chest Stretch", equipment: "Bodyweight", id: "cooldown-must-after-chest-doorway-chest-stretch" }
        ]
      },
      { label: "Triceps",
        exercises: [
          { name: "Overhead Triceps Stretch", equipment: "Bodyweight", id: "cooldown-must-after-triceps-overhead-triceps-stretch" }
        ]
      },
      { label: "Legs",
        exercises: [
          { name: "Standing Quad Stretch", equipment: "Bodyweight", id: "cooldown-must-after-legs-standing-quad-stretch" },
          { name: "Seated Forward Fold (Hamstring Stretch)", equipment: "Bodyweight", id: "cooldown-must-after-legs-seated-forward-fold-hamstring-stretch" }
        ]
      },
      { label: "Shoulders",
        exercises: [
          { name: "Cross-Body Shoulder Stretch", equipment: "Bodyweight", id: "cooldown-must-after-shoulders-cross-body-shoulder-stretch" }
        ]
      },
      { label: "Core",
        exercises: [
          { name: "Cobra Stretch", equipment: "Bodyweight", id: "cooldown-must-after-core-cobra-stretch" }
        ]
      }
    ]
  }
];
