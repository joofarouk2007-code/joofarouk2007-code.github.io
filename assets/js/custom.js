document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const firstNameInput = document.getElementById("firstName");
  const lastNameInput = document.getElementById("lastName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const addressInput = document.getElementById("address");
  const rating1Input = document.getElementById("ratingDesign");
  const rating2Input = document.getElementById("ratingContent");
  const rating3Input = document.getElementById("ratingOverall");

  const submitBtn = document.getElementById("submit-btn");
  const clearBtn = document.getElementById("clear-btn");
  const outputBox = document.getElementById("form-output");

  // Helper to show or clear error messages
  function setFieldState(input, errorMessage) {
    const errorEl = document.getElementById(`${input.id}-error`);
    if (errorMessage) {
      input.classList.add("is-invalid");
      if (errorEl) errorEl.textContent = errorMessage;
      return false;
    } else {
      input.classList.remove("is-invalid");
      if (errorEl) errorEl.textContent = "";
      return true;
    }
  }

  // Individual field validators
  function validateName(input, label) {
    const val = input.value.trim();
    if (!val) return setFieldState(input, `${label} is required.`);
    if (!/^[A-Za-zÀ-ž]+$/.test(val)) {
      return setFieldState(input, `${label} must contain letters only.`);
    }
    return setFieldState(input, "");
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) return setFieldState(emailInput, "Email address is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return setFieldState(emailInput, "Please enter a valid email address.");
    }
    return setFieldState(emailInput, "");
  }

  function validateAddress() {
    const val = addressInput.value.trim();
    if (!val) return setFieldState(addressInput, "Address is required.");
    return setFieldState(addressInput, "");
  }

  function validateRating(input) {
    const raw = input.value.trim();
    if (!raw) return setFieldState(input, "Rating is required.");
    const num = Number(raw);
    if (!Number.isInteger(num) || num < 1 || num > 10) {
      return setFieldState(input, "Enter a whole number from 1 to 10.");
    }
    return setFieldState(input, "");
  }

  // Real-time Lithuanian phone number formatting: +370 6xx xxxxx
  function formatLithuanianPhone(rawValue) {
    let digits = rawValue.replace(/\D/g, "");
    if (!digits) return "";

    // Normalize leading 86... or 6... to 3706...
    if (digits.startsWith("86")) {
      digits = "370" + digits.slice(1);
    } else if (digits.startsWith("6")) {
      digits = "370" + digits;
    } else if (!digits.startsWith("370")) {
      digits = "370" + digits;
    }

    // Limit to 11 digits total (370 + 8 digits)
    digits = digits.slice(0, 11);

    let formatted = "+" + digits.slice(0, 3);
    if (digits.length > 3) {
      formatted += " " + digits.slice(3, 6);
    }
    if (digits.length > 6) {
      formatted += " " + digits.slice(6, 11);
    }
    return formatted;
  }

  function validatePhone() {
    const val = phoneInput.value.trim();
    if (!val) return setFieldState(phoneInput, "Phone number is required.");
    if (!/^\+370 6\d{2} \d{5}$/.test(val)) {
      return setFieldState(phoneInput, "Format must be +370 6xx xxxxx.");
    }
    return setFieldState(phoneInput, "");
  }

  // Check all fields to enable/disable Submit button
  function updateSubmitButtonState() {
    const isFirstValid =
      firstNameInput.value.trim() !== "" &&
      /^[A-Za-zÀ-ž]+$/.test(firstNameInput.value.trim());
    const isLastValid =
      lastNameInput.value.trim() !== "" &&
      /^[A-Za-zÀ-ž]+$/.test(lastNameInput.value.trim());
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      emailInput.value.trim()
    );
    const isPhoneValid = /^\+370 6\d{2} \d{5}$/.test(phoneInput.value.trim());
    const isAddressValid = addressInput.value.trim() !== "";

    const r1 = Number(rating1Input.value);
    const r2 = Number(rating2Input.value);
    const r3 = Number(rating3Input.value);
    const areRatingsValid =
      rating1Input.value.trim() !== "" &&
      Number.isInteger(r1) &&
      r1 >= 1 &&
      r1 <= 10 &&
      rating2Input.value.trim() !== "" &&
      Number.isInteger(r2) &&
      r2 >= 1 &&
      r2 <= 10 &&
      rating3Input.value.trim() !== "" &&
      Number.isInteger(r3) &&
      r3 >= 1 &&
      r3 <= 10;

    submitBtn.disabled = !(
      isFirstValid &&
      isLastValid &&
      isEmailValid &&
      isPhoneValid &&
      isAddressValid &&
      areRatingsValid
    );
  }

  // Attach real-time input listeners
  firstNameInput.addEventListener("input", () => {
    validateName(firstNameInput, "First name");
    updateSubmitButtonState();
  });

  lastNameInput.addEventListener("input", () => {
    validateName(lastNameInput, "Last name");
    updateSubmitButtonState();
  });

  emailInput.addEventListener("input", () => {
    validateEmail();
    updateSubmitButtonState();
  });

  phoneInput.addEventListener("input", () => {
    phoneInput.value = formatLithuanianPhone(phoneInput.value);
    validatePhone();
    updateSubmitButtonState();
  });

  addressInput.addEventListener("input", () => {
    validateAddress();
    updateSubmitButtonState();
  });

  [rating1Input, rating2Input, rating3Input].forEach((ratingInput) => {
    ratingInput.addEventListener("input", () => {
      validateRating(ratingInput);
      updateSubmitButtonState();
    });
  });

  // Handle form submission
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    const ratingDesign = Number(rating1Input.value);
    const ratingContent = Number(rating2Input.value);
    const ratingOverall = Number(rating3Input.value);

    const formData = {
      firstName,
      lastName,
      email,
      phone,
      address,
      ratings: {
        design: ratingDesign,
        content: ratingContent,
        overall: ratingOverall,
      },
    };

    // Output JavaScript object to browser console
    console.log("Submitted Contact Form Data:", formData);

    // Calculate average rating
    const average = ((ratingDesign + ratingContent + ratingOverall) / 3).toFixed(2);

    // Display values and average below the form
    outputBox.innerHTML = `
      <p><strong>First name:</strong> ${firstName}</p>
      <p><strong>Last name:</strong> ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone number:</strong> ${phone}</p>
      <p><strong>Address:</strong> ${address}</p>
      <p><strong>Website Design Rating:</strong> ${ratingDesign} / 10</p>
      <p><strong>Content Clarity Rating:</strong> ${ratingContent} / 10</p>
      <p><strong>Overall Experience Rating:</strong> ${ratingOverall} / 10</p>
      <div class="average-result">${firstName} ${lastName}: ${average}</div>
    `;
    outputBox.style.display = "block";
  });

  // Handle Clear button click
  clearBtn.addEventListener("click", () => {
    form.reset();

    [
      firstNameInput,
      lastNameInput,
      emailInput,
      phoneInput,
      addressInput,
      rating1Input,
      rating2Input,
      rating3Input,
    ].forEach((input) => setFieldState(input, ""));

    outputBox.innerHTML = "";
    outputBox.style.display = "none";
    submitBtn.disabled = true;
  });
});

