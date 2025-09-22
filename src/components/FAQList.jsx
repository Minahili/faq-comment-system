import FAQCard from "./FAQCard";

const FAQList = ({ faqs, searchTerm, updateComments }) => {
  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.comments.some((c) =>
        c.text.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <div className="row">
      {filteredFaqs.length > 0 ? (
        filteredFaqs.map((faq, idx) => (
          <div className="col-md-6 mb-4" key={idx}>
            <FAQCard faq={faq} faqIndex={idx} updateComments={updateComments} />
          </div>
        ))
      ) : (
        <p>No matching Result.</p>
      )}
    </div>
  );
};

export default FAQList;
