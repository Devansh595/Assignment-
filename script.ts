
type Gender = "Male" | "Female" | "Other";
type VehicleType = "Cycle" | "MotorCycle" | "Four Wheelers";
type Plan = "daily" | "monthly" | "yearly";
type CurrencyCode = "INR" | "USD";

interface EmployeeData {
    name: string;
    gender: Gender | "";
    email: string;
    password: string;
    contact: string;
    empId: string;
}

interface VehicleData {
    name: string;
    type: VehicleType | "";
    number: string;
    empId: string;
    identification: string;
}

interface PriceInfo {
    rate: number;
    symbol: string;
}

// Safely retrieve HTML elements.
// This also gives TypeScript the correct element type.

function getElement<T extends HTMLElement>(id: string): T {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(`HTML element with id "${id}" was not found.`);
    }

    return element as T;
}

function escapeHTML(value: string): string {
    return value.replace(/[&<>"']/g, character => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// INITIAL DATA

const empData: EmployeeData = {
    name: "",
    gender: "",
    email: "",
    password: "",
    contact: "",
    empId: ""
};

const vehData: VehicleData = {
    name: "",
    type: "",
    number: "",
    empId: "",
    identification: ""
};

// EMPLOYEE REGISTRATION

const empSteps = [
    "name",
    "gender",
    "email",
    "password",
    "confirmPassword",
    "contact"
] as const;

type EmployeeStep = typeof empSteps[number];

let currentEmpStep = 0;

const empCard = getElement<HTMLElement>("empCard");
const empLabel = getElement<HTMLElement>("empLabel");
const empContainer = getElement<HTMLElement>("empFieldContainer");
const empError = getElement<HTMLElement>("empError");
const empSummary = getElement<HTMLElement>("empSummary");

function renderEmpStep(): void {
    const step: EmployeeStep = empSteps[currentEmpStep];

    empError.textContent = "";

    if (step === "gender") {
        empLabel.textContent =
            `Hello ${empData.name.split(" ")[0]}! Select your gender`;

        empContainer.innerHTML = `
            <div class="radio-group">
                <label>
                    <input type="radio" name="gender" value="Male">
                    Male
                </label>

                <label>
                    <input type="radio" name="gender" value="Female">
                    Female
                </label>

                <label>
                    <input type="radio" name="gender" value="Other">
                    Other
                </label>
            </div>

            <button id="empNextBtn" type="button">Next</button>
        `;

        getElement<HTMLButtonElement>("empNextBtn")
            .addEventListener("click", handleEmpNext);

        return;
    }

    const fields: Record<
        Exclude<EmployeeStep, "gender">,
        { label: string; type: string; placeholder: string }
    > = {
        name: {
            label: "Enter your name",
            type: "text",
            placeholder: "Enter your full name"
        },
        email: {
            label: "Enter your email",
            type: "email",
            placeholder: "john@gmail.com"
        },
        password: {
            label: "Create a password",
            type: "password",
            placeholder: "Create a strong password"
        },
        confirmPassword: {
            label: "Confirm your password",
            type: "password",
            placeholder: "Re-enter your password"
        },
        contact: {
            label: "Enter contact number",
            type: "tel",
            placeholder: "9876543210"
        }
    };

    const field = fields[step];

    empLabel.textContent = field.label;

    empContainer.innerHTML = `
        <input
            type="${field.type}"
            id="empInput"
            placeholder="${field.placeholder}"
        >
    `;

    const input = getElement<HTMLInputElement>("empInput");

    input.focus();

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            handleEmpNext();
        }
    });

    if (step === "password") {
        input.addEventListener("input", () => {
            checkPassword(input);
        });
    }
}

function checkPassword(input: HTMLInputElement): void {
    const value = input.value;

    input.classList.remove(
        "pwd-weak",
        "pwd-normal",
        "pwd-strong"
    );

    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[^A-Za-z0-9]/.test(value);

    if (
        value.length >= 8 &&
        hasUpper &&
        hasLower &&
        hasNumber &&
        hasSymbol
    ) {
        input.classList.add("pwd-strong");
    } else if (value.length >= 6) {
        input.classList.add("pwd-normal");
    } else if (value.length > 0) {
        input.classList.add("pwd-weak");
    }
}

