import { useState } from "react";
import CommentForm from "./CommentForm";

const Comment = ({ comment, onReply }) => {
  const [showReplyForm, setShowReplyForm] = useState(false);

  return (
    <div className="alert alert-secondary p-2 mb-2">
      {/* Comment text */}
      <div>{comment.text}</div>

      {/* Reply button */}
      <button
        className="btn btn-sm btn-link"
        onClick={() => setShowReplyForm(!showReplyForm)}
      >
        Reply
      </button>

      {/* Reply form */}
      {showReplyForm && (
        <CommentForm
          onSubmit={(text) => {
            onReply({ text, replies: [] }); // Pass reply as object
            setShowReplyForm(false);
          }}
          placeholder="Write a reply..."
        />
      )}

      {/* Render replies recursively */}
      <div className="ms-4">
        {comment.replies &&
          comment.replies.map((reply, idx) => (
            <Comment key={idx} comment={reply} onReply={onReply} />
          ))}
      </div>
    </div>
  );
};

export default Comment;
