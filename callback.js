// https://facebook.com/profile/<user_id>
// nhiệm vụ lấy comment từ bài viết chúc mừng sinh nhật

// steps:
// 1. Lấy user_id từ URL ex: https://facebook.com/profile/123456789
// 2. gọi api lấy ra danh sách bài viết của user đó
// 3. gọi api từ bài viết thứ nhất với post_id là <post_id> ex: 987654321 để lấy danh sách comments

// setTimeout
// setInterval thực hiện liên tục theo chu kỳ x giây

// callback gọi ngay lập tức lên delay 1 tý dùng setTimeout để mô phỏng việc chờ lấy dữ liệu từ server

const getUserIdFromUrl = (callback) => {
  // cú pháp arrow function
  setTimeout(() => {
    const userId = '123456789'; // Giả lập lấy user_id từ URL
    callback(userId); // Trả về userId sau 1 giây
  }, 1000);
};

const getPostsByUserId = (userId, callback) => {
  setTimeout(() => {
    const posts = [
      { id: '987654321', content: 'Chúc mừng sinh nhật!' },
      { id: '987654322', content: 'Happy birthday!' },
    ]; // giả lập danh sách bài viết của userId truyền vào
    callback(posts); // Trả về danh sách bài viết sau 2 giây
  }, 2000);
};

const getCommentsByPostId = (postId, callback) => {
  setTimeout(() => {
    const comments = [
      { id: '1', content: 'Cảm ơn bạn!' },
      { id: '2', content: 'Chúc mừng sinh nhật!' },
    ]; // giả lập danh sách comments của postId truyền vào
    callback(comments); // Trả về danh sách comments sau 1.5 giây
  }, 1500);
};

const main = () => {
  /// callback hell
  getUserIdFromUrl((userId) => {
    console.log('User ID:', userId);
    getPostsByUserId(userId, (posts) => {
      console.log('Posts:', posts);
      const firstPostId = posts[0].id;
      getCommentsByPostId(firstPostId, (comments) => {
        console.log('Comments on first post:', comments);
      });
    });
  });
};

main();
