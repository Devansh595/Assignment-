
type Gender = "Male" | "Female" | "Other";

type VehicleType =
    | "Cycle"
    | "MotorCycle"
    | "Four Wheelers";

type Plan = "daily" | "monthly" | "yearly";

type CurrencyCode = "INR" | "USD";

interface PriceInfo {
    rate: number;
    symbol: string;
}

// ---------- HELPER FUNCTIONS ----------

function getElement<T extends HTMLElement>(id: string): T {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(`Element with id "${id}" was not found.`);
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


// CLASS  EMPLOYEE

class Employee {
    private readonly employeeId: string;

    private name: string;
    private gender: Gender | "";
    private email: string;
    private password: string;
    private contact: string;

    constructor() {
        this.employeeId =
            "EMP-" + Math.floor(1000 + Math.random() * 9000);

        this.name = "";
        this.gender = "";
        this.email = "";
        this.password = "";
        this.contact = "";
    }

    setName(name: string): void {
        this.name = name;
    }

    setGender(gender: Gender): void {
        this.gender = gender;
    }

    setEmail(email: string): void {
        this.email = email;
    }

    setPassword(password: string): void {
        this.password = password;
    }

    setContact(contact: string): void {
        this.contact = contact;
    }

    getName(): string {
        return this.name;
    }

    getGender(): Gender | "" {
        return this.gender;
    }

    getEmail(): string {
        return this.email;
    }

    getContact(): string {
        return this.contact;
    }

    getEmployeeId(): string {
        return this.employeeId;
    }

    getEmployeeDetails(): string {
        return `
            Employee Registered Successfully!
            <br>Name: <strong>${escapeHTML(this.name)}</strong>
            <br>Employee ID: <strong>${escapeHTML(this.employeeId)}</strong>
        `;
    }

    validateName(name: string): boolean {
        return name.length >= 2 && !/\d/.test(name);
    }

    validateEmail(email: string): boolean {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    }

    validatePassword(password: string): boolean {
        return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password);
    }

    validateContact(contact: string): boolean {
        return /^\d{9,15}$/.test(contact);
    }
}

// CLASS 2: VEHICLE

class Vehicle {
    private name: string;
    private type: VehicleType | "";
    private number: string;
    private employeeId: string;
    private identification: string;

    constructor(employeeId: string) {
        this.name = "";
        this.type = "";
        this.number = "";
        this.employeeId = employeeId;
        this.identification = "";
    }

    setName(name: string): void {
        this.name = name;
    }

    setType(type: VehicleType): void {
        this.type = type;
    }

    setNumber(number: string): void {
        this.number = number.toUpperCase();
    }

    setIdentification(identification: string): void {
        this.identification = identification;
    }

    getName(): string {
        return this.name;
    }

    getType(): VehicleType | "" {
        return this.type;
    }

    getNumber(): string {
        return this.number;
    }

    getEmployeeId(): string {
        return this.employeeId;
    }

    getIdentification(): string {
        return this.identification;
    }

    validateName(name: string): boolean {
        return name.length >= 2;
    }

    validateNumber(number: string): boolean {
        return number.length >= 4;
    }

    validateIdentification(details: string): boolean {
        return details.length >= 3;
    }

    getVehicleDetails(): string {
        return `
            Vehicle Added Successfully!
            <br>Vehicle: <strong>${escapeHTML(this.name)}</strong>
            <br>Type: ${escapeHTML(this.type)}
            <br>Number: ${escapeHTML(this.number)}
        `;
    }
}

// ==========================================
// CLASS 3: PARKING PASS
// ==========================================

class ParkingPass {
    private readonly employee: Employee;
    private readonly vehicle: Vehicle;
    private readonly passId: string;

    private selectedPlan: Plan | null;
    private currencyCode: CurrencyCode;

