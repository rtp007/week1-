class AirConditioner {
    private _temperature: number = 25;
    private _isOn: boolean = false;

    public turnOn(): void {
        this._isOn = true;
        console.log("เปิดเครื่องปรับอากาศแล้ว");
    }

    public turnOff(): void {
        this._isOn = false;
        console.log("ปิดเครื่องปรับอากาศแล้ว");
    }

    public setTemperature(temp: number): void {
        if (!this._isOn) {
            console.log("ไม่สามารถปรับอุณหภูมิได้ เพราะแอร์ปิดอยู่");
            return;
        }
        if (temp < 16 || temp > 30) {
            console.log("อุณหภูมิต้องอยู่ระหว่าง 16 - 30 องศาเซลเซียส");
            return;
        }
        this._temperature = temp;
        console.log(`ปรับอุณหภูมิเป็น ${temp}°C แล้ว`);
    }

    public get status(): string {
        return this._isOn ? `เปิดอยู่ (${this._temperature}°C)` : "ปิดอยู่";
    }
}

const air = new AirConditioner();
console.log("สถานะเริ่มต้น:", air.status);
air.setTemperature(20);
air.turnOn();
air.setTemperature(24);
console.log("สถานะปัจจุบัน:", air.status);
air.setTemperature(35);
air.turnOff();
console.log("สถานะสุดท้าย:", air.status);
