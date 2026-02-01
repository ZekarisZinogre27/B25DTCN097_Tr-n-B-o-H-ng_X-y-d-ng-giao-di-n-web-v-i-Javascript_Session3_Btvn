let totalReturn = +prompt("Hôm nay có bao nhiêu lượt trả sách?");
let Count = 0;
for (let i = 1; i <= totalReturn; i++) {
    document.write(`--- Lượt trả thứ ${i} ---`);
    let returnerName = prompt("Nhập tên người trả:");
    let bookName = prompt("Nhập tên sách:");
    let borrowedDays;
    while (true) {borrowedDays = +prompt("Nhập số ngày đã mượn (>= 1):");
        if (borrowedDays >= 1 && Number.isInteger(borrowedDays)) {
            break;
        }
        document.write("Số ngày không hợp lệ, vui lòng nhập lại!");
    }
    if (borrowedDays <= 14) {
        document.write("Trả đúng hạn");
    } 
    else if (borrowedDays <= 21) {
        document.write("Trả muộn nhẹ - Phạt nhắc nhở");
        Count++;
    } 
    else {
        document.write("Quá hạn nghiêm trọng - Cần ghi biên bản phạt");
        Count++;
    }
}
document.write(`Tổng số lượt trả sách: ${totalReturn}`);
document.write(`Số lượt trả muộn (≥ 15 ngày): ${lateCount}`);