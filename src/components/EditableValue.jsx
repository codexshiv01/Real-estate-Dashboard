import { useState, useEffect } from 'react'

const EditableValue = ({ 
  value, 
  onSave, 
  className = '', 
  prefix = '', 
  suffix = '',
  type = 'text',
  storageKey 
}) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)

  useEffect(() => {
    // Load from localStorage on mount
    if (storageKey) {
      const saved = localStorage.getItem(storageKey)
      if (saved !== null) {
        const parsedValue = type === 'number' ? Number(saved) : saved
        setEditValue(parsedValue)
        onSave && onSave(parsedValue)
      }
    }
  }, [storageKey, type, onSave])

  const handleSave = () => {
    let finalValue = editValue
    
    if (type === 'number') {
      finalValue = Number(editValue) || 0
    }
    
    // Save to localStorage
    if (storageKey) {
      localStorage.setItem(storageKey, finalValue.toString())
    }
    
    onSave && onSave(finalValue)
    setIsEditing(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      setEditValue(value)
      setIsEditing(false)
    }
  }

  const formatValue = (val) => {
    if (type === 'currency') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }).format(val)
    }
    if (type === 'number') {
      return new Intl.NumberFormat('en-US').format(val)
    }
    return val
  }

  return (
    <span className={`editable-value ${className}`}>
      {isEditing ? (
        <input
          type={type === 'currency' || type === 'number' ? 'number' : 'text'}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyPress}
          autoFocus
          style={{ 
            width: '100%', 
            textAlign: 'center',
            border: 'none',
            background: 'transparent',
            fontSize: 'inherit',
            fontWeight: 'inherit',
            color: '#ffffff'
          }}
        />
      ) : (
        <span onClick={() => setIsEditing(true)} style={{ color: '#ffffff' }}>
          {prefix}{formatValue(editValue)}{suffix}
        </span>
      )}
    </span>
  )
}

export default EditableValue
