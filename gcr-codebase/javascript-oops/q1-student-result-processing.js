// Q1: Student Result Processing using reduce() and classes
class Student {
    constructor(name, marks) { this.name = name; this.marks = marks; }

    calculateAverage() {
        if (this.marks.length === 0) throw new Error("Marks list cannot be empty.");
        return this.marks.reduce((total, mark) => total + mark, 0) / this.marks.length;
    }

    getGrade() {
        const average = this.calculateAverage();
        // Example scale: A >= 90, B >= 75, C >= 60, otherwise F.
        if (average >= 90) return "A";
        if (average >= 75) return "B";
        if (average >= 60) return "C";
        return "F";
    }
}

const students = [
    new Student("Ravi", [92, 85, 88, 95]),
    new Student("Aman", [78, 74, 80, 76]),
    new Student("Priya", [55, 62, 58, 60])
];
students.forEach(student => {
    console.log(`Name: ${student.name}`);
    console.log(`Average: ${student.calculateAverage().toFixed(2)}`);
    console.log(`Grade: ${student.getGrade()}`);
    console.log("---------------");
});
