import React from "react";

export const Instructions: React.FC = () => {
  return (
    <div className="mt-8 bg-blue-50 rounded-lg p-6 border border-blue-200">
      <h3 className="text-lg font-semibold mb-3 text-blue-800">Instructions</h3>
      <ul className="list-disc list-inside space-y-2 text-blue-700">
        <li>Enter a number between 5 and 25 to generate boxes</li>
        <li>Click on red boxes to turn them green</li>
        <li>When all boxes are green, they automatically revert to red</li>
        <li>Boxes revert in reverse order (last clicked first)</li>
        <li>Boxes are arranged in a C-shape pattern</li>
      </ul>
    </div>
  );
};
