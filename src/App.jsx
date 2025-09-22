import { useState } from "react";
import faqData from "./data/faqData";
import SearchBar from "./components/SearchBar";
import FAQList from "./components/FAQList";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  // Lifted state: store all comments per FAQ
  const [faqs, setFaqs] = useState(faqData);

  const updateComments = (faqIndex, newComments) => {
    const updatedFaqs = [...faqs];
    updatedFaqs[faqIndex].comments = newComments;
    setFaqs(updatedFaqs);
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Frequently Asked Questions:</h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <FAQList
        faqs={faqs}
        searchTerm={searchTerm}
        updateComments={updateComments}
      />
    </div>
  );
}

export default App;
