import React from 'react'

interface Box {
  id: number
  isGreen: boolean
  clickOrder: number | null
}

interface BoxGridProps {
  boxes: Box[]
  positions: { row: number; col: number }[]
  isReverting: boolean
  onBoxClick: (boxId: number) => void
}

export const BoxGrid: React.FC<BoxGridProps> = ({
  boxes,
  positions,
  isReverting,
  onBoxClick,
}) => {
  const maxCol = Math.max(...positions.map(pos => pos.col), 0)
  const maxRow = Math.max(...positions.map(pos => pos.row), 0)

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 text-center">
        Click the boxes to turn them green!
      </h2>
      
      <div 
        className="relative mx-auto"
        style={{
          width: `${(maxCol + 1) * 60}px`,
          height: `${(maxRow + 1) * 60}px`,
          minHeight: '120px'
        }}
      >
        {boxes.map((box, index) => {
          const position = positions[index]
          if (!position) return null
          
          return (
            <button
              key={box.id}
              onClick={() => onBoxClick(box.id)}
              disabled={isReverting || box.isGreen}
              className={`absolute w-12 h-12 border-2 border-gray-800 rounded transition-all duration-300 ${
                box.isGreen 
                  ? 'bg-green-500 cursor-default' 
                  : 'bg-red-500 hover:bg-red-600 hover:scale-105 active:scale-95 cursor-pointer'
              } ${isReverting ? 'cursor-not-allowed' : ''}`}
              style={{
                left: `${position.col * 60}px`,
                top: `${position.row * 60}px`
              }}
              aria-label={`Box ${box.id + 1}, currently ${box.isGreen ? 'green' : 'red'}`}
            />
          )
        })}
      </div>
      
      {isReverting && (
        <div className="mt-6 text-center text-lg font-medium text-blue-600">
          Reverting boxes...
        </div>
      )}
    </div>
  )
}
