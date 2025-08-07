// Hàm giới thiệu thông tin sinh viên
function introduceStudent(student) {
    console.log("T\u00EAn t\u00F4i l\u00E0 ".concat(student.name, ", t\u00F4i ").concat(student.age, " tu\u1ED5i v\u00E0 email c\u1EE7a t\u00F4i l\u00E0 ").concat(student.email, "."));
}
// Tạo một đối tượng Student cụ thể
var student1 = {
    name: "Đỗ Chung Hiếu",
    age: 19,
    email: "quangngochieu266@gmail.com"
};
// Gọi hàm để in ra thông tin sinh viên
introduceStudent(student1);