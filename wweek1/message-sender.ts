interface IMessageSender {
    send(to: string, text: string): void;
}

class EmailSender implements IMessageSender {
    public send(to: string, text: string): void {
        this.connectSmtpServer();
        console.log(`ส่ง Email ถึง ${to}: ${text}`);
    }

    private connectSmtpServer(): void {
        console.log("กำลังเชื่อมต่อ SMTP Server...");
    }
}

class SmsSender implements IMessageSender {
    public send(to: string, text: string): void {
        this.checkPhoneFormat(to);
        console.log(`ส่ง SMS ถึง ${to}: ${text}`);
    }

    private checkPhoneFormat(phone: string): void {
        if (!/^0\d{9}$/.test(phone)) {
            console.log("คำเตือน: รูปแบบเบอร์โทรศัพท์อาจไม่ถูกต้อง");
        } else {
            console.log("ตรวจสอบรูปแบบเบอร์โทรศัพท์แล้ว");
        }
    }
}

const emailSender: IMessageSender = new EmailSender();
const smsSender: IMessageSender = new SmsSender();

emailSender.send("student@example.com", "แจ้งกำหนดส่งงาน");
smsSender.send("0812345678", "แจ้งกำหนดส่งงาน");
