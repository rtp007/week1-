class Wallet {
    private balance: number;

    constructor(initialBalance: number = 0) {
        this.balance = Math.max(0, initialBalance);
    }

    public deposit(amount: number): void {
        if (amount <= 0) {
            console.log("จำนวนเงินฝากต้องมากกว่า 0 บาท");
            return;
        }
        this.balance += amount;
    }

    public withdraw(amount: number): boolean {
        if (amount <= 0 || amount > this.balance) {
            console.log("ไม่สามารถถอนเงินได้");
            return false;
        }
        this.balance -= amount;
        return true;
    }

    public getBalance(): number {
        return this.balance;
    }
}


interface ITaxable {
    calculateAnnualTax(): number;
}


class Person {
    constructor(protected id: string, protected name: string) {}

    public getDetails(): string {
        return `รหัส: ${this.id}, ชื่อ: ${this.name}`;
    }
}

class Staff extends Person implements ITaxable {
    constructor(
        id: string,
        name: string,
        protected annualIncome: number,
        protected taxRate: number
    ) {
        super(id, name);
    }

    public calculateAnnualTax(): number {
        return this.annualIncome * this.taxRate;
    }

    public calculateAnnualIncome(): number {
        return this.annualIncome;
    }
}

class Manager extends Staff {
    constructor(
        id: string,
        name: string,
        salary: number,
        private bonus: number,
        taxRate: number
    ) {
        super(id, name, salary + bonus, taxRate);
    }

    public override calculateAnnualTax(): number {
        return this.annualIncome * this.taxRate;
    }
}


const wallet = new Wallet(1000);
wallet.deposit(500);
wallet.withdraw(200);
console.log("ยอดเงินใน Wallet:", wallet.getBalance(), "บาท");

const employees: ITaxable[] = [
    new Staff("S001", "สมชาย", 300000, 0.10),
    new Manager("M001", "สมหญิง", 360000, 30000, 0.10)
];

for (const employee of employees) {
    console.log("ภาษีต่อปี:", employee.calculateAnnualTax(), "บาท");
}
