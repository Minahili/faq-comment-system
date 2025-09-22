import { useState } from "react";
import { Button, Form } from "react-bootstrap";

const CommentForm = ({ onSubmit, placeholder = "Write a comment..." }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(text);
    setText("");
  };

  return (
    <Form onSubmit={handleSubmit} className="d-flex mt-2">
      <Form.Control
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
      />
      <Button type="submit" variant="primary" className="ms-2">
        Post
      </Button>
    </Form>
  );
};

export default CommentForm;
