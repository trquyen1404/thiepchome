// Đợi cho trang web tải xong
document.addEventListener('DOMContentLoaded', function() {
    
    // Lấy phần tử hộp quà và lời chúc
    const giftBox = document.getElementById('giftBox');
    const message = document.getElementById('message');

    // Thêm sự kiện 'click' vào hộp quà
    giftBox.addEventListener('click', function() {
        
        // Thêm lớp 'open' vào hộp quà để kích hoạt CSS mở nắp
        giftBox.classList.add('open');
        
        // Đợi 0.5 giây (500ms) sau khi nắp mở rồi mới hiện lời chúc
        setTimeout(function() {
            message.classList.add('show');

            document.addEventListener('DOMContentLoaded', function() {
    const giftBox = document.getElementById('giftBox');
    const message = document.getElementById('message');

    giftBox.addEventListener('click', function() {
        giftBox.classList.add('open');

        setTimeout(function() {
            message.classList.add('show');

            // Cuộn mượt đến phần lời chúc
            message.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 500);
    });
});


    });
});
});
