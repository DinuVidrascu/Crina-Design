import React, { useId, useState } from 'react';
import { FiPlus } from 'react-icons/fi';

const EASE = 'duration-700 ease-in-out motion-reduce:transition-none';

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = useId();

  return (
    <div className={`rounded-2xl transition-colors ${EASE} ${isOpen ? 'bg-[#2e2a29]' : 'bg-[#262322] hover:bg-[#2a2625]'}`}>
      <h3 className="font-montserrat">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left font-semibold rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {question}
          <FiPlus aria-hidden="true" className={`shrink-0 text-xl text-accent transition-transform ${EASE} ${isOpen ? 'rotate-45' : ''}`} />
        </button>
      </h3>
      {/* 0fr -> 1fr animates to the answer's own height; invisible keeps a closed answer away from screen readers */}
      <div id={answerId} className={`grid transition-all ${EASE} ${isOpen ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'}`}>
        <div className="overflow-hidden">
          <p className="px-5 sm:px-6 pb-5 text-gray-400 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default FaqItem;
