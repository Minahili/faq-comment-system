// src/data/faqData.js
const faqData = [
  {
    question: "What is your return policy?",
    answer:
      "You can return any product within 30 days of purchase with a receipt.",
    comments: [
      {
        text: "Very helpful!",
        replies: [{ text: "Yes, agreed!", replies: [] }],
      },
      {
        text: "I returned my product but didn't receive any reply",
        replies: [],
      },
    ],
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship worldwide. Shipping costs vary by country.",
    comments: [
      {
        text: "i want to ship my product in canada",
        replies: [{ text: "ok ma'am !", replies: [] }],
      },
      {
        text: "how much it is cost shipping from lahore to NEW YORK.",
        replies: [],
      },
    ],
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, you’ll receive a tracking number by email.",
    comments: [
      { text: "I didn't receive my tracking number ", replies: [] },
      {
        text: "ma'am please check your email.",
        replies: [{ text: "ohh i see Thank you!", replies: [] }],
      },
    ],
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept credit cards, COD, and major digital wallets.",
    comments: [
      { text: "If i want to pay in a chaque ", replies: [] },
      {
        text: "No, sir that is not our policy.",
        replies: [{ text: "ok!", replies: [] }],
      },
    ],
  },
  {
    question: "Is it safe to use my credit/debit card to make payments?",
    answer:
      "We use secure payment gateways with encryption to protect your data.",
    comments: [{ text: "", replies: [] }],
  },
  {
    question: "Can I pay COD with a cheque?",
    answer: "We only accept cash for COD orders.",
    comments: [{ text: "", replies: [] }],
  },
];

export default faqData;