function handleEmpNext(): void {
    empError.textContent = "";

    const step = empSteps[currentEmpStep];

    if (step === "gender") {
        const selectedGender = document.querySelector(
            'input[name="gender"]:checked'
        ) as HTMLInputElement | null;

        if (!selectedGender) {
            empError.textContent = "Please select your gender.";
            return;
        }

        empData.gender = selectedGender.value as Gender;
    } else {
        const value = getElement<HTMLInputElement>("empInput")
            .value.trim();

        switch (step) {
            case "name":
                if (value.length < 2 || /\d/.test(value)) {
                    empError.textContent = "Enter a valid name.";
                    return;
                }

                empData.name = value;
                break;

            case "email":
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
                    empError.textContent = "Enter a valid email.";
                    return;
                }

                empData.email = value;
                break;

            case "password":
                if (
                    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(value)
                ) {
                    empError.textContent =
                        "Password must contain uppercase, lowercase, number, symbol and at least 8 characters.";
                    return;
                }

                empData.password = value;
                break;

            case "confirmPassword":
                if (value !== empData.password) {
                    empError.textContent = "Passwords do not match.";
                    return;
                }
                break;

            case "contact":
                if (!/^\d{9,15}$/.test(value)) {
                    empError.textContent = "Enter a valid contact number.";
                    return;
                }

                empData.contact = value;
                break;
        }
    }

    currentEmpStep++;

    if (currentEmpStep < empSteps.length) {
        renderEmpStep();
    } else {
        completeEmployee();
    }
}

function completeEmployee(): void {
    empData.empId =
        "EMP-" + Math.floor(1000 + Math.random() * 9000);

    empCard.classList.add("hidden");
    empSummary.classList.remove("hidden");

    empSummary.innerHTML = `
        Employee Registered Successfully!
        <br>Name: <strong>${escapeHTML(empData.name)}</strong>
        <br>Employee ID: <strong>${escapeHTML(empData.empId)}</strong>
    `;

    getElement<HTMLElement>("vehCard").classList.remove("hidden");

    renderVehStep();
}

// VEHICLE REGISTRATION

const vehSteps = [
    "vehName",
    "vehType",
    "vehNumber",
    "empId",
    "identification"
] as const;

type VehicleStep = typeof vehSteps[number];

let currentVehStep = 0;

const vehLabel = getElement<HTMLElement>("vehLabel");
const vehContainer = getElement<HTMLElement>("vehFieldContainer");
const vehError = getElement<HTMLElement>("vehError");

function renderVehStep(): void {
    const step: VehicleStep = vehSteps[currentVehStep];

    vehError.textContent = "";

    const labels: Record<VehicleStep, string> = {
        vehName: "Enter vehicle name",
        vehType: "Select vehicle type",
        vehNumber: "Enter vehicle number",
        empId: "Confirm employee ID",
        identification: "Vehicle identification details"
    };

    vehLabel.textContent = labels[step];

    let fieldHTML = "";

    switch (step) {
        case "vehName":
            fieldHTML = `
                <input
                    type="text"
                    id="vehInput"
                    placeholder="e.g. Honda City"
                >
            `;
            break;

        case "vehType":
            fieldHTML = `
                <select id="vehInput">
                    <option value="">Select vehicle type</option>
                    <option value="Cycle">Cycle</option>
                    <option value="MotorCycle">MotorCycle</option>
                    <option value="Four Wheelers">Four Wheelers</option>
                </select>
            `;
            break;

        case "vehNumber":
            fieldHTML = `
                <input
                    type="text"
                    id="vehInput"
                    placeholder="RJ14 AB 1234"
                >
            `;
            break;

        case "empId":
            fieldHTML = `
                <input
                    type="text"
                    id="vehInput"
                    value="${escapeHTML(empData.empId)}"
                >
            `;
            break;

        case "identification":
            fieldHTML = `
                <textarea
                    id="vehInput"
                    rows="3"
                    placeholder="Color, scratches, stickers"
                ></textarea>
            `;
            break;
    }

    vehContainer.innerHTML = fieldHTML;

    const input = getElement<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("vehInput");

    input.focus();

    if (input instanceof HTMLInputElement) {
        input.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                handleVehNext();
            }
        });
    }

    const button = document.createElement("button");

    button.type = "button";
    button.textContent =
        step === "identification" ? "Submit Vehicle" : "Next";

    button.addEventListener("click", handleVehNext);

    vehContainer.appendChild(button);
}