/* =========================================================
   Laboratory Work 12: Interactive User Competency Progress Module
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const listPlanned = document.getElementById("ucp-list-planned");
  const listProgress = document.getElementById("ucp-list-progress");
  const listCompleted = document.getElementById("ucp-list-completed");

  // Only execute on pages that contain the Kanban board (about.html)
  if (!listPlanned || !listProgress || !listCompleted) return;

  const STORAGE_KEY = "youssif_ucp_skills_v1";

  // Initial array of 7 skills (20–80 XP each, total pool = 365 XP >= 300 XP)
  const initialSkills = [
    { id: 1, name: "Neural Networks Basics", status: "Planned", xp: 40, icon: "bi-cpu" },
    { id: 2, name: "REST API Integration", status: "Planned", xp: 35, icon: "bi-cloud-arrow-up" },
    { id: 3, name: "JavaScript DOM & Events", status: "In Progress", xp: 50, icon: "bi-filetype-js" },
    { id: 4, name: "MATLAB Data Visualization", status: "In Progress", xp: 45, icon: "bi-graph-up" },
    { id: 5, name: "HTML & CSS Layout", status: "Completed", xp: 60, icon: "bi-code-slash" },
    { id: 6, name: "Python Data Structures", status: "Completed", xp: 70, icon: "bi-diagram-3" },
    { id: 7, name: "C++ Algorithms", status: "Completed", xp: 65, icon: "bi-terminal" },
  ];

  // Function 1: Load skills from Local Storage or use initial defaults
  function loadSkillsData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.warn("Could not parse saved skills from Local Storage:", e);
      }
    }
    return initialSkills.map((skill) => ({ ...skill }));
  }

  // Function 2: Save current skills state to Local Storage
  function saveSkillsData(skillsList) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(skillsList));
  }

  let skills = loadSkillsData();

  // Function 3: Dynamically render skill cards into the 3 Kanban categories
  function renderSkillCards() {
    listPlanned.innerHTML = "";
    listProgress.innerHTML = "";
    listCompleted.innerHTML = "";

    let countPlanned = 0;
    let countProgress = 0;
    let countCompleted = 0;

    skills.forEach((skill) => {
      const card = document.createElement("div");
      card.className = "ucp-skill-card";

      const statusClass =
        skill.status === "Completed"
          ? "status-completed"
          : skill.status === "In Progress"
          ? "status-progress"
          : "status-planned";

      card.innerHTML = `
        <div class="ucp-skill-title">
          <i class="bi ${skill.icon || "bi-code-square"}"></i>
          <h5>${skill.name}</h5>
        </div>
        <div class="ucp-skill-meta">
          <select class="ucp-status-select ${statusClass}" aria-label="Change status for ${skill.name}">
            <option value="Planned" ${skill.status === "Planned" ? "selected" : ""}>Planned</option>
            <option value="In Progress" ${skill.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option value="Completed" ${skill.status === "Completed" ? "selected" : ""}>Completed</option>
          </select>
          <span class="ucp-xp-tag">${skill.xp} XP</span>
        </div>
      `;

      // Attach status change handler
      const selectEl = card.querySelector(".ucp-status-select");
      selectEl.addEventListener("change", (event) => {
        handleStatusChange(skill.id, event.target.value);
      });

      if (skill.status === "Planned") {
        listPlanned.appendChild(card);
        countPlanned++;
      } else if (skill.status === "In Progress") {
        listProgress.appendChild(card);
        countProgress++;
      } else if (skill.status === "Completed") {
        listCompleted.appendChild(card);
        countCompleted++;
      }
    });

    document.getElementById("ucp-count-planned").textContent = `${countPlanned} ${countPlanned === 1 ? "skill" : "skills"}`;
    document.getElementById("ucp-count-progress").textContent = `${countProgress} ${countProgress === 1 ? "skill" : "skills"}`;
    document.getElementById("ucp-count-completed").textContent = `${countCompleted} ${countCompleted === 1 ? "skill" : "skills"}`;
  }

  // Function 4: Recalculate Earned XP, Level, Rank, and Level-to-Level Progress Bar
  function updateProgressAndLevel() {
    const earnedXP = skills
      .filter((skill) => skill.status === "Completed")
      .reduce((sum, skill) => sum + skill.xp, 0);

    let level = 1;
    let rank = "Beginner";
    let minXP = 0;
    let maxXP = 50;
    let nextLabel = "Progress to Level 2 (Trainee)";

    if (earnedXP >= 300) {
      level = 4;
      rank = "Professional";
      minXP = 300;
      maxXP = 300;
      nextLabel = "Maximum Level Reached (Professional)";
    } else if (earnedXP >= 150) {
      level = 3;
      rank = "Specialist";
      minXP = 150;
      maxXP = 300;
      nextLabel = "Progress to Level 4 (Professional)";
    } else if (earnedXP >= 50) {
      level = 2;
      rank = "Trainee";
      minXP = 50;
      maxXP = 150;
      nextLabel = "Progress to Level 3 (Specialist)";
    }

    let percentage = 100;
    let progressText = `100% (${earnedXP} XP — Max Level)`;

    if (level < 4) {
      percentage = Math.round(((earnedXP - minXP) / (maxXP - minXP)) * 100);
      progressText = `${percentage}% (${earnedXP} / ${maxXP} XP)`;
    }

    document.getElementById("ucp-total-xp").textContent = `${earnedXP} XP`;
    document.getElementById("ucp-level").textContent = `Level ${level}`;
    document.getElementById("ucp-rank").textContent = rank;
    document.getElementById("ucp-progress-label").textContent = nextLabel;
    document.getElementById("ucp-progress-text").textContent = progressText;
    document.getElementById("ucp-xp-bar-fill").style.width = `${percentage}%`;
  }

  // Function 5: Recalculate Skill Statistics
  function updateStatistics() {
    const totalSkills = skills.length;
    const completedSkills = skills.filter((skill) => skill.status === "Completed").length;
    const completionRate = totalSkills > 0 ? Math.round((completedSkills / totalSkills) * 100) : 0;

    document.getElementById("ucp-stat-total").textContent = totalSkills;
    document.getElementById("ucp-stat-completed").textContent = completedSkills;
    document.getElementById("ucp-stat-rate").textContent = `${completionRate}%`;
  }

  // Orchestrator function when a skill status changes
  function handleStatusChange(skillId, newStatus) {
    const targetSkill = skills.find((s) => s.id === skillId);
    if (!targetSkill) return;

    targetSkill.status = newStatus;
    saveSkillsData(skills);
    renderModule();
  }

  function renderModule() {
    renderSkillCards();
    updateProgressAndLevel();
    updateStatistics();
  }

  // Initial render on page load
  renderModule();
});