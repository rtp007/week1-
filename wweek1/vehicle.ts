class Vehicle {
    protected brand: string;
    protected speed: number = 0;

    constructor(brand: string) {
        this.brand = brand;
    }

    public accelerate(amount: number): void {
        if (amount <= 0) {
            console.log("จำนวนความเร็วที่เพิ่มต้องมากกว่า 0");
            return;
        }
        this.speed += amount;
        console.log(`${this.brand} เพิ่มความเร็วเป็น ${this.speed} km/h`);
    }

    public getSpeed(): number {
        return this.speed;
    }
}

class ElectricCar extends Vehicle {
    private battery: number = 100;

    constructor(brand: string) {
        super(brand);
    }

    public override accelerate(amount: number): void {
        if (this.battery <= 0) {
            console.log("แบตเตอรี่หมด ไม่สามารถเร่งความเร็วได้");
            return;
        }
        if (amount <= 0) {
            console.log("จำนวนความเร็วที่เพิ่มต้องมากกว่า 0");
            return;
        }
        super.accelerate(amount);
        this.battery = Math.max(0, this.battery - 10);
        console.log(`แบตเตอรี่คงเหลือ ${this.battery}%`);
    }

    public charge(): void {
        this.battery = 100;
        console.log("ชาร์จแบตเตอรี่เต็ม 100% แล้ว");
    }

    public getBattery(): number {
        return this.battery;
    }
}

const car = new ElectricCar("BYD");
car.accelerate(20);
car.accelerate(30);
console.log("ความเร็วปัจจุบัน:", car.getSpeed(), "km/h");
console.log("แบตเตอรี่:", car.getBattery(), "%");
car.charge();