    private readonly pricing: Record<VehicleType, Record<Plan, number>> = {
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

    private readonly currencies: Record<CurrencyCode, PriceInfo> = {
        INR: {
            rate: 1,
            symbol: "₹"
        },

        USD: {
            rate: 0.012,
            symbol: "$"
        }
    };

    constructor(employee: Employee, vehicle: Vehicle) {
        this.employee = employee;
        this.vehicle = vehicle;

        this.passId =
            `${employee.getEmployeeId()}-${Date.now().toString().slice(-6)}`;

        this.selectedPlan = null;
        this.currencyCode = "INR";
    }

    setPlan(plan: Plan): void {
        this.selectedPlan = plan;
    }

    setCurrency(currency: CurrencyCode): void {
        this.currencyCode = currency;
    }

    getSelectedPlan(): Plan | null {
        return this.selectedPlan;
    }

    getCurrency(): CurrencyCode {
        return this.currencyCode;
    }

    getPlans(): Plan[] {
        return ["daily", "monthly", "yearly"];
    }

    getPrice(plan: Plan): number {
        const vehicleType = this.vehicle.getType();

        if (!vehicleType) {
            throw new Error("Vehicle type has not been selected.");
        }

        return (
            this.pricing[vehicleType][plan] *
            this.currencies[this.currencyCode].rate
        );
    }

    getPriceSymbol(): string {
        return this.currencies[this.currencyCode].symbol;
    }

    getFinalPrice(): number {
        if (!this.selectedPlan) {
            throw new Error("Please select a parking plan.");
        }

        return this.getPrice(this.selectedPlan);
    }

    getSavedAmountUSD(): number {
        if (!this.selectedPlan) {
            throw new Error("Please select a parking plan.");
        }

        const vehicleType = this.vehicle.getType();

        if (!vehicleType) {
            throw new Error("Vehicle type is missing.");
        }

        return (
            this.pricing[vehicleType][this.selectedPlan] *
            this.currencies.USD.rate
        );
    }

    generatePass(): string {
        if (!this.selectedPlan) {
            throw new Error("Please select a parking plan.");
        }

        const finalPrice = this.getFinalPrice().toFixed(2);
        const savedUSD = this.getSavedAmountUSD().toFixed(2);

        const record = {
            passId: this.passId,
            employeeId: this.employee.getEmployeeId(),
            vehicleNumber: this.vehicle.getNumber(),
            vehicleType: this.vehicle.getType(),
            plan: this.selectedPlan,
            finalPrice,
            currency: this.currencyCode,
            savedAmountUSD: savedUSD
        };

        console.log("Parking Pass Record:", record);

        return `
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
                <strong>${escapeHTML(this.passId)}</strong>
            </div>

            <div class="pass-details">
                <div class="pass-section-title">
                    PASS HOLDER DETAILS
                </div>

                <div class="pass-info-grid">
                    <div class="pass-info-item">
                        <span>EMPLOYEE NAME</span>
                        <strong>${escapeHTML(this.employee.getName())}</strong>
                    </div>

                    <div class="pass-info-item">
                        <span>EMPLOYEE ID</span>
                        <strong>${escapeHTML(this.employee.getEmployeeId())}</strong>
                    </div>

                    <div class="pass-info-item">
                        <span>VEHICLE NAME</span>
                        <strong>${escapeHTML(this.vehicle.getName())}</strong>
                    </div>

                    <div class="pass-info-item">
                        <span>VEHICLE TYPE</span>
                        <strong>${escapeHTML(this.vehicle.getType())}</strong>
                    </div>

                    <div class="pass-info-item">
                        <span>VEHICLE NUMBER</span>
                        <strong>${escapeHTML(this.vehicle.getNumber())}</strong>
                    </div>

                    <div class="pass-info-item">
                        <span>SUBSCRIPTION PLAN</span>
                        <strong>${this.selectedPlan.toUpperCase()}</strong>
                    </div>
                </div>
            </div>

            <div class="pass-footer">
                <div class="pass-price-label">
                    TOTAL PARKING FEE
                </div>

                <div class="pass-price">
                    ${this.getPriceSymbol()}${finalPrice}
                </div>

                <div class="pass-savings">
                    Saved Amount (USD): $${savedUSD}
                </div>
            </div>

            <div class="pass-bottom">
                <span>METACUBE PARKING SYSTEM</span>
                <span>VALID PASS • ACTIVE</span>
            </div>
        `;
    }
}




class ParkingApplication {
    private employee: Employee;
    private vehicle: Vehicle | null;
    private parkingPass: ParkingPass | null;

    private employeeSteps = [
        "name",
        "gender",
        "email",
        "password",
        "confirmPassword",
        "contact"
    ] as const;

    private vehicleSteps = [
        "vehName",
        "vehType",
        "vehNumber",
        "empId",
        "identification"
    ] as const;

    private currentEmployeeStep = 0;
    private currentVehicleStep = 0;

    private employeePassword = "";

    constructor() {
        this.employee = new Employee();
        this.vehicle = null;
        this.parkingPass = null;

        this.initialize();
    }

    private initialize(): void {
        this.renderEmployeeStep();

        getElement<HTMLButtonElement>("getPassBtn")
            .addEventListener("click", () => this.handleGeneratePass());

        getElement<HTMLSelectElement>("currencySelect")
            .addEventListener("change", () => this.handleCurrencyChange());

        getElement<HTMLElement>("planGrid")
            .addEventListener("click", event => this.handlePlanSelection(event));
    }

