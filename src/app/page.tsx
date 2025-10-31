"use client";

import React, { useState, useCallback, useEffect } from "react";
import { InputSection } from "@/components/InputSection";
import { BoxGrid } from "@/components/BoxGrid";
import { Instructions } from "@/components/Instructions";
import {
  validateNumberInput,
  calculateCShapePositions,
} from "@/utils/boxHelpers";

interface Box {
  id: number;
  isGreen: boolean;
  clickOrder: number | null;
}

export default function InteractiveBoxDisplay() {
  const [inputValue, setInputValue] = useState<string>("");
  const [boxCount, setBoxCount] = useState<number>(0);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [error, setError] = useState<string>("");
  const [isReverting, setIsReverting] = useState<boolean>(false);
  const [currentClickOrder, setCurrentClickOrder] = useState<number>(1);

  const generateBoxes = useCallback((count: number) => {
    const newBoxes: Box[] = Array.from({ length: count }, (_, index) => ({
      id: index,
      isGreen: false,
      clickOrder: null,
    }));
    setBoxes(newBoxes);
    setCurrentClickOrder(1);
  }, []);

  const handleInputSubmit = useCallback(() => {
    const validationError = validateNumberInput(inputValue, 5, 25);
    if (validationError) {
      setError(validationError);
      return;
    }
    const num = parseInt(inputValue);
    setError("");
    setBoxCount(num);
    generateBoxes(num);
    setIsReverting(false);
  }, [inputValue, generateBoxes]);

  const handleBoxClick = useCallback(
    (boxId: number) => {
      if (isReverting) return;
      setBoxes((prevBoxes) => {
        const newBoxes = [...prevBoxes];
        const box = newBoxes[boxId];
        if (!box.isGreen) {
          box.isGreen = true;
          box.clickOrder = currentClickOrder;
          setCurrentClickOrder((prev) => prev + 1);
        }
        return newBoxes;
      });
    },
    [isReverting, currentClickOrder]
  );

  useEffect(() => {
    if (boxes.length > 0 && boxes.every((box) => box.isGreen) && !isReverting) {
      setIsReverting(true);
      const sortedBoxes = [...boxes].sort(
        (a, b) => (b.clickOrder || 0) - (a.clickOrder || 0)
      );
      sortedBoxes.forEach((box, index) => {
        setTimeout(() => {
          setBoxes((prevBoxes) => {
            const newBoxes = [...prevBoxes];
            const targetBox = newBoxes.find((b) => b.id === box.id);
            if (targetBox) {
              targetBox.isGreen = false;
              targetBox.clickOrder = null;
            }
            return newBoxes;
          });
          if (index === sortedBoxes.length - 1) {
            setTimeout(() => {
              setIsReverting(false);
              setCurrentClickOrder(1);
            }, 100);
          }
        }, index * 1000);
      });
    }
  }, [boxes, isReverting]);

  const cShapePositions = calculateCShapePositions(boxCount);

  return (
    <main className="min-h-screen p-4 sm:p-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Interactive Box Display
          </h1>
          <p className="text-gray-600">
            A dynamic box generator with color interactions
          </p>
        </header>

        <InputSection
          inputValue={inputValue}
          error={error}
          onInputChange={setInputValue}
          onSubmit={handleInputSubmit}
        />

        {boxes.length > 0 && (
          <BoxGrid
            boxes={boxes}
            positions={cShapePositions}
            isReverting={isReverting}
            onBoxClick={handleBoxClick}
          />
        )}

        <Instructions />
      </div>
    </main>
  );
}
