// Dữ liệu nội dung
const contentData = {
    "gioi-thieu": {
        title: "Giới thiệu trường",
        text: "Trường THCS Võ Văn Ký tạo môi trường học tập thân thiện và hiện đại cho học sinh...",
        img: "assets/hinh1.png"
    },
    "hoat-dong": {
        title: "Hoạt động nổi bật",
        text: "Hàng năm trường tổ chức nhiều hoạt động như Hội khỏe Phù Đổng, hoạt động từ thiện, các cuộc thi học thuật...",
        img: "assets/hinh2.png"
    },
    "giao-vien": {
        title: "Đội ngũ giáo viên",
        text: "Trường có đội ngũ giáo viên giàu kinh nghiệm, tâm huyết với nghề và luôn hỗ trợ học sinh.",
        img: "assets/hinh3.png"
    }
};

// Sự kiện khi nhấn nút
document.querySelectorAll(".info-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-target");
        const data = contentData[key];

        document.getElementById("content-title").textContent = data.title;
        document.getElementById("content-text").textContent = data.text;
        document.getElementById("content-img").src = data.img;

        document.getElementById("content-area").classList.remove("hidden");
    });
});
