import { useState } from "react";
import CommentSection from "./CommentSection";

function FAQCard({ faq, faqIndex, updateComments }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleCommentsUpdate = (newComments) => {
    updateComments(faqIndex, newComments);
  };

  return (
    <div className="card shadow-sm">
      <div
        className="card-header d-flex justify-content-between align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <h5 className="mb-0">{faq.question}</h5>
        <span>{isOpen ? "–" : "+"}</span>
      </div>

      {isOpen && (
        <div className="card-body">
          <p>{faq.answer}</p>
          <CommentSection
            comments={faq.comments}
            setComments={handleCommentsUpdate}
          />
        </div>
      )}
    </div>
  );
}

export default FAQCard;
