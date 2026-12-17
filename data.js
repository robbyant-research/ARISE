// ARISE Project Page — Authoritative Paper Data & Media Configuration
// All numbers strictly match Tables 1–2 and Figures 1–4 of the paper.

window.ARISE_DATA = {
  demoChapters: [
    { id: "overview",   num: "01", label: "Overview",              time: 0.0,  end: 31.3 },
    { id: "rehearsal",  num: "02", label: "Action Rehearsal",      time: 33.3, end: 67.2 },
    { id: "simulation", num: "03", label: "Simulation",            time: 69.2, end: 79.5 },
    { id: "results",    num: "04", label: "Benchmarks & Ablation", time: 81.5, end: 94.6 },
    { id: "realworld",  num: "05", label: "Real-World Zero-Shot",  time: 96.6, end: 112.6 }
  ],

  walkthrough: {
    stages: [
      { id: "s1", name: "grasp",    turns: "Turn 1–2", focusTurn: null, role: "pass" },
      { id: "s2", name: "lower",    turns: "Turn 3",   focusTurn: 3,    role: "edit" },
      { id: "s3", name: "release",  turns: "Turn 4",   focusTurn: null, role: "pass" },
      { id: "s4", name: "grasp",    turns: "Turn 5",   focusTurn: 5,    role: "edit" },
      { id: "s5", name: "transfer", turns: "Turn 6",   focusTurn: null, role: "pass" },
      { id: "s6", name: "insert",   turns: "Turn 7",   focusTurn: 7,    role: "edit" },
      { id: "s7", name: "release",  turns: "Turn 8",   focusTurn: 8,    role: "continue" }
    ],
    turns: [
      {
        turn: 3,
        stageId: "s2",
        stage: "lower",
        title: "Turn 3 · lower",
        arm: "Left Arm",
        decision: "edit",
        decisionLabel: "Edit",
        summary: "Lower the mug an additional 4.1 cm.",
        sideTitle: "Side View (Y–Z, cm)",
        sceneImg: "assets/walkthrough/turn3_scene.jpg",
        steps: [
          {
            key: "grounding",
            badge: "Step 1",
            label: "3D Grounding",
            img: "assets/walkthrough/turn3_step1_grounding.png",
            note: "Query 3D coordinates of the mug rim and tabletop support height."
          },
          {
            key: "vla",
            badge: "Step 2",
            label: "VLA Proposal",
            img: "assets/walkthrough/turn3_step2_vla.png",
            note: "Frozen π₀.₅ proposes opening the gripper 4.1 cm above support — dropping the mug."
          },
          {
            key: "decision",
            badge: "Step 3",
            label: "VLM Edit",
            img: "assets/walkthrough/turn3_step3_decision.png",
            note: "ARISE keeps the gripper closed and extends vertical descent to z = 0.811 m until seated."
          }
        ],
        skill: {
          check: "Is the object approaching support, or still suspended and moving sideways?",
          edit:  "Reduce lateral motion and keep lowering until the pose supports release.",
          done:  "The object rests on the support surface while held, with no visible gap."
        },
        reasoning: {
          observation: "Left gripper holds the mug ~8 cm above the table; 3D grounding locates the seated base height.",
          rehearsal:   "The proposed chunk descends only ~4 cm before opening fingers (z = 0.852 m), which would drop and tip the mug.",
          decision:    "Edit — keep gripper closed and lower vertically to supported height (z = 0.811 m)."
        }
      },
      {
        turn: 5,
        stageId: "s4",
        stage: "grasp",
        title: "Turn 5 · grasp",
        arm: "Right Arm",
        decision: "edit",
        decisionLabel: "Edit",
        summary: "Shift 1.0 cm inward and 1.3 cm downward.",
        sideTitle: "Wall Cross-Section (R–Z, cm)",
        sceneImg: "assets/walkthrough/turn5_scene.jpg",
        steps: [
          {
            key: "grounding",
            badge: "Step 1",
            label: "3D Grounding",
            img: "assets/walkthrough/turn5_step1_grounding.png",
            note: "Query 3D locations of the upright mug rim and graspable inner/outer wall."
          },
          {
            key: "vla",
            badge: "Step 2",
            label: "VLA Proposal",
            img: "assets/walkthrough/turn5_step2_vla.png",
            note: "Proposed trajectory closes outside the rim arc at rim height (z = 0.825 m) — shallow miss."
          },
          {
            key: "decision",
            badge: "Step 3",
            label: "VLM Edit",
            img: "assets/walkthrough/turn5_step3_decision.png",
            note: "ARISE shifts +1.0 cm inward, lowers 1.3 cm below the lip to straddle the wall, closes, and test-lifts +3 cm."
          }
        ],
        skill: {
          check: "Do the approaching fingers align around a usable part rather than an edge?",
          edit:  "Correct lateral centering and descent depth around the mug before closing.",
          done:  "The object moves together with the closed gripper when the hand moves."
        },
        reasoning: {
          observation: "Right gripper approaches the upright mug rim from the outside.",
          rehearsal:   "The VLA proposal closes outside the measured rim arc at z = 0.825 m, risking an empty pinch.",
          decision:    "Edit — shift 1.0 cm inward and 1.3 cm downward to straddle the wall, close, and verify with a +3 cm lift."
        }
      },
      {
        turn: 7,
        stageId: "s6",
        stage: "insert",
        title: "Turn 7 · insert",
        arm: "Right Arm",
        decision: "edit",
        decisionLabel: "Edit",
        summary: "Advance the mug 2.6 cm along the peg.",
        sideTitle: "Side View (Y–Z, cm)",
        sceneImg: "assets/walkthrough/turn7_scene.jpg",
        steps: [
          {
            key: "grounding",
            badge: "Step 1",
            label: "3D Grounding",
            img: "assets/walkthrough/turn7_step1_grounding.png",
            note: "Query 3D coordinates of the mug handle loop and the free tip of the rack peg."
          },
          {
            key: "vla",
            badge: "Step 2",
            label: "VLA Proposal",
            img: "assets/walkthrough/turn7_step2_vla.png",
            note: "VLA advances too little along +Y and opens early before the loop clears the peg tip."
          },
          {
            key: "decision",
            badge: "Step 3",
            label: "VLM Edit",
            img: "assets/walkthrough/turn7_step3_decision.png",
            note: "ARISE keeps grip closed, guides the handle loop over the peg tip, and advances +2.6 cm along the shaft."
          }
        ],
        skill: {
          check: "Will the opening pass over the fixture's free end without hitting an edge?",
          edit:  "Carry the loop over the free end, then follow the shaft inward while closed.",
          done:  "The fixture visibly passes through the opening in more than one view."
        },
        reasoning: {
          observation: "Mug handle is aligned near the rack peg tip but not yet threaded onto the shaft.",
          rehearsal:   "The proposed chunk under-shoots in +Y and opens fingers prematurely, which would drop the mug off the tip.",
          decision:    "Edit — keep grip closed and advance 2.6 cm inward along the peg axis until visibly threaded."
        }
      },
      {
        turn: 8,
        stageId: "s7",
        stage: "release",
        title: "Turn 8 · release",
        arm: "Right Arm",
        decision: "continue",
        decisionLabel: "Continue",
        summary: "Accept the proposed release unchanged.",
        sideTitle: "Side View (Y–Z, cm)",
        sceneImg: "assets/walkthrough/turn8_scene.jpg",
        steps: [
          {
            key: "grounding",
            badge: "Step 1",
            label: "3D Grounding",
            img: "assets/walkthrough/turn8_step1_grounding.png",
            note: "Verify peg shaft position relative to the handle opening across head and wrist views."
          },
          {
            key: "vla",
            badge: "Step 2",
            label: "VLA Proposal",
            img: "assets/walkthrough/turn8_step2_vla.png",
            note: "Frozen π₀.₅ opens fingers smoothly in place and withdraws cleanly along the exit vector."
          },
          {
            key: "decision",
            badge: "Step 3",
            label: "VLM Continue",
            img: "assets/walkthrough/turn8_step3_decision.png",
            note: "Physical safety check passes — ARISE executes the 50-step VLA chunk unchanged."
          }
        ],
        skill: {
          check: "Is the handle seated past the rod tip so opening lets it settle securely?",
          edit:  "If uncertain, advance farther onto the rod; once seated, open smoothly.",
          done:  "The gripper is open and the object stays supported in the intended pose."
        },
        reasoning: {
          observation: "The peg shaft visibly passes ~3 cm through the mug handle loop.",
          rehearsal:   "The VLA proposal opens the gripper in place without dragging the handle and retreats cleanly.",
          decision:    "Continue — accept and execute the proposed VLA chunk unchanged."
        }
      }
    ]
  },

  simGallery: [
    {
      id: "rt_stack_bowls",
      benchmark: "robotwin",
      benchLabel: "RoboTwin 2.0 Hard",
      policy: "π₀.₅ + ARISE",
      title: "Stack Bowls Three",
      stages: "grasp → transfer → place → stack",
      video: "assets/videos/sim_rt_stack_bowls.mp4"
    },
    {
      id: "rt_dump_bin",
      benchmark: "robotwin",
      benchLabel: "RoboTwin 2.0 Hard",
      policy: "π₀.₅ + ARISE",
      title: "Dump Bin Bigbin",
      stages: "grasp → lift → tilt & pour → place",
      video: "assets/videos/sim_rt_dump_bin.mp4"
    },
    {
      id: "rt_place_shoes",
      benchmark: "robotwin",
      benchLabel: "RoboTwin 2.0 Hard",
      policy: "π₀.₅ + ARISE",
      title: "Place Dual Shoes",
      stages: "bimanual grasp → align → place",
      video: "assets/videos/sim_rt_place_shoes.mp4"
    },
    {
      id: "rd_fold_clothes",
      benchmark: "robodojo",
      benchLabel: "RoboDojo",
      policy: "InternW0-Δ + ARISE",
      title: "Fold Clothes",
      stages: "grasp corners → fold → flatten",
      video: "assets/videos/sim_rd_fold_clothes.mp4"
    },
    {
      id: "rd_pour_liquid",
      benchmark: "robodojo",
      benchLabel: "RoboDojo",
      policy: "InternW0-Δ + ARISE",
      title: "Pour Liquid into Cup",
      stages: "grasp → align spout → tilt & pour",
      video: "assets/videos/sim_rd_pour_liquid.mp4"
    },
    {
      id: "rd_insert_tubes",
      benchmark: "robodojo",
      benchLabel: "RoboDojo",
      policy: "InternW0-Δ + ARISE",
      title: "Insert Tubes",
      stages: "grasp → align opening → insert → release",
      video: "assets/videos/sim_rd_insert_tubes.mp4"
    }
  ],

  skillTree: {
    categories: [
      { id: "pick_place",  name: "Pick & Place",     count: "32 tasks" },
      { id: "long_horizon", name: "Long Horizon",    count: "28 tasks" },
      { id: "articulated", name: "Deformable & Pour", count: "32 tasks" }
    ],
    tasks: [
      {
        id: "hanging_mug",
        name: "hanging_mug",
        cat: "long_horizon",
        bench: "RoboTwin · Zero-Shot Real",
        modules: ["grasp", "lower", "transfer", "insert", "release"],
        note: "Two-arm re-grasp and peg threading; same evolved skill transfers zero-shot to physical Franka FR3."
      },
      {
        id: "stack_bowls",
        name: "stack_bowls_three",
        cat: "pick_place",
        bench: "RoboTwin 2.0 Hard",
        modules: ["grasp", "transfer", "lower", "release"],
        note: "Sequential nesting of three bowls requiring centered vertical lowering before release."
      },
      {
        id: "dump_bin",
        name: "dump_bin_bigbin",
        cat: "articulated",
        bench: "RoboTwin 2.0 Hard",
        modules: ["grasp", "transfer", "pour", "release"],
        note: "Lift small bin over container mouth and pitch past pouring angle without rim collision."
      },
      {
        id: "fold_clothes",
        name: "fold_clothes",
        cat: "articulated",
        bench: "RoboDojo · Zero-Shot Real",
        modules: ["grasp", "transfer", "fold", "release"],
        note: "Bimanual garment edge grasping and symmetric folding; transfers zero-shot to real dual-arm robot."
      },
      {
        id: "insert_tubes",
        name: "insert_tubes",
        cat: "long_horizon",
        bench: "RoboDojo",
        modules: ["grasp", "transfer", "insert", "release"],
        note: "Reuses the same `insert` stage module from RoboTwin with coaxial alignment checks."
      }
    ],
    modules: [
      {
        id: "grasp",
        name: "grasp",
        sharedCount: "89 / 92 tasks",
        check: "Are fingers centered around a graspable wall/body rather than clipping an edge?",
        edit:  "Refine lateral alignment and descent depth before closing; add a short test-lift.",
        done:  "Object translates cleanly with the closed gripper."
      },
      {
        id: "lower",
        name: "lower",
        sharedCount: "64 / 92 tasks",
        check: "Does the proposal descend all the way to support before opening?",
        edit:  "Suppress sideways drift and keep gripper closed until seated on the support surface.",
        done:  "Object rests stably on support with zero visible drop gap."
      },
      {
        id: "transfer",
        name: "transfer",
        sharedCount: "84 / 92 tasks",
        check: "Does the transit path maintain vertical clearance above tabletop obstacles?",
        edit:  "Raise transit arc or adjust approach heading while holding the grasp secure.",
        done:  "Held object arrives aligned above the target zone."
      },
      {
        id: "insert",
        name: "insert",
        sharedCount: "31 / 92 tasks",
        check: "Will the opening clear the fixture tip without edge strike or premature release?",
        edit:  "Align opening over free tip, then advance inward along the fixture axis while closed.",
        done:  "Fixture visibly passes through the opening in multiple views."
      },
      {
        id: "pour",
        name: "pour / tilt",
        sharedCount: "14 / 92 tasks",
        check: "Is the container mouth centered inside the target opening before tilting?",
        edit:  "Shift spout over target center and increase roll/pitch smoothly until contents empty.",
        done:  "Contents transfer into target container without rim spill."
      },
      {
        id: "fold",
        name: "fold",
        sharedCount: "9 / 92 tasks",
        check: "Do both grippers hold opposing garment corners and crease evenly across the midline?",
        edit:  "Synchronize bimanual arc height and landing targets so layers lie flat.",
        done:  "Folded garment edge aligns cleanly with the opposite hem."
      },
      {
        id: "release",
        name: "release",
        sharedCount: "91 / 92 tasks",
        check: "Is the object stably supported or seated so opening will not drop or snag it?",
        edit:  "Open fingers in place and withdraw smoothly along a collision-free retreat axis.",
        done:  "Gripper clears the workspace while object remains in its target pose."
      }
    ]
  },

  realShowcase: [
    {
      group: "Precision",
      items: [
        {
          id: "hang_mug_1",
          title: "Hang Mug I",
          fullTitle: "Hang Mug on Rack · Trial 1 (5 / 5)",
          desc: "Zero-shot transfer from the RoboTwin skill tree with active right-wrist camera inspection before release.",
          video: "assets/videos/real_hang_mug.mp4",
          poster: "assets/videos/real_hang_mug.jpg",
          thumb: "assets/videos/thumb_hang_mug.jpg"
        },
        {
          id: "hang_mug_2",
          title: "Hang Mug II",
          fullTitle: "Hang Mug on Rack · Trial 2 (5 / 5)",
          desc: "Generalizes zero-shot across randomized mug and rack placements on the dual-arm Franka FR3.",
          video: "assets/videos/real_hang_mug_2.mp4",
          poster: "assets/videos/real_hang_mug_2.jpg",
          thumb: "assets/videos/thumb_hang_mug_2.jpg"
        }
      ]
    },
    {
      group: "Deformable & Granular",
      items: [
        {
          id: "fold_clothes",
          title: "Fold Clothes",
          fullTitle: "Fold Clothes (5 / 5)",
          desc: "Zero-shot transfer from the RoboDojo skill tree: bimanual corner grasping, symmetric folding, and stage verification.",
          video: "assets/videos/real_fold_clothes.mp4",
          poster: "assets/videos/real_fold_clothes.jpg",
          thumb: "assets/videos/thumb_fold_clothes.jpg"
        },
        {
          id: "pour_sand",
          title: "Pour Sand",
          fullTitle: "Pour Granular Sand (Zero-Shot)",
          desc: "Aligns the bowl rim over the target plate, tilts smoothly to pour granular sand, and sets the bowl back down.",
          video: "assets/videos/real_pour_sand.mp4",
          poster: "assets/videos/real_pour_sand.jpg",
          thumb: "assets/videos/thumb_pour_sand.jpg"
        }
      ]
    },
    {
      group: "Bimanual Pick & Place",
      items: [
        {
          id: "stack_bowls",
          title: "Stack Bowls",
          fullTitle: "Stack Bowls (Zero-Shot)",
          desc: "Centers and lowers one bowl cleanly into the other before release using shared grasp and lower stage modules.",
          video: "assets/videos/real_stack_bowls.mp4",
          poster: "assets/videos/real_stack_bowls.jpg",
          thumb: "assets/videos/thumb_stack_bowls.jpg"
        },
        {
          id: "place_basket",
          title: "Place in Basket",
          fullTitle: "Place Object in Basket (Zero-Shot)",
          desc: "Two-stage bimanual coordination: right arm drops the object into the wooden box, then left arm lifts the box.",
          video: "assets/videos/real_place_basket.mp4",
          poster: "assets/videos/real_place_basket.jpg",
          thumb: "assets/videos/thumb_place_basket.jpg"
        }
      ]
    }
  ],

  benchmarks: {
    robotwin: {
      title: "RoboTwin 2.0 Hard (50 Tasks, 500 Test Episodes)",
      subtitle: "π₀.₅ + ARISE",
      accent: "#A31F34",
      yMin: 65,
      yMax: 104,
      ticks: [70, 80, 90, 100],
      baseIdx: 2,
      gainLabel: "+17.4 pp",
      items: [
        { name: "Spotter",       short: "Spotter",     type: "Agent + VLA", success: 71.8, extra: "7.1 min/ep", ours: false },
        { name: "GPT-6.2 Astra", short: "GPT-6.2",     type: "VLM",         success: 72.0, extra: "11.8 min/ep", ours: false },
        { name: "π₀.₅ (Base)",   short: "π₀.₅ (Base)", type: "Frozen VLA",  success: 76.8, extra: "3.1 min/ep", ours: false, base: true },
        { name: "Harness VLA",   short: "Harness VLA", type: "Agent + VLA", success: 84.6, extra: "8.3 min/ep", ours: false },
        { name: "π₀.₅ + ARISE",  short: "ARISE",       type: "Agent + VLA", success: 94.2, extra: "6.7 min/ep", ours: true }
      ]
    },
    robodojo: {
      title: "RoboDojo (42 Tasks, 5 Generalization Dimensions)",
      subtitle: "InternW0-Δ + ARISE",
      accent: "#0F766E",
      yMin: 15,
      yMax: 70,
      ticks: [20, 35, 50, 65],
      baseIdx: 0,
      gainLabel: "+34.1 pp",
      items: [
        { name: "InternW0-Δ",       short: "InternW0-Δ", type: "Frozen WAM",  success: 24.0, extra: "Score 30.8", ours: false, base: true },
        { name: "GPT-6.2 Astra",    short: "GPT-6.2",    type: "VLM",         success: 26.2, extra: "Score 34.5", ours: false },
        { name: "Spotter",          short: "Spotter",    type: "Agent + VLA", success: 36.5, extra: "Score 43.3", ours: false },
        { name: "WorldScape R²SI",  short: "R²SI",       type: "Agent",       success: 39.4, extra: "Score 46.6", ours: false },
        { name: "RoboDawn",         short: "RoboDawn",   type: "Agent",       success: 47.2, extra: "Score 54.6", ours: false },
        { name: "InternW0-Δ + ARISE", short: "ARISE",    type: "Agent + WAM", success: 58.1, extra: "Score 64.6", ours: true }
      ]
    }
  },

  evolution: {
    robotwin: [
      { iter: "Base", val: 76.8 },
      { iter: "T₁",   val: 87.2 },
      { iter: "T₂",   val: 92.4 },
      { iter: "T₃",   val: 94.2 }
    ],
    robodojo: [
      { iter: "Base", val: 24.0 },
      { iter: "T₁",   val: 46.7 },
      { iter: "T₂",   val: 53.3 },
      { iter: "T₃",   val: 58.1 }
    ]
  },

  ablations: [
    { id: "full",   name: "ARISE (full)",  short: "ARISE",         success: 90.0, path: 22.9, turns: 8.94,  role: "ours",      color: "#0F766E" },
    { id: "skill",  name: "w/o Skill",     short: "w/o Skill",     success: 80.0, path: 28.4, turns: 10.03, role: "other",     color: "#94A3B8" },
    { id: "vla",    name: "w/o VLA",       short: "w/o VLA",       success: 78.0, path: 36.4, turns: 12.55, role: "focus_vla", color: "#4F46E5" },
    { id: "reh",    name: "w/o Rehearsal", short: "w/o Rehearsal", success: 75.0, path: 36.5, turns: 13.37, role: "focus_reh", color: "#A31F34" },
    { id: "locate", name: "w/o 3D Locate", short: "w/o 3D",        success: 74.0, path: 27.7, turns: 13.73, role: "other",     color: "#94A3B8" }
  ],

  bibtex: `@article{huang2026arise,
  title={ARISE: Rehearsing Robot Actions with a Self-Evolving Stage-Structured Skill Tree},
  author={Huang, Mu and Hu, Yubin and Xing, Liangjun and Ren, Kerui and Lu, Tao and Dai, Bo and Xu, Yinghao},
  journal={arXiv preprint arXiv:2612.XXXXX},
  year={2026}
}`
};
