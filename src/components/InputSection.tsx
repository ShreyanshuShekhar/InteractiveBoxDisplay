import React from "react";

interface InputSectionProps {
  inputValue: string;
  error: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
}

export const InputSection: React.FC<InputSectionProps> = ({
  inputValue,
  error,
  onInputChange,
  onSubmit,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
        <label htmlFor="boxCount" className="text-lg font-medium text-gray-700">
          Enter number of boxes (5-25):
        </label>
        <input
          id="boxCount"
          type="number"
          min="5"
          max="25"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-32 text-gray-700"
          placeholder="5-25"
        />
        <button
          onClick={onSubmit}
          className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Generate Boxes
        </button>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-center">
          {error}
        </div>
      )}
    </div>
  );
};
