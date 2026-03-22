const scenes = {
    start: {
        background: "assets/images/bg_start.jpg",
        text: [
            "You wake up.",
 	        "blue everywhere.",
            "sky? ",
            "water?",
            "Your body sways.",
		    "The world won’t stay still.",
		    "Then it hits you.",
		    "You’re not on land.",
		    "You’re…... drifting.",
		    "Alone.",
		    "On a boat.",
		    "In the middle of nowhere."
        ],
        choices: [
            {text: "Look around", next: "scene_1_a"},
            {text: "Check pockets", next: "scene_1_b"},
            {text: "Try to rember", next: "scene_1_c"}
        ]
    },

    scene_1_c: {
        background: "assets/images/bg_start.jpg",
        text: [
            "You close your eyes….",
            "Trying to remember...",
		    "Faces… place… anything.",
		    "Nothing comes.",
		    "Just silence.",
		    ".......................",
		    "Then-",
		    "One-word surfaces. ",
            "{playerName}",
            "That's it.",
            "No past. No faces. No answers.",
            "Just your name…. and the ocean."
        ],
        choices: [
            {text: "Look around", next: "scene_1_a"},
            {text: "Check pockets", next: "scene_1_b"}
        ]
    }
};