import { useState } from "react";
import { MessageCircle, Heart, Send, User } from "lucide-react";

const SocialChatApp = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      username: "Amey ",
      avatar: "👨",
      text: "Hello everyone! Welcome to the chat app! 🎉",
      time: "2 min ago",
      likes: 5,
      comments: [
        {
          id: 1,
          username: "om",
          avatar: "👩",
          text: "Welcome! This looks great!",
          time: "1 min ago",
        },
      ],
    },
  ]);

  const [newPost, setNewPost] = useState("");
  const [commentText, setCommentText] = useState({});
  const [currentUser] = useState({
    name: "You",
    avatar: "😊",
  });

  const handleCreatePost = () => {
    if (newPost.trim() === "") return;

    const post = {
      id: Date.now(),
      username: currentUser.name,
      avatar: currentUser.avatar,
      text: newPost,
      time: "Just now",
      likes: 0,
      comments: [],
    };

    setPosts([post, ...posts]);
    setNewPost("");
  };

  const handleAddComment = (postId) => {
    const comment = commentText[postId];
    if (!comment || comment.trim() === "") return;

    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [
              ...post.comments,
              {
                id: Date.now(),
                username: currentUser.name,
                avatar: currentUser.avatar,
                text: comment,
                time: "Just now",
              },
            ],
          };
        }
        return post;
      })
    );

    setCommentText({ ...commentText, [postId]: "" });
  };

  const handleLike = (postId) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return { ...post, likes: post.likes + 1 };
        }
        return post;
      })
    );
  };

  const handleKeyPress = (e, action, postId) => {
    if (e.key === "Enter") {
      if (action === "post") {
        handleCreatePost();
      } else if (action === "comment") {
        handleAddComment(postId);
      }
    }
  };

  return (
    <div className="min-vh-100 bg-light">
      <div className="bg-white border-bottom sticky-top shadow-sm">
        <div className="container py-3">
          <div className="d-flex align-items-center justify-content-between">
            <h4 className="mb-0 text-primary fw-bold">📱 Social Chat</h4>
            <div className="d-flex align-items-center gap-2">
              <span className="fs-4">{currentUser.avatar}</span>
              <span className="fw-semibold">{currentUser.name}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-4" style={{ maxWidth: "700px" }}>
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <div className="d-flex gap-3">
              <span className="fs-1">{currentUser.avatar}</span>
              <div className="flex-grow-1">
                <textarea
                  className="form-control border-0 bg-light"
                  rows="3"
                  placeholder="What's on your mind?"
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  onKeyPress={(e) => handleKeyPress(e, "post")}
                />
                <div className="d-flex justify-content-end mt-2">
                  <button
                    className="btn btn-primary"
                    onClick={handleCreatePost}
                    disabled={newPost.trim() === ""}
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {posts.map((post) => (
          <div key={post.id} className="card shadow-sm mb-3">
            <div className="card-body">
              <div className="d-flex align-items-center mb-3">
                <span className="fs-2 me-2">{post.avatar}</span>
                <div>
                  <div className="fw-bold">{post.username}</div>
                  <small className="text-muted">{post.time}</small>
                </div>
              </div>

              <p className="mb-3">{post.text}</p>

              <div className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
                <button
                  className="btn btn-sm btn-light d-flex align-items-center gap-2"
                  onClick={() => handleLike(post.id)}
                >
                  <Heart size={18} className="text-danger" />
                  <span>{post.likes}</span>
                </button>
                <div className="d-flex align-items-center gap-2 text-muted">
                  <MessageCircle size={18} />
                  <span>{post.comments.length} comments</span>
                </div>
              </div>

              <div className="mb-3">
                {post.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="d-flex gap-2 mb-2 bg-light p-2 rounded"
                  >
                    <span className="fs-4">{comment.avatar}</span>
                    <div className="flex-grow-1">
                      <div>
                        <span className="fw-semibold small">
                          {comment.username}
                        </span>
                        <span className="text-muted small ms-2">
                          {comment.time}
                        </span>
                      </div>
                      <div className="small">{comment.text}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex gap-2">
                <span className="fs-4">{currentUser.avatar}</span>
                <div className="input-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Write a comment..."
                    value={commentText[post.id] || ""}
                    onChange={(e) =>
                      setCommentText({
                        ...commentText,
                        [post.id]: e.target.value,
                      })
                    }
                    onKeyPress={(e) => handleKeyPress(e, "comment", post.id)}
                  />
                  <button
                    className="btn btn-primary"
                    onClick={() => handleAddComment(post.id)}
                    disabled={
                      !commentText[post.id] ||
                      commentText[post.id].trim() === ""
                    }
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SocialChatApp;
