// Shared behavior for all pages
document.addEventListener("DOMContentLoaded", function () {
  // Set current year in footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Form validation only runs on join page
  const joinForm = document.getElementById("joinForm");
  if (!joinForm) {
    return; // no form on this page, stop here
  }

  // Variables + arrays 
  const membershipTypes = ["Essential", "Coaching+", "Premium 24/7"];
  const allowedGoals = ["Build strength", "Lose weight", "Improve endurance", "General fitness"];

  // Helper functions (functions + selection statements)
  function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  function isValidPhone(phone) {
    // digits only, 10 digits long (e.g., 5551234567)
    const digitsOnly = phone.replace(/\D/g, "");
    return digitsOnly.length === 10;
  }

  function isValidAge(ageNumber) {
    // reasonable range: 13–100
    return Number.isInteger(ageNumber) && ageNumber >= 13 && ageNumber <= 100;
  }

  joinForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const errors = []; // array for error messages

    // Get values
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const ageStr = document.getElementById("age").value.trim();
    const membershipType = document.getElementById("membershipType").value;
    const goal = document.getElementById("goal").value;
    const message = document.getElementById("message").value.trim();
    const startDate = document.getElementById("startDate").value.trim();
    const contactMethod = document.getElementById("contactMethod").value;

    // Use a loop to check required fields
    const requiredFields = [
      { id: "fullName", label: "Full Name", value: fullName },
      { id: "email", label: "Email", value: email },
      { id: "phone", label: "Phone", value: phone },
      { id: "age", label: "Age", value: ageStr },
      { id: "membershipType", label: "Membership Type", value: membershipType },
      { id: "goal", label: "Goal", value: goal },
      { id: "message", label: "Message / Fitness Goals", value: message },
      { id: "startDate", label: "Preferred Start Date", value: startDate },
      { id: "contactMethod", label: "Preferred Contact Method", value: contactMethod }
    ];

    for (let i = 0; i < requiredFields.length; i++) {
      const field = requiredFields[i];
      if (!field.value) {
        errors.push(field.label + " is required.");
      }
    }

    // Extra checks
    if (email && !isValidEmail(email)) {
      errors.push("Please enter a valid email address.");
    }

    if (phone && !isValidPhone(phone)) {
      errors.push("Phone number must be 10 digits (numbers only).");
    }

    if (ageStr) {
      const ageNumber = parseInt(ageStr, 10);
      if (!isValidAge(ageNumber)) {
        errors.push("Age must be a number between 13 and 100.");
      }
    }

    // Check membership type against allowed array (arrays + selection)
    if (membershipType && membershipTypes.indexOf(membershipType) === -1) {
      errors.push("Please choose a valid membership type from the list.");
    }

    // Check goal against allowed goals array
    if (goal && allowedGoals.indexOf(goal) === -1) {
      errors.push("Please select a valid goal from the menu.");
    }

    // DOM access & modification
    const errorDiv = document.getElementById("formErrors");
    const successDiv = document.getElementById("formSuccess");

    errorDiv.innerHTML = "";
    successDiv.textContent = "";

    if (errors.length > 0) {
      // Build an unordered list of errors using a loop
      let listHtml = "<ul>";
      for (let i = 0; i < errors.length; i++) {
        listHtml += "<li>" + errors[i] + "</li>";
      }
      listHtml += "</ul>";

      errorDiv.innerHTML = listHtml;
      errorDiv.style.display = "block";
    } else {
      errorDiv.style.display = "none";
      successDiv.textContent =
        "Thanks, " + fullName + "! Your membership registration has been submitted.";
      // Clear the form after successful "submission"
      joinForm.reset();
    }
  });
});
// -------- Workout of the Day Generator --------
document.addEventListener("DOMContentLoaded", () => {
  const wodBtn = document.getElementById("wodBtn");
  const wodFocus = document.getElementById("wodFocus");
  const wodNameEl = document.querySelector(".wod-name");
  const wodDetailsEl = document.querySelector(".wod-details");

  // If we're not on the Programs page, do nothing
  if (!wodBtn || !wodFocus || !wodNameEl || !wodDetailsEl) return;

  // Arrays of workouts for each focus
  const workouts = {
    strength: [
      {
        name: "Full-Body Strength",
        details: [
          "Back Squat – 4 sets of 6 reps",
          "Bench Press – 4 sets of 6 reps",
          "Bent-Over Row – 3 sets of 8 reps",
          "Plank – 3 x 30 seconds"
        ]
      },
      {
        name: "Upper Body Push",
        details: [
          "Incline Dumbbell Press – 4 x 8",
          "Overhead Press – 3 x 8",
          "Push-Ups – 3 x max reps",
          "Triceps Dips – 3 x 10"
        ]
      }
    ],
    hiit: [
      {
        name: "Row & Bike Blitz",
        details: [
          "Row: 30 seconds hard / 30 seconds easy x 8",
          "Bike: 20 seconds sprint / 40 seconds easy x 6",
          "Cool-down walk: 5–10 minutes"
        ]
      },
      {
        name: "Bodyweight HIIT Circuit",
        details: [
          "10 Burpees",
          "20 Air Squats",
          "15 Mountain Climbers (each side)",
          "30 seconds Rest – repeat 4–6 rounds"
        ]
      }
    ],
    weightloss: [
      {
        name: "Cardio & Core Mix",
        details: [
          "Treadmill Walk: 10 minutes, incline 3–5%",
          "Kettlebell Swings – 3 x 15",
          "Walking Lunges – 3 x 12 each leg",
          "Russian Twists – 3 x 20 total"
        ]
      },
      {
        name: "Strength for Fat Loss",
        details: [
          "Goblet Squats – 3 x 12",
          "Dumbbell Bench – 3 x 10",
          "Lat Pulldown – 3 x 12",
          "Farmer’s Carry – 3 x 30 seconds"
        ]
      }
    ]
  };

  // "Any" pulls from all categories
  function getWorkoutPool(focus) {
    if (focus === "any") {
      return [
        ...workouts.strength,
        ...workouts.hiit,
        ...workouts.weightloss
      ];
    }
    return workouts[focus];
  }

  // Run when the button is clicked (no form submit at all)
  wodBtn.addEventListener("click", () => {
    const focus = wodFocus.value; // "any", "strength", "hiit", "weightloss"
    const pool = getWorkoutPool(focus);

    // Pick a random workout from the pool
    const randomIndex = Math.floor(Math.random() * pool.length);
    const chosenWorkout = pool[randomIndex];

    // Update the text on the page
    wodNameEl.textContent = chosenWorkout.name;

    // Clear previous details
    wodDetailsEl.innerHTML = "";

    // Add new list items
    chosenWorkout.details.forEach(step => {
      const li = document.createElement("li");
      li.textContent = step;
      wodDetailsEl.appendChild(li);
    });
  });
});