    // ---------- EMPLOYEE FORM ----------

    private renderEmployeeStep(): void {
        const step = this.employeeSteps[this.currentEmployeeStep];

        const label = getElement<HTMLElement>("empLabel");
        const container = getElement<HTMLElement>("empFieldContainer");

        getElement<HTMLElement>("empError").textContent = "";

        if (step === "gender") {
            label.textContent =
                `Hello ${this.employee.getName().split(" ")[0]}! Select your gender`;

            container.innerHTML = `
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
                .addEventListener("click", () => this.handleEmployeeNext());

            return;
        }

        const fields: Record<
            Exclude<typeof step, "gender">,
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

        label.textContent = field.label;

        container.innerHTML = `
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
                event.preventDefault();
                this.handleEmployeeNext();
            }
        });

        if (step === "password") {
            input.addEventListener("input", () => this.checkPassword(input));
        }
    }

    private checkPassword(input: HTMLInputElement): void {
        const password = input.value;

        input.classList.remove(
            "pwd-weak",
            "pwd-normal",
            "pwd-strong"
        );

        const strong =
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /\d/.test(password) &&
            /[^A-Za-z0-9]/.test(password);

        if (strong) {
            input.classList.add("pwd-strong");
        } else if (password.length >= 6) {
            input.classList.add("pwd-normal");
        } else if (password.length > 0) {
            input.classList.add("pwd-weak");
        }
    }

    private handleEmployeeNext(): void {
        const step = this.employeeSteps[this.currentEmployeeStep];

        const error = getElement<HTMLElement>("empError");

        error.textContent = "";

        if (step === "gender") {
            const selected = document.querySelector(
                'input[name="gender"]:checked'
            ) as HTMLInputElement | null;

            if (!selected) {
                error.textContent = "Please select your gender.";
                return;
            }

            this.employee.setGender(selected.value as Gender);
        } else {
            const value = getElement<HTMLInputElement>("empInput")
                .value.trim();

            switch (step) {
                case "name":
                    if (!this.employee.validateName(value)) {
                        error.textContent = "Enter a valid name.";
                        return;
                    }

                    this.employee.setName(value);
                    break;

                case "email":
                    if (!this.employee.validateEmail(value)) {
                        error.textContent = "Enter a valid email.";
                        return;
                    }

                    this.employee.setEmail(value);
                    break;

                case "password":
                    if (!this.employee.validatePassword(value)) {
                        error.textContent =
                            "Password must contain uppercase, lowercase, number, symbol and at least 8 characters.";
                        return;
                    }

                    this.employeePassword = value;
                    this.employee.setPassword(value);
                    break;

                case "confirmPassword":
                    if (value !== this.employeePassword) {
                        error.textContent = "Passwords do not match.";
                        return;
                    }
                    break;

                case "contact":
                    if (!this.employee.validateContact(value)) {
                        error.textContent = "Enter a valid contact number.";
                        return;
                    }

                    this.employee.setContact(value);
                    break;
            }
        }

        this.currentEmployeeStep++;

        if (this.currentEmployeeStep < this.employeeSteps.length) {
            this.renderEmployeeStep();
        } else {
            this.completeEmployeeRegistration();
        }
    }

    private completeEmployeeRegistration(): void {
        getElement<HTMLElement>("empCard").classList.add("hidden");

        const summary = getElement<HTMLElement>("empSummary");

        summary.classList.remove("hidden");
        summary.innerHTML = this.employee.getEmployeeDetails();

        getElement<HTMLElement>("vehCard").classList.remove("hidden");

        this.vehicle = new Vehicle(this.employee.getEmployeeId());

        this.renderVehicleStep();
    }

    // ---------- VEHICLE FORM ----------

    private renderVehicleStep(): void {
        const step = this.vehicleSteps[this.currentVehicleStep];

        const label = getElement<HTMLElement>("vehLabel");
        const container = getElement<HTMLElement>("vehFieldContainer");

        getElement<HTMLElement>("vehError").textContent = "";

        const labels: Record<typeof step, string> = {
            vehName: "Enter vehicle name",
            vehType: "Select vehicle type",
            vehNumber: "Enter vehicle number",
            empId: "Confirm employee ID",
            identification: "Vehicle identification details"
        };

        label.textContent = labels[step];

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
                        value="${escapeHTML(this.employee.getEmployeeId())}"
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

        container.innerHTML = fieldHTML;

        const input = getElement<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >("vehInput");

        input.focus();

        if (input instanceof HTMLInputElement) {
            input.addEventListener("keydown", event => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    this.handleVehicleNext();
                }
            });
        }

        const button = document.createElement("button");

        button.type = "button";
        button.textContent =
            step === "identification" ? "Submit Vehicle" : "Next";

        button.addEventListener("click", () => this.handleVehicleNext());

        container.appendChild(button);
    }

    private handleVehicleNext(): void {
        if (!this.vehicle) return;

        const step = this.vehicleSteps[this.currentVehicleStep];

        const error = getElement<HTMLElement>("vehError");

        error.textContent = "";

        const input = getElement<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >("vehInput");

        const value = input.value.trim();

        switch (step) {
            case "vehName":
                if (!this.vehicle.validateName(value)) {
                    error.textContent = "Enter a valid vehicle name.";
                    return;
                }

                this.vehicle.setName(value);
                break;

            case "vehType":
                if (
                    value !== "Cycle" &&
                    value !== "MotorCycle" &&
                    value !== "Four Wheelers"
                ) {
                    error.textContent = "Select vehicle type.";
                    return;
                }

                this.vehicle.setType(value);
                break;

            case "vehNumber":
                if (!this.vehicle.validateNumber(value)) {
                    error.textContent = "Enter a valid vehicle number.";
                    return;
                }

                this.vehicle.setNumber(value);
                break;

            case "empId":
                if (value !== this.employee.getEmployeeId()) {
                    error.textContent = "Employee ID does not match.";
                    return;
                }
                break;

            case "identification":
                if (!this.vehicle.validateIdentification(value)) {
                    error.textContent =
                        "Enter vehicle identification details.";
                    return;
                }

                this.vehicle.setIdentification(value);
                break;
        }

        this.currentVehicleStep++;

        if (this.currentVehicleStep < this.vehicleSteps.length) {
            this.renderVehicleStep();
        } else {
            this.completeVehicleRegistration();
        }
    }

    private completeVehicleRegistration(): void {
        if (!this.vehicle) return;

        getElement<HTMLElement>("vehCard").classList.add("hidden");

        const summary = getElement<HTMLElement>("vehSummary");

        summary.classList.remove("hidden");
        summary.innerHTML = this.vehicle.getVehicleDetails();

        getElement<HTMLElement>("passCard").classList.remove("hidden");

        this.parkingPass = new ParkingPass(
            this.employee,
            this.vehicle
        );

        this.renderPricingPlans();
    }

    // ---------- PRICING ----------

    private renderPricingPlans(): void {
        if (!this.parkingPass) return;

        const grid = getElement<HTMLElement>("planGrid");

        grid.innerHTML = this.parkingPass.getPlans().map(plan => {
            const selected =
                this.parkingPass!.getSelectedPlan() === plan
                    ? "selected"
                    : "";

            const price = this.parkingPass!.getPrice(plan).toFixed(2);

            return `
                <div class="plan-box ${selected}" data-plan="${plan}">
                    <h4>${plan}</h4>

                    <div class="plan-price">
                        ${this.parkingPass!.getPriceSymbol()}${price}
                    </div>
                </div>
            `;
        }).join("");
    }

    private handlePlanSelection(event: Event): void {
        if (!this.parkingPass) return;

        const target = event.target as HTMLElement;

        const box = target.closest(".plan-box") as HTMLElement | null;

        if (!box) return;

        const plan = box.dataset.plan;

        if (
            plan !== "daily" &&
            plan !== "monthly" &&
            plan !== "yearly"
        ) {
            return;
        }

        this.parkingPass.setPlan(plan);

        this.renderPricingPlans();
    }

    private handleCurrencyChange(): void {
        if (!this.parkingPass) return;

        const currency = getElement<HTMLSelectElement>("currencySelect")
            .value as CurrencyCode;

        this.parkingPass.setCurrency(currency);

        this.renderPricingPlans();
    }

    // ---------- PASS GENERATION ----------

    private handleGeneratePass(): void {
        const error = getElement<HTMLElement>("passError");
        const receipt = getElement<HTMLElement>("finalReceipt");

        error.textContent = "";

        if (!this.parkingPass ||
            !this.parkingPass.getSelectedPlan()) {

            error.textContent = "Please select a parking plan.";
            return;
        }

        try {
            receipt.innerHTML = this.parkingPass.generatePass();
            receipt.classList.remove("hidden");
        } catch (exception) {
            error.textContent =
                exception instanceof Error
                    ? exception.message
                    : "Unable to generate parking pass.";
        }
    }
}

const app = new ParkingApplication();
