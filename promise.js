// https://facebook.com/profile/<user_id>
// nhiệm vụ lấy comment từ bài viết chúc mừng sinh nhật

// steps:
// 1. Lấy user_id từ URL ex: https://facebook.com/profile/123456789
// 2. gọi api lấy ra danh sách bài viết của user đó
// 3. gọi api từ bài viết thứ nhất với post_id là <post_id> ex: 987654321 để lấy danh sách comments

// setTimeout
// setInterval thực hiện liên tục theo chu kỳ x giây

// promise sử dụng resolve khi thành công và reject khi thất bại, giả định để minh họa việc lấy dữ liệu từ server có thể thành công hoặc thất bại, delay dùng setTimeout để mô phỏng việc chờ lấy dữ liệu từ server
const getUserIdFromUrl = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const userId = '123456789'; // Giả lập lấy user_id từ URL
      resolve(userId);
      //   reject('lỗi lấy userId'); // Trả về userId sau 1 giây
    }, 1000);
  });
};

const getPostsByUserId = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const posts = [
        { id: '987654321', content: 'Chúc mừng sinh nhật!' },
        { id: '987654322', content: 'Happy birthday!' },
      ];
      resolve(posts); // Trả về danh sách bài viết sau 2 giây
      //   reject('lỗi lấy posts');
    }, 2000);
  });
};

const getCommentsByPostId = (postId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const comments = [
        { id: '1', content: 'Cảm ơn bạn!' },
        { id: '2', content: 'Chúc mừng sinh nhật!' },
      ];
      resolve(comments); // Trả về danh sách comments sau 1.5 giây
      //   reject('lỗi lấy comments');
    }, 1500);
  });
};

const main = () => {
  getUserIdFromUrl()
    .then((userId) => {
      console.log('User ID:', userId);
      return getPostsByUserId(userId);
    })
    .then((posts) => {
      console.log('Posts:', posts);
      const firstPostId = posts[0].id;
      return getCommentsByPostId(firstPostId);
    })
    .then((comments) => {
      console.log('Comments on first post:', comments);
    })
    .catch((error) => {
      console.error('Error:', error);
    });
};

main();
