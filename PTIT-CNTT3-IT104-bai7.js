function processInput(input) {
    // Nếu là string
    if (typeof input === "string") {
        // Kiểm tra chuỗi chỉ toàn số
        if (/^\d+$/.test(input)) {
            var num = parseInt(input);
            console.log(num * num);
        }
        else {
            // Đếm số ký tự chữ cái
            var letterCount = (input.match(/[a-zA-Z]/g) || []).length;
            console.log("".concat(letterCount, " k\u00FD t\u1EF1 ch\u1EEF c\u00E1i"));
        }
    }
    // Nếu là number
    else if (typeof input === "number") {
        if (isPrime(input)) {
            console.log("Là số nguyên tố");
        }
        else {
            console.log("Không phải số nguyên tố");
        }
    }
    // Nếu là boolean
    else if (typeof input === "boolean") {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        }
        else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
}
// Hàm kiểm tra số nguyên tố
function isPrime(n) {
    if (n < 2)
        return false;
    for (var i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0)
            return false;
    }
    return true;
}
processInput("123");
processInput("abc123!");
processInput(7);
processInput(10);
processInput(true);
processInput(false);