import { useState } from 'react'
import { FiPlus, FiEdit2, FiArchive, FiX, FiCheck } from 'react-icons/fi'
import useStore from '../store/useStore'

function Strategies({ strategies, onAddStrategy }) {
  const { archiveStrategy, editStrategy } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      editStrategy(editingId, formData)
      setEditingId(null)
    } else {
      onAddStrategy(formData)
    }
    setFormData({ name: '', description: '' })
    setShowForm(false)
  }

  const handleEdit = (strategy) => {
    setFormData({ name: strategy.name, description: strategy.description })
    setEditingId(strategy.id)
    setShowForm(true)
  }

  const handleCancel = () => {
    setFormData({ name: '', description: '' })
    setEditingId(null)
    setShowForm(false)
  }

  return (
    <div>
      <div className="header">
        <h1>Trading Strategies</h1>
        <button 
          className="btn btn-primary"
          onClick={() => showForm ? handleCancel() : setShowForm(true)}
        >
          {showForm ? <FiX /> : <FiPlus />}
          {showForm ? 'Cancel' : 'Add'}
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => handleCancel()}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingId ? 'Edit Strategy' : 'Add New Strategy'}</h3>
              <button className="modal-close" onClick={() => handleCancel()}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Strategy Name:</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter strategy name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description:</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="4"
                  placeholder="Describe your trading strategy..."
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-danger" onClick={() => handleCancel()}>
                  <FiX /> Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  <FiCheck /> {editingId ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div>
        {strategies.filter(s => !s.archived).length === 0 ? (
          <div className="card">
            <p>No strategies created yet. Click "Add Strategy" to get started.</p>
          </div>
        ) : (
          strategies.filter(s => !s.archived).map(strategy => (
            <div key={strategy.id} className="strategy-card">
              <div className="strategy-header">
                <div className="strategy-title">
                  <h3>{strategy.name}</h3>
                  <span className="strategy-date">
                    {new Date(strategy.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="strategy-actions">
                  <button 
                    className="icon-btn edit-btn"
                    onClick={() => handleEdit(strategy)}
                    title="Edit Strategy"
                  >
                    <FiEdit2 />
                  </button>
                  <button 
                    className="icon-btn archive-btn"
                    onClick={() => archiveStrategy(strategy.id)}
                    title="Archive Strategy"
                  >
                    <FiArchive />
                  </button>
                </div>
              </div>
              <div className="strategy-description">
                {strategy.description}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Strategies