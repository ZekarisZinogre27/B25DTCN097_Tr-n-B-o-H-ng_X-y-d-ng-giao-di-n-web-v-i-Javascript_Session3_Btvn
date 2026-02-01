let totalBooks = 0;
let lostBooks = 0;
let outOfStockBooks = 0;
let manyStockBooks = 0;
let normalStockBooks = 0;
while (true) {
    let choice = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");
    if (!choice) continue;
    choice = choice.toLowerCase();
    if (choice === "không") {
        break;
    }
    if (choice !== "có") {
        document.write("Lựa chọn không hợp lệ, vui lòng nhập lại!");
        continue;
    }
    let bookId;
    while (true) {
        bookId = prompt("Nhập mã sách (không được để trống):");
        if (bookId) break;
        document.write("Mã sách không hợp lệ, nhập lại!");
    }
    let bookName = prompt("Nhập tên sách:");
    let quantity = +prompt("Nhập số lượng thực tế trong kho (>= 0):");
    let status = +prompt(
        "Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất"
    );
    totalBooks++;
    if (status === 2) {
        document.write("Kết quả: Sách mất");
        lostBooks++;
    }
    else if (status === 1 && quantity === 0) {
        document.write("Kết quả: Sách hết hàng");
        outOfStockBooks++;
    }
    else if (status === 1 && quantity >= 10) {
        document.write("Kết quả: Sách tồn kho nhiều");
        manyStockBooks++;
    }
    else if (status === 1 && quantity >= 1 && quantity <= 9) {
        document.write("Kết quả: Sách tồn kho bình thường");
        normalStockBooks++;
    }
    else {
        document.write("Thông tin sách không hợp lệ");
    }
}
document.write(`Tổng số sách đã kiểm kê: ${totalBooks} cuốn`);
document.write(`Số sách mất: ${lostBooks} cuốn`);
document.write(`Số sách hết hàng: ${outOfStockBooks} cuốn`);