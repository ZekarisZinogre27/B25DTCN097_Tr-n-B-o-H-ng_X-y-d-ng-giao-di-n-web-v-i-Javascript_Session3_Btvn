/* 
- khi nào dùng : 
                + khi cần lặp ít nhất 1 lần
                + thường trong các bài toán menu
- cú pháp :
 do {
}while()
- luồng thực thi: chạy khi điều kiện trong while là đúng

*/
// bài toán dạng menu, yêu cầu chọn case 1 đến 6, case 7 thì thoát
let choose;
do {
    choose = +prompt("Mời bạn nhập lựa chọn");
    switch (choose) {
        case 1:
            console.log("Chọn chức năng")
            break;
        case 2:
            console.log("Chọn chức năng 2")
            break;
        case 3:
            console.log("Chọn chức năng 3")
            break;
        case 4:
            console.log("Chọn chức năng 4")
            break;
        case 5:
            console.log("Chọn chức năng 5")
            break;
        default:
            break;
    }
}