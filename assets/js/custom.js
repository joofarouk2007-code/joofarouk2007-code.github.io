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