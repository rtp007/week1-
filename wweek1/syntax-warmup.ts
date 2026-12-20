type Grade = "A" | "B" | "C" | "D" | "F";


interface Course {
    code: string;
    title: string;
    credits: number;
}


function calculateCredits(courses: Course[]): number {
    let total = 0;
    for (const course of courses) {
        total += course.credits;
    }
    return total;
}


const myCourses: Course[] = [
    { code: "7143405", title: "Component-based Software Development", credits: 3 },
    { code: "714xxxx", title: "Object-Oriented Programming", credits: 3 },
    { code: "714yyyy", title: "Database", credits: 3 }
];

const myGrade: Grade = "A";
console.log("เกรดที่ได้รับ:", myGrade);
console.log("รายวิชาที่ลงทะเบียน:", myCourses.length, "วิชา");
console.log("หน่วยกิตรวม:", calculateCredits(myCourses));
