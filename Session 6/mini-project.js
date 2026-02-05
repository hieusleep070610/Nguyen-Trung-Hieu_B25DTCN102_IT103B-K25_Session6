let count = 0;
let username;
let password;

do {
    username = prompt(`Nhập tài khoản`);
    password = prompt(`Nhập mật khẩu`);
    if(username == "admin" && password == "12345"){
        break;
    } else {
        count++;
    }
}while(count <3);

if( count == 3){
    alert(`Tài khoản đã bị khoá`);
} else {
    let libraries = ["Toán", "Văn", "Anh"];
    let choice ; 
    do {
        choice = Number(prompt(`--- MENU ---
        1. Nhập thêm lô sách mới
        2. Hiển thị danh sách sách
        3. Tìm kiếm sách
        4. Cập nhật tên sách
        5. Đảo ngược thứ tự kệ sách
        6. Nhập kho từ nguồn khác
        7. Thoát chương trình
        Lụa chọn của bạn là`));
        switch (choice) {
            case 1:
                let inputNamebook = prompt("Nhập tên sách (phân cách bằng dấu phẩy");
                let newBook = inputNamebook.split(", ");
                for(let i = 0; i< newBook.length;i++){
                    libraries.push(newBook[i].trim);
                }
                console.log(`Đã thêm ${newBook.length} cuốn sách vào kho`);
                break;
            case 2:
                console.log(`Danh sách sách`);
                for(let i = 0; i < libraries.length; i++){
                    console.log(`${i + 1}. ${libraries[i]}`)
                }
                break;
            case 3:
                let search = prompt("Nhập tên sách cần tìm:");
                let found = libraries.indexOf(search);

                if (foundIndex !== -1) {
                    console.log(`Sách "${searchBook}" được tìm thấy tại vị trí ${found}`);
                } else {
                    console.log("Không tìm thấy sách");
                }
                break;
            case 4:
                let oldName = prompt("Nhập tên sách cần sửa:");
                let fix = libraries.indexOf(oldName);

                if (fix !== -1) {
                    let newName = prompt("Nhập tên mới:");
                    libraries[fix] = newName;
                    console.log("Cập nhật tên sách thành công!");
                } else {
                    console.log("Sách không tồn tại trong kho");
                }
                break;
            case 5:
                libraries.reverse();
                console.log("DANH SÁCH SAU KHI ĐẢO:");
                for(let i = 0; i < libraries.length; i++){
                    console.log(`${i + 1}. ${libraries[i]}`)
                }
                break;
            case 6:
                let otherSource = ["Sách Kỹ Năng", "Truyện Tranh"];
                libraries = libraries.concat(otherSource);
                console.log("Đã gộp kho sách thành công");
                break;
            case 7:
                console.log(`Kết thúc chương trình`);
                break;
            default:
                console.log(`Lựa chọn không hợp lệ! Vui lòng nhập lại`);
                break;
        }
    }while(choice!= 7);
}