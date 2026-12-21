/* RUNNING_DATA entries share form cues in movement-guides.js.
   Keep explicit ids when editing names or groups so saved links still work.
   Picks are ordered by their role for the stated goal. Unranked lists use teaching order. */
window.RUNNING_DATA = [
  {
    key: "warmup", label: "Warm-Up", emoji: "🔥", accent: "orange",
    note: "Start at an easy pace and build gradually. For an easy run this may be enough. Before faster work, choose a mobility exercise and then try a technique drill.",
    muscles: [
      { label: "General Activation",
        exercises: [
          { name: "Brisk Walk / Light Jog", images: ["assets/running/walk.webp"], equipment: "Bodyweight",
            note: "Give yourself time to feel warm. A longer or more intense session may call for a longer warm-up." },
          { name: "Arm Circles (Forward & Backward)", images: ["assets/running/arm-circles.webp"], equipment: "Bodyweight",
            note: "Optional shoulder movement before settling into a relaxed arm swing." }
        ]
      },
      { label: "Dynamic Leg Mobility",
        exercises: [
          { name: "Ankle Mobility Rocks", images: ["assets/running/ankle-mobility-rocks.webp"], equipment: "Bodyweight",
            note: "Practice moving the knee over the foot while keeping the heel down." },
          { name: "Leg Swings (Front-to-Back & Lateral)", images: ["assets/running/leg-swings.webp"], equipment: "Bodyweight",
            note: "Start with small swings and increase the range only while you can stay balanced." },
          { name: "Walking Lunge with Twist", images: ["assets/running/walking-lunge-with-twist.webp"], equipment: "Bodyweight",
            note: "Opens the hip flexors and warms up the quads and glutes together in one move." }
        ]
      }
    ]
  },
  {
    key: "drills", label: "Running Drills", emoji: "🏃", accent: "green",
    note: "After an easy warm-up, choose one or two drills for your goal. Practice over a short, clear stretch of level ground. Walk back between attempts and stop when you lose rhythm.",
    muscles: [
      { label: "Marches & Skips",
        exercises: [
          { name: "A-March", images: ["assets/running/a-march.webp"], equipment: "Bodyweight", level: "Beginner",
            note: "Learn the knee lift and opposite arm swing at walking speed." },
          { name: "A-Skips", images: ["assets/running/a-skips.webp"], equipment: "Bodyweight", level: "Intermediate", id: "warmup-running-specific-drills-a-skips",
            note: "Add a light bounce once the A-march feels smooth. Return to marching if the rhythm breaks." },
          { name: "B-March", images: ["assets/running/b-march.webp"], equipment: "Bodyweight", level: "Intermediate",
            note: "Practice the leg extension slowly before adding a skip. Keep the movement small." },
          { name: "B-Skips", images: ["assets/running/b-skips.webp"], equipment: "Bodyweight", level: "Advanced",
            note: "Combine a steady A-skip rhythm with the sweep from the B-march. Avoid reaching the foot far ahead." }
        ]
      },
      { label: "Footwork & Rhythm",
        exercises: [
          { name: "Ankling", images: ["assets/running/ankling.webp"], equipment: "Bodyweight", level: "Beginner",
            note: "Practice short, quick steps with a low foot lift." },
          { name: "Calf Step-Overs", images: ["assets/running/calf-step-overs.webp"], equipment: "Bodyweight", level: "Intermediate",
            note: "Progress from ankle height to calf height without lengthening the step ahead of you." },
          { name: "High Knees", images: ["assets/running/high-knees.webp"], equipment: "Bodyweight", level: "Intermediate", id: "warmup-dynamic-leg-mobility-high-knees",
            note: "Practice alternating knee drive. Keep steps short and stay relaxed." },
          { name: "Butt Kicks", images: ["assets/running/butt-kicks.webp"], equipment: "Bodyweight", level: "Intermediate", id: "warmup-running-specific-drills-butt-kicks",
            note: "Practice heel recovery at an easy pace. Let the heel rise naturally." },
          { name: "Knee Step-Overs", images: ["assets/running/knee-step-overs.webp"], equipment: "Bodyweight", level: "Advanced",
            note: "Build on calf step-overs. Reduce the height if you start leaning back." }
        ]
      },
      { label: "Lateral Coordination",
        exercises: [
          { name: "Side Skips", images: ["assets/running/side-skips.webp"], equipment: "Bodyweight", level: "Intermediate",
            note: "Practice moving sideways while keeping your torso tall. Try both directions." },
          { name: "Carioca (Grapevine)", images: ["assets/running/carioca.webp"], equipment: "Bodyweight", level: "Advanced",
            note: "Learn the crossover pattern at walking speed before picking up the tempo." }
        ]
      },
      { label: "Speed Preparation",
        exercises: [
          { name: "Relaxed Strides", images: ["assets/running/relaxed-strides.webp"], equipment: "Bodyweight", level: "Intermediate",
            note: "Use after warming up for faster running. Leave room to slow down gradually and recover fully before repeating." },
          { name: "Straight-Leg Run", images: ["assets/running/straight-leg-run.webp"], equipment: "Bodyweight", level: "Advanced",
            note: "Start with a low, easy range. Stop if your hamstrings feel strained." },
          { name: "Wicket Runs", images: ["assets/running/wicket-runs.webp"], equipment: "Flat markers / mini hurdles", level: "Advanced",
            note: "A coach can adjust spacing to your natural stride. Start with flat markers and use a clear run-out area." }
        ]
      }
    ]
  },
  {
    key: "runners-legs", label: "Running Strength", emoji: "💪", accent: "cyan",
    note: "Pick movements to complement your running. First picks are practical starting options for strength training. Choose alternatives for your equipment, experience or balance needs.",
    muscles: [
      { label: "Quads",
        tip: "Use a goblet squat to train both legs together or a step-up for single-leg work. Add load only when the movement is steady.",
        exercises: [
          { name: "Goblet Squat", images: ["assets/running/goblet-squat.webp"], equipment: "Dumbbell / Kettlebell", pick: "first" },
          { name: "Step-Up", images: ["assets/running/step-up.webp"], equipment: "Step / optional dumbbells", pick: "first" },
          { name: "Bulgarian Split Squat", images: ["assets/running/bulgarian-split-squat.webp"], equipment: "Dumbbells", pick: "alternative" },
          { name: "Walking Lunge", images: ["assets/running/walking-lunge.webp"], equipment: "Dumbbells", pick: "alternative" }
        ]
      },
      { label: "Hamstrings",
        tip: "Pair a hip hinge with a knee curl for two different actions. The Nordic curl is a demanding option, so start with assistance.",
        exercises: [
          { name: "Romanian Deadlift", images: ["assets/running/romanian-deadlift.webp"], equipment: "Barbell / Dumbbells", pick: "first" },
          { name: "Seated Leg Curl", images: ["assets/running/seated-leg-curl.webp"], equipment: "Machine", pick: "first" },
          { name: "Single-Leg Romanian Deadlift", images: ["assets/running/single-leg-romanian-deadlift.webp"], equipment: "Dumbbells", pick: "alternative" },
          { name: "Glute-Ham Raise", images: ["assets/running/glute-ham-raise.webp"], equipment: "Machine", pick: "alternative" },
          { name: "Nordic Curl", images: ["assets/running/nordic-curl.webp"], equipment: "Mat / secure ankle support", pick: "support" }
        ]
      },
      { label: "Calves",
        tip: "Standing raises train with straight knees. Seated raises load the calves with bent knees. Single-leg raises add a balance challenge.",
        exercises: [
          { name: "Standing Calf Raise", images: ["assets/running/standing-calf-raise.webp"], equipment: "Bodyweight / Barbell", pick: "first" },
          { name: "Seated Calf Raise", images: ["assets/running/seated-calf-raise.webp"], equipment: "Machine", pick: "first" },
          { name: "Single-Leg Calf Raise", images: ["assets/running/single-leg-calf-raise.webp"], equipment: "Bodyweight", pick: "alternative" }
        ]
      },
      { label: "Glutes",
        tip: "Start with a bridge on the floor or use a hip thrust for a loaded option. Step-ups let you train each side separately.",
        exercises: [
          { name: "Glute Bridge", images: ["assets/running/glute-bridge.webp"], equipment: "Bodyweight", pick: "first" },
          { name: "Hip Thrust", images: ["assets/running/hip-thrust.webp"], equipment: "Barbell", pick: "first" },
          { name: "Single-Leg Hip Thrust", images: ["assets/running/single-leg-hip-thrust.webp"], equipment: "Bodyweight", pick: "alternative" },
          { name: "Step-Up", images: ["assets/running/step-up.webp"], equipment: "Step / optional dumbbells", pick: "alternative" }
        ]
      }
    ]
  },
  {
    key: "runners-knee", label: "Knee & Hip Strength", emoji: "🦵", accent: "pink",
    note: "These are general strength options, not a treatment plan for runner’s knee. Choose a comfortable range. Stop if a movement hurts and seek individual guidance for knee pain.",
    muscles: [
      { label: "Quad Strength",
        tip: "A wall sit uses a static hold. Step-ups and knee extensions train movement through a range you can adjust.",
        exercises: [
          { name: "Terminal Knee Extension", images: ["assets/running/terminal-knee-extension.webp"], equipment: "Resistance Band", id: "runners-knee-quad-strength-kneecap-stability-terminal-knee-extension" },
          { name: "Wall Sit", images: ["assets/running/wall-sit.webp"], equipment: "Wall", id: "runners-knee-quad-strength-kneecap-stability-wall-sit" },
          { name: "Step-Up", images: ["assets/running/step-up.webp"], equipment: "Step / optional dumbbells", id: "runners-knee-quad-strength-kneecap-stability-step-up" },
          { name: "Leg Extension", images: ["assets/running/leg-extension.webp"], equipment: "Machine", id: "runners-knee-quad-strength-kneecap-stability-leg-extension" }
        ]
      },
      { label: "Hip & Glute Stability",
        tip: "Choose side-lying work for a supported position or a band walk to practice control while standing.",
        exercises: [
          { name: "Clamshell", images: ["assets/running/clamshell.webp"], equipment: "Resistance Band" },
          { name: "Side-Lying Hip Abduction", images: ["assets/running/side-lying-hip-abduction.webp"], equipment: "Bodyweight / Ankle Weight" },
          { name: "Lateral Band Walk", images: ["assets/running/lateral-band-walk.webp"], equipment: "Resistance Band" },
          { name: "Single-Leg Glute Bridge", images: ["assets/running/single-leg-glute-bridge.webp"], equipment: "Bodyweight" }
        ]
      },
      { label: "Single-Leg Control",
        tip: "Use support as needed. A step-down emphasizes control at the knee, while a single-leg hinge shifts the emphasis toward the hip.",
        exercises: [
          { name: "Single-Leg Squat (Assisted)", images: ["assets/running/assisted-single-leg-squat.webp"], equipment: "Bodyweight" },
          { name: "Step-Down", images: ["assets/running/step-down.webp"], equipment: "Low step" },
          { name: "Single-Leg Romanian Deadlift", images: ["assets/running/single-leg-romanian-deadlift.webp"], equipment: "Bodyweight / Dumbbells" }
        ]
      }
    ]
  },
  {
    key: "cooldown", label: "Cool-Down", emoji: "🧘", accent: "violet",
    note: "Gradually bring your pace down to a walk. If you enjoy stretching, choose a comfortable hold for the areas you want to work on. Stretching is optional.",
    muscles: [
      { label: "Slow Down",
        exercises: [
          { name: "Walking Cool-Down", images: ["assets/running/walking-cool-down.webp"], equipment: "Bodyweight",
            note: "Let your breathing settle before stopping or moving into stretches." }
        ]
      },
      { label: "Quads & Hip Flexors",
        exercises: [
          { name: "Standing Quad Stretch", images: ["assets/running/standing-quad-stretch.webp"], equipment: "Bodyweight" },
          { name: "Kneeling Hip Flexor Stretch", images: ["assets/running/kneeling-hip-flexor-stretch.webp"], equipment: "Bodyweight" }
        ]
      },
      { label: "Hamstrings & Calves",
        exercises: [
          { name: "Standing Hamstring Stretch", images: ["assets/running/standing-hamstring-stretch.webp"], equipment: "Bodyweight" },
          { name: "Standing Calf Stretch", images: ["assets/running/standing-calf-stretch.webp"], equipment: "Bodyweight" }
        ]
      },
      { label: "Hips & Glutes",
        exercises: [
          { name: "Figure-4 Stretch", images: ["assets/running/figure-4-stretch.webp"], equipment: "Bodyweight" },
          { name: "Pigeon Pose", images: ["assets/running/pigeon-pose.webp"], equipment: "Bodyweight" }
        ]
      }
    ]
  }
];
