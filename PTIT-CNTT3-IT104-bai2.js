// Khai báo mảng điểm của 10 sinh viên, chỉ chứa kiểu number
var diemSinhVien = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
// Tính tổng điểm
var tongDiem = 0;
for (var i = 0; i < diemSinhVien.length; i++) {
    tongDiem += diemSinhVien[i];
}
// Tính điểm trung bình
var diemTrungBinh = tongDiem / diemSinhVien.length;
// In ra kết quả với 2 chữ số thập phân
console.log("Điểm trung bình:", diemTrungBinh.toFixed(2));