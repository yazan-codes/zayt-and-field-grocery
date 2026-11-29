import { Link } from "react-router";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import "../../styles/content-pages.css";
import "./Faqs.css";

const PlusIcon = zaytFieldIcons.increase;

const faqs = [
  {
    question: "Do I need an account to place an order?",
    answer:
      "Yes. You can browse and add products to your cart as a guest. When you’re ready to order, select “Sign in to continue” from your cart. After you sign in, Zayt & Field takes you to checkout with your items still in your cart. You can then choose your delivery address and review your order.",
  },
  {
    question: "How do I add or change a delivery address?",
    answer:
      "Open Address in your account to manage your saved addresses. At checkout, select a saved address or add a new one before continuing.",
  },
  {
    question: "Which payment methods can I use?",
    answer:
      "Zayt & Field currently accepts Cash on Delivery. Select it at checkout and pay in cash when your order arrives.",
  },
  {
    question: "Where can I find my orders?",
    answer:
      "Sign in and open Your Orders in your account. Select an order to see its items, delivery address, and total.",
  },
  {
    question: "How can I contact Zayt & Field?",
    answer: (
      <>
        Visit the <Link to="/contact-us">Contact Us</Link> page for our phone
        number, email address, and store location.
      </>
    ),
  },
];

export default function Faqs() {
  return (
    <main className="zayt-field-content-page faqs-page">
      <Breadcrumb items={[{ label: "FAQs" }]} />
      <section className="faqs-page__content container">
        <div className="row gx-4 gy-4 align-items-center">
          <div className="col-12 col-lg-6">
            <h1 className="faqs-page__title">Welcome, Let’s Talk About Zayt &amp; Field</h1>
            <div className="faqs-page__list d-grid">
              {faqs.map(({ question, answer }, index) => (
                <details
                  className="faqs-page__item"
                  key={question}
                  name="zayt-field-faqs"
                  open={index === 0}
                >
                  <summary className="faqs-page__question d-flex align-items-center justify-content-between">
                    {question}
                    <span className="faqs-page__icon d-inline-flex align-items-center justify-content-center flex-shrink-0">
                      <PlusIcon />
                    </span>
                  </summary>
                  <p className="faqs-page__answer">{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="col-12 col-lg-6 align-self-end">
            <img
              className="faqs-page__image"
              src="/images/faq-farmer-produce.png"
              width="741"
              height="808"
              alt=""
            />
          </div>
        </div>
      </section>
    </main>
  );
}
