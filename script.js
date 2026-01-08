const steps = document.querySelectorAll(".step");
const forms = document.querySelectorAll(".form");
const nextBtns = document.querySelectorAll(".next");
const prevBtns = document.querySelectorAll(".prev");

let currentForm = 0;


forms[currentForm].style.display = "flex";
updateSteps();

function updateSteps() {
    steps.forEach((step, index) => {
        step.classList.toggle("active", index <= currentForm);
    });
}

function validateForm1() {
    if (!fname.value.trim()) {
        alert("First Name is required");
        return false;
    }
    if (!lname.value.trim()) {
        alert("Last Name is required");
        return false;
    }
    if (!email.value.trim()) {
        alert("Email is required");
        return false;
    }

    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        alert("Enter a valid email address");
        return false;
    }

    if (!contact.value.trim()) {
        alert("Contact number is required");
        return false;
    }

    if (contact.value.length < 10) {
        alert("Contact number must be at least 10 digits");
        return false;
    }

    if (!password.value.trim()) {
        alert("Password is required");
        return false;
    }

    return true;
}


function validateForm2() {
    const education =
        document.querySelector('input[name="educ"]:checked');

    if (!education) {
        alert("Please select your education");
        return false;
    }

    if (!Course.value.trim()) {
        alert("Course / Stream is required");
        return false;
    }

    if (!College.value.trim()) {
        alert("College name is required");
        return false;
    }

    if (!University.value.trim()) {
        alert("University / Board is required");
        return false;
    }

    return true;
}


function validateForm3() {
    if (!experience.value.trim()) {
        alert("Experience is required");
        return false;
    }

    if (experience.value < 0) {
        alert("Experience cannot be negative");
        return false;
    }

    if (!company.value.trim()) {
        alert("Company name is required");
        return false;
    }

    return true;
}


nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {

        let isValid = true;

        if (currentForm === 0) isValid = validateForm1();
        if (currentForm === 1) isValid = validateForm2();
        if (currentForm === 2) isValid = validateForm3();

        if (!isValid) return;

        forms[currentForm].style.display = "none";
        currentForm++;
        forms[currentForm].style.display = "flex";
        updateSteps();
    });
});


prevBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        forms[currentForm].style.display = "none";
        currentForm--;
        forms[currentForm].style.display = "flex";
        updateSteps();
    });
});

document.querySelector(".submit").addEventListener("click", () => {
    if (!verify.checked) {
        alert("Please confirm verification before submitting");
        return;
    }

    const education =
        document.querySelector('input[name="educ"]:checked')?.value;

    const data = {
        firstName: fname.value,
        lastName: lname.value,
        email: email.value,
        contact: contact.value,
        password: password.value,
        course: Course.value,
        education,
        college: College.value,
        university: University.value,
        experience: experience.value,
        company: company.value,
        verify: verify.checked
    };

    localStorage.setItem("onboardingData", JSON.stringify(data));
    alert("Successfully submitted ✅");
});
