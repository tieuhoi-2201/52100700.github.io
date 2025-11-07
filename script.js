// Danh sách tin tức (dữ liệu giả lập)
const newsList = [
  {
    title: "NASA công bố hình ảnh mới của sao Mộc",
    image: "https://cdn.pixabay.com/photo/2015/11/15/22/09/jupiter-1046464_960_720.jpg",
    content: "Cơ quan hàng không vũ trụ Mỹ (NASA) vừa chia sẻ hình ảnh mới chụp bởi tàu Juno, cho thấy các cơn bão xoáy lớn trên bề mặt sao Mộc với độ chi tiết chưa từng có."
  },
  {
    title: "AI giúp phát hiện bệnh sớm hơn 5 năm",
    image: "https://cdn.pixabay.com/photo/2023/05/20/12/26/artificial-intelligence-8006431_960_720.jpg",
    content: "Các nhà nghiên cứu tại Anh vừa công bố hệ thống trí tuệ nhân tạo có khả năng dự đoán nguy cơ mắc bệnh tim sớm hơn 5 năm so với các phương pháp truyền thống."
  },
  {
    title: "Phát hiện hóa thạch khủng long gần hoàn chỉnh",
    image: "https://cdn.pixabay.com/photo/2017/05/13/18/17/dinosaur-2310700_960_720.jpg",
    content: "Các nhà khảo cổ học tại Argentina tìm thấy hóa thạch khủng long khổng lồ gần như nguyên vẹn, được cho là thuộc họ Titanosaur sống cách đây 90 triệu năm."
  }
];

// Hiển thị tin tức ra giao diện
const container = document.getElementById("news-container");

newsList.forEach(news => {
  const item = document.createElement("div");
  item.classList.add("news-item");

  item.innerHTML = `
    <img src="${news.image}" alt="${news.title}">
    <h2>${news.title}</h2>
    <p>${news.content}</p>
  `;

  container.appendChild(item);
});
