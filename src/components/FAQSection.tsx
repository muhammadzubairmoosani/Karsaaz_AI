import React from "react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
}

// You should import FAQItem from its actual location if it's a separate file
// import FAQItem from './FAQItem';

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen }) => (
  <div className="border rounded-lg p-4 bg-white/80">
    <h3 className="font-semibold text-lg mb-2">{question}</h3>
    {isOpen && <p className="text-gray-600">{answer}</p>}
  </div>
);

interface FAQSectionProps {
  faqs: FAQItemProps[];
}

const FAQSection: React.FC<FAQSectionProps> = ({ faqs }) => {
  return (
    <section id="faq" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-black text-5xl font-semibold font-['Poppins'] leading-[60px]">
            Frequently asked questions
          </h2>
          <p className="text-gray-400 text-lg font-normal font-['Poppins'] leading-relaxed">
            Aenean quis est erat. Pellentesque pretium convallis ligula, vitae
            euismod nisl vehicula non. In felis leo, faucibus vel sagittis
            pharetra, varius ullamcorper quam. Suspendisse potenti.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
