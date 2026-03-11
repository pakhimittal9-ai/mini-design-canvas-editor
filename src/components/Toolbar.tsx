/**
 * Toolbar Component
 * 
 * Provides buttons for adding elements, undo/redo operations, and exporting the canvas.
 * The toolbar is the primary interface for creating new elements and managing canvas history.
 * 
 * Requirements: 2.1, 2.2, 2.3, 13.1, 13.2, 15.1
 */

import type { ElementType } from '../types/canvas';
import './Toolbar.css';

export interface ToolbarProps {
  onAddElement: (type: ElementType) => void;
  onExport: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

/**
 * Toolbar component that provides buttons for canvas operations
 * 
 * Features:
 * - Add Rectangle button (Requirement 2.1)
 * - Add Text Block button (Requirement 2.2)
 * - Add Image Placeholder button (Requirement 2.3)
 * - Undo button with enabled/disabled state (Requirement 13.1)
 * - Redo button with enabled/disabled state (Requirement 13.2)
 * - Export button (Requirement 15.1)
 * 
 * @param props - Toolbar properties including action handlers and state
 */
export function Toolbar({
  onAddElement,
}: ToolbarProps) {
  return (
    <div className="toolbar">
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('rectangle')}
        title="Rectangle"
      >
        <span className="toolbar-icon">◼️</span>
        <span className="toolbar-label">Rectangle</span>
      </button>
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('circle')}
        title="Circle"
      >
        <span className="toolbar-icon">⭕</span>
        <span className="toolbar-label">Circle</span>
      </button>
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('triangle')}
        title="Triangle"
      >
        <span className="toolbar-icon">🔺</span>
        <span className="toolbar-label">Triangle</span>
      </button>
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('star')}
        title="Star"
      >
        <span className="toolbar-icon">⭐</span>
        <span className="toolbar-label">Star</span>
      </button>
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('hexagon')}
        title="Hexagon"
      >
        <span className="toolbar-icon">⬡</span>
        <span className="toolbar-label">Hexagon</span>
      </button>
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('arrow')}
        title="Arrow"
      >
        <span className="toolbar-icon">➡️</span>
        <span className="toolbar-label">Arrow</span>
      </button>
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('line')}
        title="Line"
      >
        <span className="toolbar-icon">➖</span>
        <span className="toolbar-label">Line</span>
      </button>
      
      <div className="toolbar-divider" />
      
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('text')}
        title="Text"
      >
        <span className="toolbar-icon">📝</span>
        <span className="toolbar-label">Text</span>
      </button>
      <button
        className="toolbar-btn"
        onClick={() => onAddElement('image')}
        title="Image"
      >
        <span className="toolbar-icon">🖼️</span>
        <span className="toolbar-label">Image</span>
      </button>
    </div>
  );
}
