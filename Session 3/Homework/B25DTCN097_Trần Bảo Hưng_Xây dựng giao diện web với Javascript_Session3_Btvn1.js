let totalBorrow = +prompt("Hôm nay có bao nhiêu lượt mượn sách: ");
let count = 0;
for (let i = 1; i <= totalBorrow; i++) {
    document.write(`---Lượt mượn thứ ${i}---`);
    let borrowerName = prompt("Nhập tên người mượn:");
    let bookName = prompt("Nhập tên sách:");
    let borrowDays = +prompt("Nhập số ngày mượn (1 - 30):");
    if (borrowDays > 14) {
        document.write("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        document.write("Mượn thành công");
    }
    count++;
}
document.write(`Tổng số lượt mượn trong ngày: ${count}`);