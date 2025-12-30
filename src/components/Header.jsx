import React from 'react'

function Header({ viewMode, onViewModeChange }) {
  return (
    <header className="header">
      <h1>Flange Visualizer</h1>
      <div className="view-toggle">
        <button 
          className={`toggle-btn ${viewMode === '2d' ? 'active' : ''}`}
          onClick={() => onViewModeChange('2d')}
        >
          2D View
        </button>
        <button 
          className={`toggle-btn ${viewMode === '3d' ? 'active' : ''}`}
          onClick={() => onViewModeChange('3d')}
        >
          3D View
        </button>
      </div>
    </header>
  )
}

export default Header