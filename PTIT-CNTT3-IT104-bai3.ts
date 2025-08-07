// Định nghĩa interface cho đối tượng Student
interface Student {
  name: string;
  age: number;
  email: string;
}

// Hàm giới thiệu thông tin sinh viên
function introduceStudent(student: Student): void {
  console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`);
}

// Tạo một đối tượng Student cụ thể
const student1: Student = {
  name: "Đỗ Chung Hiếu",
  age: 19,
  email: "quangngochieu266@gmail.com"
};

// Gọi hàm để in ra thông tin sinh viên
introduceStudent(student1);