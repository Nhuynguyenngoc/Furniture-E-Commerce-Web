// // Hiển thị danh sách sản phẩm bản cũ
// let products = null;
//     // get datas from file json
//     fetch('json/products.json')
//         .then(response => response.json())
//         .then(data => {
//             products = data;
//             addPdToHTML();
//         })

//     function addPdToHTML() {
//         // remove datas default from HTML
//         let listProductHTML = document.querySelector('.listProduct');
//         // add new datas
//         if(products != null) // if has data
//         {
//             products.forEach(product => {
//                 let newProduct = document.createElement('a');
//                 newProduct.href = '/product-detail.html?id=' + product.id;
//                 newProduct.classList.add('item');

//                 // Format the price as VND
//                 let VnPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price);
                
//                 newProduct.innerHTML = 
//                 `<img src="${product.image}" alt="">
//                 <h2>${product.name}</h2>
//                 <div class="price">${VnPrice}</div>`;
//                 listProductHTML.appendChild(newProduct);
//             });
//         }
//     }

// Hiển thị danh sách sản phẩm bản mới
let products = null;

// get datas from file json
fetch('json/products.json')
    .then(response => response.json())
    .then(data => {
        products = data;
        addPdToHTML();
    })

function addPdToHTML() {
    // remove datas default from HTML
    let listProductHTML = document.querySelector('.listProduct');
    
    // add new datas
    if (products != null) // if has data
    {
        products.forEach(product => {
            let newProduct = document.createElement('div');
            newProduct.classList.add('item');

            // Format the price as VND
            let VnPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price);

            newProduct.innerHTML =
                `<img src="${product.image}" alt="Hình ảnh sản phẩm">
                <h2>${product.name}</h2>
                <div class="price">${VnPrice}</div>
                <button class="addToCartBtn">Thêm vào giỏ hàng</button>
                <button class="PdBtn">Xem thêm</button>`;

            newProduct.querySelector('.PdBtn').addEventListener('click', function () {
                // Chuyển hướng đến trang chi tiết sản phẩm với id
                window.location.href = `/product-detail.html?id=${product.id}`;
            });

            newProduct.querySelector('.addToCartBtn').addEventListener('click', function () {
                // Thêm sản phẩm vào giỏ hàng (đây chỉ là ví dụ, bạn cần thay thế bằng logic xử lý thực tế)
                addToCart(product.id);
            });

            listProductHTML.appendChild(newProduct);
        });
    }
}

// Hàm thêm sản phẩm vào giỏ hàng (ví dụ)
function addToCart(productId) {
    // Thực hiện logic thêm sản phẩm vào giỏ hàng
    console.log(`Thêm sản phẩm có ID ${productId} vào giỏ hàng`);
    // Có thể lưu thông tin giỏ hàng vào localStorage hoặc gửi yêu cầu đến server, tùy thuộc vào yêu cầu của bạn.
}