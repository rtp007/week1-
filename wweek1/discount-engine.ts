interface IDiscountStrategy {
    calculateDiscount(total: number): number;
}

class PercentageDiscount implements IDiscountStrategy {
    constructor(private percent: number) {}
    public calculateDiscount(total: number): number {
        return total * (this.percent / 100);
    }
}

class FixedDiscount implements IDiscountStrategy {
    constructor(private amount: number) {}
    public calculateDiscount(total: number): number {
        return Math.min(this.amount, total);
    }
}

class DiscountEngine {
    constructor(private strategy: IDiscountStrategy) {}

    public calculateFinalPrice(total: number): number {
        if (total < 0) {
            throw new Error("ยอดซื้อห้ามติดลบ");
        }
        const discount = Math.min(
            Math.max(this.strategy.calculateDiscount(total), 0),
            total
        );
        return total - discount;
    }
}
const orderTotal = 1000;
const percentageEngine = new DiscountEngine(new PercentageDiscount(10));
console.log("ยอดซื้อ:", orderTotal, "บาท");
console.log("หลังหักส่วนลด 10%:", percentageEngine.calculateFinalPrice(orderTotal), "บาท");

const fixedEngine = new DiscountEngine(new FixedDiscount(150));
console.log("หลังหักส่วนลด 150 บาท:", fixedEngine.calculateFinalPrice(orderTotal), "บาท");
