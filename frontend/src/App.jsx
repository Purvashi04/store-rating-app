import { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

const API_URL = 'http://localhost:3000/api';

function App() {
  const [stores, setStores] = useState([]);
  const [newStore, setNewStore] = useState({ name: '', address: '', description: '' });
  const [view, setView] = useState('list');
  const [selectedStore, setSelectedStore] = useState(null);
  const [rating, setRating] = useState({ score: 5, comment: '' });

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await axios.get(`${API_URL}/stores`);
      setStores(res.data);
    } catch (err) {
      console.error("Failed to fetch stores", err);
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/stores`, newStore);
      setNewStore({ name: '', address: '', description: '' });
      setView('list');
      fetchStores();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRateStore = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/ratings`, {
        storeId: selectedStore.id,
        score: parseInt(rating.score),
        comment: rating.comment
      });
      setRating({ score: 5, comment: '' });
      setSelectedStore(null);
      fetchStores();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <header className="header glass">
        <h1>Store Rater</h1>
        <button className="btn-primary" onClick={() => setView('add')}>+ Add Store</button>
      </header>

      {view === 'add' && (
        <div className="modal-overlay">
          <div className="card glass modal">
            <h2>Add New Store</h2>
            <form onSubmit={handleAddStore}>
              <div className="form-group">
                <input placeholder="Store Name" value={newStore.name} onChange={e => setNewStore({ ...newStore, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <input placeholder="Address" value={newStore.address} onChange={e => setNewStore({ ...newStore, address: e.target.value })} required />
              </div>
              <div className="form-group">
                <textarea placeholder="Description" value={newStore.description} onChange={e => setNewStore({ ...newStore, description: e.target.value })} />
              </div>
              <div className="actions">
                <button type="submit" className="btn-success">Save</button>
                <button type="button" className="btn-cancel" onClick={() => setView('list')}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedStore && (
        <div className="modal-overlay">
          <div className="card glass modal">
            <h2>Rate {selectedStore.name}</h2>
            <form onSubmit={handleRateStore}>
              <div className="form-group">
                <label>Score: </label>
                <select value={rating.score} onChange={e => setRating({ ...rating, score: e.target.value })}>
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} Stars</option>)}
                </select>
              </div>
              <div className="form-group">
                <textarea placeholder="Comment (optional)" value={rating.comment} onChange={e => setRating({ ...rating, comment: e.target.value })} />
              </div>
              <div className="actions">
                <button type="submit" className="btn-success">Submit Rating</button>
                <button type="button" className="btn-cancel" onClick={() => setSelectedStore(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid">
        {stores.map(store => (
          <div key={store.id} className="card glass store-card">
            <div className="store-info">
              <h3>{store.name}</h3>
              <p className="address">{store.address}</p>
              <p className="desc">{store.description}</p>
            </div>
            <div className="store-stats">
              <span className="rating-badge">
                {store.ratings?.length ? (store.ratings.reduce((acc, r) => acc + r.score, 0) / store.ratings.length).toFixed(1) : 'New'} ★
              </span>
              <button className="btn-rate" onClick={() => setSelectedStore(store)}>Rate</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
