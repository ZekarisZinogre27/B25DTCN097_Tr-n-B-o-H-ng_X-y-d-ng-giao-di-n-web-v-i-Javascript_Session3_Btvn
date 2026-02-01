let total = 0;
let severeCount = 0;    
let mediumCount = 0;     
let lightCount = 0;      
let suggestionCount = 0; 
let positiveCount = 0;   
while (true) {
    let continueWork = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");
    if (continueWork === "không") {
        break;
    }
    if (continueWork !== "có") {
        document.write("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }
    let readerName = prompt("Tên bạn đọc:");
    if (!readerName) {
        document.write("Tên bạn đọc không được để trống!");
        continue;
    }
    let cardCode = prompt("Mã thẻ bạn đọc (có thể để trống):");
    let type = Number(prompt("Loại phản hồi:\n1 - Khiếu nại\n2 - Đề xuất cải thiện\n3 - Phản hồi tích cực"));
    let severity = 0;
    if (type === 1) {severity = Number(prompt("Mức độ nghiêm trọng:\n1 - Nhẹ\n2 - Trung bình\n3 - Nghiêm trọng"));}
    let content = prompt("Nội dung ngắn gọn:");
    total++;
    if (type === 1 && severity === 3) {
        severeCount++;
        document.write("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
    } 
    else if (type === 1 && severity === 2) {
        mediumCount++;
        document.write("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
    } 
    else if (type === 1 && severity === 1) {
        lightCount++;
        document.write("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
    } 
    else if (type === 2) {
        suggestionCount++;
        document.write("→ Cảm ơn! Đề xuất đã được ghi nhận");
    } 
    else if (type === 3) {
        positiveCount++;
        document.write("→ Cảm ơn bạn đã phản hồi tích cực!");
    } 
    else {
        document.write("→ Thông tin không hợp lệ");
    }
}
document.write("Tổng số phản hồi/khiếu nại đã xử lý:", total);
document.write("Khiếu nại nghiêm trọng (mức 3):", severeCount);
document.write("Khiếu nại trung bình (mức 2):", mediumCount);
document.write("Khiếu nại nhẹ (mức 1):", lightCount);
document.write("Đề xuất cải thiện:", suggestionCount);
document.write("Phản hồi tích cực:", positiveCount);