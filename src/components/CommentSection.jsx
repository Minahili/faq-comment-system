import Comment from "./Comment";
import CommentForm from "./CommentForm";

const CommentSection = ({ comments, setComments }) => {
  const addComment = (newComment) => {
    setComments([...comments, { text: newComment, replies: [] }]);
  };

  const addReply = (parentComment, reply) => {
    const updateComments = (commentsList) => {
      return commentsList.map((c) => {
        if (c === parentComment) {
          return { ...c, replies: [...c.replies, reply] };
        }
        return { ...c, replies: updateComments(c.replies) };
      });
    };
    setComments(updateComments(comments));
  };

  return (
    <div className="mt-3">
      <h6>Comments</h6>
      {comments.length > 0 ? (
        comments.map((comment, idx) => (
          <Comment
            key={idx}
            comment={comment}
            onReply={(reply) => addReply(comment, reply)}
          />
        ))
      ) : (
        <p className="text-muted">No comments yet.</p>
      )}
      <CommentForm onSubmit={addComment} />
    </div>
  );
};

export default CommentSection;
