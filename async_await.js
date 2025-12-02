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
      // reject('lỗi lấy userId'); // Trả về userId sau 1 giây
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
    }, 1000);
  });
};

const getCommentsByFirstPostId = (firstPostId) => {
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

const getCommentsByLastPostId = (lastPostId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const comments = [
        { id: '3', content: 'Tạm biệt' },
        { id: '4', content: 'bye' },
      ];
      resolve(comments); // Trả về danh sách comments sau 1.5 giây
      //   reject('lỗi lấy comments');
    }, 500);
  });
};

const main = async () => {
  try {
    const startDate = Date.now();

    const userId = await getUserIdFromUrl();
    console.log('User ID:', userId);

    const posts = await getPostsByUserId(userId);
    console.log('Posts:', posts);

    const firstPostId = posts[0].id;
    const lastPostId = posts[posts.length - 1].id;
    
    // // chạy bất đồng bộ lần lượt 
    // const commentsByFirstPost = await getCommentsByFirstPostId(firstPostId);
    // const commentsByLastPost = await getCommentsByLastPostId(lastPostId);


    // chạy bất đồng bộ cùng lúc
    const [commentsByFirstPost, commentsByLastPost] = await Promise.all([
      getCommentsByFirstPostId(firstPostId),
      getCommentsByLastPostId(lastPostId)
    ]);

    const endDate = Date.now();
    console.log('Comments on first post:', commentsByFirstPost);
    console.log('Comments on last post:', commentsByLastPost);
    console.log(`Thời gian thực thi: ${endDate - startDate} ms`);
  } catch (error) {
    console.error('Error:', error);
  }
};

main();