function handleVehNext(): void {
    vehError.textContent = "";

    const step = vehSteps[currentVehStep];

    const input = getElement<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("vehInput");

    const value = input.value.trim();

    switch (step) {
        case "vehName":
            if (value.length < 2) {
                vehError.textContent = "Enter a valid vehicle name.";
                return;
            }

            vehData.name = value;
            break;

        case "vehType":
            if (
                value !== "Cycle" &&
                value !== "MotorCycle" &&
                value !== "Four Wheelers"
            ) {
                vehError.textContent = "Select vehicle type.";
                return;
            }

            vehData.type = value;
            break;

        case "vehNumber":
            if (value.length < 4) {
                vehError.textContent = "Enter a valid vehicle number.";
                return;
            }

            vehData.number = value.toUpperCase();
            break;

        case "empId":
            if (value !== empData.empId) {
                vehError.textContent = "Employee ID does not match.";
                return;
            }

            vehData.empId = value;
            break;

        case "identification":
            if (value.length < 3) {
                vehError.textContent =
                    "Enter vehicle identification details.";
                return;
            }

            vehData.identification = value;
            break;
    }

    currentVehStep++;

    if (currentVehStep < vehSteps.length) {
        renderVehStep();
    } else {
        completeVehicle();
    }
}

function completeVehicle(): void {
    getElement<HTMLElement>("vehCard").classList.add("hidden");

    const summary = getElement<HTMLElement>("vehSummary");

    summary.classList.remove("hidden");

    summary.innerHTML = `
        Vehicle Added Successfully!
        <br>Vehicle: <strong>${escapeHTML(vehData.name)}</strong>
        <br>Type: ${escapeHTML(vehData.type)}
        <br>Number: ${escapeHTML(vehData.number)}
    `;

    getElement<HTMLElement>("passCard").classList.remove("hidden");

    renderPricingPlans();
}

// PARKING PRICING

const pricing: Record<VehicleType, Record<Plan, number>> = {
    Cycle: {
        daily: 5,
        monthly: 100,
        yearly: 500
    },

    MotorCycle: {
        daily: 10,
        monthly: 200,
        yearly: 1000
    },

    "Four Wheelers": {
        daily: 20,
        monthly: 500,
        yearly: 3500
    }
};

const currency: Record<CurrencyCode, PriceInfo> = {
    INR: {
        rate: 1,
        symbol: "₹"
    },

    USD: {
        rate: 0.012,
        symbol: "$"
    }
};

let selectedPlan: Plan | null = null;

const planGrid = getElement<HTMLElement>("planGrid");
const currencySelect = getElement<HTMLSelectElement>("currencySelect");

function renderPricingPlans(): void {
    if (!vehData.type) {
        return;
    }

    const selectedCurrency =
        currency[currencySelect.value as CurrencyCode];

    const prices = pricing[vehData.type];

    const plans: Plan[] = ["daily", "monthly", "yearly"];

    planGrid.innerHTML = plans.map(plan => {
        const price = (
            prices[plan] * selectedCurrency.rate
        ).toFixed(2);

        return `
            <div
                class="plan-box ${selectedPlan === plan ? "selected" : ""}"
                data-plan="${plan}"
            >
                <h4>${plan}</h4>
                <div class="plan-price">
                    ${selectedCurrency.symbol}${price}
                </div>
            </div>
        `;
    }).join("");
}

