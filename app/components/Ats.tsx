import React from "react";

interface SuggestionProps {
  type: "good" | "improve";
  tip: string;
}

const Ats = ({
  score,
  suggestions,
}: {
  score: number;
  suggestions: SuggestionProps[];
}) => {
  // Determine background gradient based on score
  let gradientClass = "";
  let iconSrc = "";

  if (score > 69) {
    gradientClass = "from-green-100";
    iconSrc = "/icons/ats-good.svg";
  } else if (score > 49) {
    gradientClass = "from-yellow-100";
    iconSrc = "/icons/ats-warning.svg";
  } else {
    gradientClass = "from-red-100";
    iconSrc = "/icons/ats-bad.svg";
  }

  return (
    <div className={`rounded-lg p-6 bg-gradient-to-b ${gradientClass} to-white shadow-md`}>
      {/* Top section with icon and headline */}
      <div className="flex items-center mb-4">
        <img src={iconSrc} alt="ATS Score Icon" className="w-8 h-8 mr-3" />
        <h2 className="text-xl font-bold">ATS Score - {score}/100</h2>
      </div>

      {/* Description section */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Applicant Tracking System Analysis</h3>
        <p className="text-gray-600 mb-4">
          This score indicates how well your resume will perform when processed by Applicant Tracking Systems used by employers.
        </p>

        {/* Suggestions list */}
        <ul className="space-y-3">
          {suggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start">
              <img
                src={suggestion.type === "good" ? "/icons/check.svg" : "/icons/warning.svg"}
                alt={suggestion.type === "good" ? "Check" : "Warning"}
                className="w-5 h-5 mt-0.5 mr-2"
              />
              <span>{suggestion.tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Closing line */}
      <p className="text-sm text-gray-700 italic">
        Improving your ATS score can significantly increase your chances of getting interviews.
      </p>
    </div>
  );
};

export default Ats;
