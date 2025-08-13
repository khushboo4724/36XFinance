import React from "react"; 
import { Link } from "react-router-dom";
import "../css/services.css";

const Services = () => {
  const [activeFAQ, setActiveFAQ] = React.useState(null);

  const faqs = [
    {
      question: "How do I know which loan is right for me?",
      answer: "Our consultants analyze your financial profile and help you choose the best-fit loan — whether personal, business, or education-related."
    },
    {
      question: "What types of deposits do you assist with?",
      answer: "We assist with fixed deposits, recurring deposits, and other secure savings schemes to help you grow your money safely."
    },
    {
      question: "Can you help me invest in stocks as a beginner?",
      answer: "Yes, we simplify stock investing for beginners and guide you on how to diversify based on your risk appetite and goals."
    },
    {
      question: "Do you offer support for insurance policy selection?",
      answer: "Absolutely. We compare health, life, and general insurance plans and recommend policies that best suit your needs."
    },
    {
      question: "How do you help with tax planning?",
      answer: "We offer year-round personalized tax planning strategies to reduce liabilities and ensure compliance with legal norms."
    },
    {
      question: "Is there a consultation fee?",
      answer: "We offer a free initial consultation. Based on the service, we’ll transparently discuss any applicable advisory fees."
    },
    {
      question: "Can I manage all services from one place?",
      answer: "Yes, our platform is designed to give you a single-point overview and access to all your financial planning essentials."
    },
    {
      question: "How do I book a consultation?",
      answer: "Click on the “Book Consultation” button under any service card to schedule your session — online or in-person."
    },
  ];

  const toggleFAQ = (index) => {
    setActiveFAQ(prev => (prev === index ? null : index));
  };

  return (
    <body className="services-page">
      <header className="hero-section">
        <div className="hero-highlight-box with-background">
          <div className="hero-overlay">
            <div className="hero-text">
              <h1 className="hero-title">Because Your Goals Deserve More Than Just Advice.</h1>
              <p className="hero-subtitle">
                Whether it’s choosing the right loan or planning long-term investments — we help you make informed decisions with personal clarity. Let’s talk.
              </p>
              <Link to="/book" className="hero-btn">Book Consultation</Link>
            </div>
          </div>
        </div>
      </header>

      <section className="categories">
  <h2 className="category-heading">Explore Our Services</h2>
  <section className="service-cards-section">
    {["Loans", "Deposits", "Stock Investment", "Insurance", "Taxation"].map((title, idx) => {
      const images = ["loans.png", "deposits.png", "stocks.png", "insurance.png", "taxation.png"];
      const routes = ["loans", "deposits", "stocks", "insurance", "taxation"];
      const descs = [
        "Get expert assistance with selecting personal, education, or business loans tailored to your financial profile and goals.",
        "We guide you through fixed deposits, recurring plans, and high-interest options so your money works smarter, not harder.",
        "Navigate the stock market with confidence — whether you’re a beginner or diversifying your portfolio, we’re here to help.",
        "Health, life, and asset insurance simplified — we help you choose the right coverage that matches your lifestyle and future plans.",
        "Take control of your taxes with personalized planning strategies to reduce liabilities and stay fully compliant."
      ];
      return (
        <div className="service-card" key={idx}>
          <img
            src={require(`../assets/${images[idx]}`)}
            alt={title}
            className="service-img"
          />
          <div className="service-info">
            <h3 className="gradient-text">{title}</h3>
            <p>{descs[idx]}</p>
            <div className="card-buttons">
              <Link to={`/${routes[idx]}`} className="card-btn purple-btn">
                Explore More
              </Link>
            </div>
          </div>
        </div>
      );
    })}
  </section>
</section>

      <section className="faqs-section">
        <div className="faq-heading-container">
          <h2 className="faq-heading">Frequently Asked Questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                {faq.question}
                <span>{activeFAQ === index ? '−' : '+'}</span>
              </button>
              {activeFAQ === index && <p className="faq-answer">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </section>
    </body>
  );
};

export default Services;