planGrid.addEventListener("click", event => {
    const target = event.target as HTMLElement;

    const box = target.closest(".plan-box") as HTMLElement | null;

    if (!box) {
        return;
    }

    const plan = box.dataset.plan;

    if (
        plan !== "daily" &&
        plan !== "monthly" &&
        plan !== "yearly"
    ) {
        return;
    }

    selectedPlan = plan;

    renderPricingPlans();
});

currencySelect.addEventListener("change", renderPricingPlans);

// GENERATE PARKING PASS

const getPassBtn = getElement<HTMLButtonElement>("getPassBtn");
const passError = getElement<HTMLElement>("passError");
const receipt = getElement<HTMLElement>("finalReceipt");

getPassBtn.addEventListener("click", () => {
    passError.textContent = "";

    if (!selectedPlan) {
        passError.textContent = "Please select a parking plan.";
        return;
    }

    if (!vehData.type) {
        passError.textContent = "Vehicle type is missing.";
        return;
    }

    const selectedCurrency =
        currency[currencySelect.value as CurrencyCode];

    const inrPrice = pricing[vehData.type][selectedPlan];

    const finalPrice = (
        inrPrice * selectedCurrency.rate
    ).toFixed(2);

    const savedPriceUSD = (
        inrPrice * currency.USD.rate
    ).toFixed(2);

    const passId =
        `${empData.empId}-${Date.now().toString().slice(-6)}`;

    const passRecord = {
        passId,
        employeeId: empData.empId,
        vehicleNumber: vehData.number,
        vehicleType: vehData.type,
        plan: selectedPlan,
        finalPrice,
        currency: currencySelect.value,
        savedAmountUSD: savedPriceUSD
    };

    console.log("Parking Pass Record:", passRecord);

    receipt.classList.remove("hidden");

    receipt.innerHTML = `
        <div class="pass-header">
            <div class="pass-brand">
                <div class="pass-logo">🅿</div>

                <div>
                    <h3>METACUBE PARKING</h3>
                    <div class="pass-subtitle">
                        Official Parking Pass
                    </div>
                </div>
            </div>

            <span class="pass-status">● ACTIVE</span>
        </div>

        <div class="pass-number">
            <span>PASS ID</span>
            <strong>${escapeHTML(passId)}</strong>
        </div>

        <div class="pass-details">
            <div class="pass-section-title">
                PASS HOLDER DETAILS
            </div>

            <div class="pass-info-grid">
                <div class="pass-info-item">
                    <span>EMPLOYEE NAME</span>
                    <strong>${escapeHTML(empData.name)}</strong>
                </div>

                <div class="pass-info-item">
                    <span>EMPLOYEE ID</span>
                    <strong>${escapeHTML(empData.empId)}</strong>
                </div>

                <div class="pass-info-item">
                    <span>VEHICLE NAME</span>
                    <strong>${escapeHTML(vehData.name)}</strong>
                </div>

                <div class="pass-info-item">
                    <span>VEHICLE TYPE</span>
                    <strong>${escapeHTML(vehData.type)}</strong>
                </div>

                <div class="pass-info-item">
                    <span>VEHICLE NUMBER</span>
                    <strong>${escapeHTML(vehData.number)}</strong>
                </div>

                <div class="pass-info-item">
                    <span>SUBSCRIPTION PLAN</span>
                    <strong>${selectedPlan.toUpperCase()}</strong>
                </div>
            </div>
        </div>

        <div class="pass-footer">
            <div class="pass-price-label">
                TOTAL PARKING FEE
            </div>

            <div class="pass-price">
                ${selectedCurrency.symbol}${finalPrice}
            </div>

            <div class="pass-savings">
                Saved Amount (USD): $${savedPriceUSD}
            </div>
        </div>

        <div class="pass-bottom">
            <span>METACUBE PARKING SYSTEM</span>
            <span>VALID PASS • ACTIVE</span>
        </div>
    `;
});

// START APPLICATION

renderEmpStep();
