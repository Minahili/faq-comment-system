# 📖 FAQ Comment System

This project is a **FAQ (Frequently Asked Questions) system with a nested comment feature**, built using **React and Bootstrap**.

---

##  Features
-  **Search FAQs** by question, answer, or comments
-  **FAQ List** with expandable/collapsible cards
-  **Comment System** with nested replies
-  Responsive UI using Bootstrap 5
-  Built with Vite for fast development

---

##  Tech Stack
- React.js (Hooks & Functional Components)
- Bootstrap 5
- JavaScript (ES6+)
- CSS (custom styling)
- Vite (for bundling & dev server)

---

##  How It Works
1. **App.js** – Root component that manages FAQs, search, and comments state.
2. **SearchBar** – Lets users filter FAQs dynamically.
3. **FAQList** – Displays FAQs after filtering by search term.
4. **FAQCard** – Shows each FAQ with toggle for open/close and comment section.
5. **CommentSection** – Displays comments + allows replies.
6. **Comment** – Recursive component to show nested replies.
7. **CommentForm** – Add a new comment or reply.

---

 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Minahili/faq-comment-system.git
cd FAQs

npm install

npm run dev


