import React from "react";
import "../css/deposits.css"; // Separate CSS to avoid style conflicts

const depositsData = [
  {
    title: "Fixed Deposits",
    description:
      "A secure investment option where you deposit a fixed amount for a set tenure and earn guaranteed interest. Ideal for those seeking stable returns.",
    subtypes: [
      "Tax Saver FD – Earn interest and get tax benefits under Section 80C"
    ],
    steps: [
      "Choose Tenure & Amount – Select a deposit amount and time period.",
      "Submit KYC & Bank Details – Provide identity proof and account info.",
      "Deposit Funds – Transfer amount; interest starts accruing immediately."
    ]
  },
  {
    title: "Recurring Deposits",
    description:
      "Deposit a fixed amount every month and build a lump sum over time. Perfect for disciplined savings and short-to-medium-term goals.",
    subtypes: [
      "Regular RD – Flexible tenures with attractive interest rates"
    ],
    steps: [
      "Select Monthly Contribution – Choose how much you’ll deposit each month.",
      "Provide Documents – Submit KYC and bank account details.",
      "Start Saving – Bank auto-debits your account every month until maturity."
    ]
  },
  {
    title: "Savings Accounts",
    description:
      "A basic deposit account offering liquidity, safety, and interest on your balance. Useful for everyday transactions and emergency funds.",
    subtypes: [
      "Regular Savings Account – Easy access with decent interest rates"
    ],
    steps: [
      "Choose Account Type – Pick the savings account that fits your needs.",
      "Complete KYC – Provide ID proof, address proof, and photos.",
      "Fund & Use – Deposit money and start earning interest while enjoying easy withdrawals."
    ]
  }
];

const Deposits = () => {
  return (
    <div className="deposits-container text-white">
      {/* Banner Section */}
      <div className="deposit-section">
        <div className="overlay">
          <h1 className="loan-section-heading">
            Deposit Plans Simplified: Safe & Smart Saving Options
          </h1>
          <p className="loan-section-subheading">
            From fixed returns to flexible saving, we have an option that fits your needs.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="loan-grid">
        {depositsData.map((deposit, index) => (
          <div key={index} className="loan-card">
            <h2 className="loan-title">{deposit.title}</h2>
            <p className="loan-description">{deposit.description}</p>

            <ul>
              {deposit.subtypes.map((type, i) => (
                <li key={i}>{type}</li>
              ))}
            </ul>

            <div className="loan-steps">
              <h3>Typical 3-Step Process:</h3>
              <ul>
                {deposit.steps.map((step, sIndex) => (
                  <li key={sIndex}>{step}</li>
                ))}
              </ul>
            </div>

            <button className="book-button">Book Consultation</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Deposits;
