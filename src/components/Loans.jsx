import React from 'react';
import "../css/loans.css";

const loanTypes = [
  {
    title: 'Personal Loan',
    description: `An unsecured loan you can use for almost anything — from travel and home renovation to emergencies and big purchases.`,
    steps: [
      'Check Eligibility – Based on your income, credit score, and employment',
      'Submit Documents – Basic KYC, salary slips, bank statements',
      'Loan Disbursal – Money is transferred directly to your account, often within 24–48 hours',
    ],
  },
  {
    title: 'Home Loan',
    description: `A secured loan used to buy, build, or renovate residential property. Home loans offer long repayment tenures and tax benefits.`,
    steps: [
      'Finalize Property & Loan Amount – Based on property value and your income',
      'Submit Documents – Property papers, income proof, ID/address verification',
      'Disbursal – Funds are transferred directly to the builder or seller',
    ],
  },
  {
    title: 'Education Loan',
    description: `A specialized loan that covers the cost of higher education, including tuition fees, hostel stay, books, and travel.`,
    steps: [
      'Institute & Course Verification – Share admission letter and fee details',
      'Document Submission – Academic records, co-applicant income proof',
      'Loan Disbursal – Amount is usually sent directly to the university or college',
    ],
  },
  {
    title: 'Vehicle Loan',
    description: `A loan to help you purchase a new or used vehicle. It’s secured by the vehicle itself and offers flexible EMI options.`,
    steps: [
      'Pick Your Ride – Choose the vehicle and get a price quote',
      'Apply for Loan – Provide KYC and financial documents',
      'Drive Away – Lender pays the dealer, and the car is yours',
    ],
  },
  {
    title: 'Business Loan',
    description: `A loan designed to fund startups, small businesses, or expansion plans — without giving up equity or ownership.`,
    steps: [
      'Share Business Details – Type, revenue, and GST/income filings',
      'Upload Financial Documents – ITRs, bank statements, business proof',
      'Get Funded – Loan amount credited to your business account',
    ],
  },
];

const Loans = () => {
  return (
    <div className="loans-container text-white">
      {/* ✅ Background image section */}
      <div className="loan-section">
        <div className="overlay">
          <h1 className="loan-section-heading">
            Loan Types Demystified: Your Quick Guide to Smarter Borrowing
          </h1>
          <p className="loan-section-subheading">
            Confused about which loan is which? We break it down for you — no jargon, just clear info.
          </p>
        </div>
      </div>

      {/* ✅ Spacer to prevent cards overlapping image */}
      <div className="loan-section-spacer"></div>

      {/* ✅ Cards Section */}
      <div className="loan-grid">
        {loanTypes.map((loan, index) => (
          <div key={index} className="loan-card">
            <h2 className="loan-title">{loan.title}</h2>
            <p className="loan-description">{loan.description}</p>
            <div className="loan-steps">
              <h3>Typical 3-Step Process:</h3>
              <ul>
                {loan.steps.map((step, i) => (
                  <li key={i}>{step}</li>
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

export default Loans;
