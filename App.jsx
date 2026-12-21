import React, { useEffect, useState } from 'react';
import { apiRequest } from './api';

const photos = {
  Dog: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=700',
  Cat: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=700',
  Parrot: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=700',
  Rabbit: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=700'
};

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    if (username.trim() === 'admin' && password === '12345') {
      onLogin();
    } else {
      setError('Incorrect demo username or password.');
    }
  }

  return <main className="login-wrap">
    <section className="login-card">
      <div className="login-photo">
        <img src={photos.Dog} alt="A friendly dog" />
        <div><span>🐾 Happy Paws</span><p>Every pet deserves a loving home.</p></div>
      </div>
      <form className="login-form" onSubmit={submit}>
        <span className="eyebrow">ADOPT • LOVE • CARE</span>
        <h1>Pet Adoption Login</h1>
        <p>Welcome! Login to meet your new best friend.</p>
        <label>Username</label>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username" required />
        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" required />
        <button className="primary full">Login</button>
        {error && <p className="message error" role="alert">{error}</p>}
        <small className="demo">Demo login: admin / 12345</small>
      </form>
    </section>
  </main>;
}

function PetCard({ pet, onAdopt }) {
  return <article className="pet-card">
    <div className="pet-image">
      <img src={photos[pet.type] || photos.Dog} alt={`${pet.name} the ${pet.type}`} loading="lazy" />
      <span>{pet.type || 'Pet'}</span>
    </div>
    <div className="pet-info">
      <h3>{pet.name}</h3>
      <p><span>Age</span><strong>{pet.age}</strong></p>
      <p><span>Adoption fee</span><strong>₹{Number(pet.fee || 0).toLocaleString('en-IN')}</strong></p>
      <button className="primary full" onClick={() => onAdopt(pet)}>Adopt Now →</button>
    </div>
  </article>;
}

function Adoption({ pet, onBack }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const petId = pet?._id || pet?.id || pet?.pet_id;

  async function submit(e) {
    e.preventDefault();
    if (!name.trim()) return setMessage('Please enter customer name.');
    if (!date) return setMessage('Please select adoption date.');
    if (!petId) return setMessage('Pet ID is missing. Please refresh the pet list.');
    const fee = Number(pet.fee);
    if (!Number.isFinite(fee) || fee < 0) return setMessage('Invalid adoption fee.');

    setBusy(true);
    setMessage('');
    try {
      const result = await apiRequest('/api/adoptions', {
        method: 'POST',
        body: JSON.stringify({
          customer_name: name.trim(),
          pet_id: String(petId),
          adoption_date: date,
          total_fee: fee
        })
      });
      setMessage(result.message || 'Adoption successfully saved!');
      setName('');
      setDate('');
    } catch (err) {
      setMessage(err.message || 'Unable to save adoption.');
    } finally {
      setBusy(false);
    }
  }

  return <main className="adoption-page">
    <section className="adoption-card">
      <button className="back-link" onClick={onBack}>← Back to pets</button>
      <div className="adoption-title"><span>🐾</span><h1>Happy Paws</h1><h2>Pet Adoption Form</h2><p>Complete the details to welcome your new friend!</p></div>
      <div className="selected-pet">
        <img src={photos[pet.type] || photos.Dog} alt={pet.name} />
        <div><span className="eyebrow">{pet.type}</span><h3>{pet.name}</h3><p>Age: {pet.age}</p><strong>₹{Number(pet.fee || 0).toLocaleString('en-IN')}</strong><small>Adoption fee</small></div>
      </div>
      <form onSubmit={submit}>
        <label htmlFor="customerName">Customer Name</label>
        <input id="customerName" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" maxLength="100" required />
        <label htmlFor="adoptionDate">Adoption Date</label>
        <input id="adoptionDate" type="date" value={date} onChange={e => setDate(e.target.value)} required />
        <button className="primary full" disabled={busy}>{busy ? 'Submitting...' : 'Confirm Adoption'}</button>
        {message && <p className={`message ${/success/i.test(message) ? 'success' : 'error'}`} role="status">{message}</p>}
      </form>
    </section>
  </main>;
}

function Home({ onAdopt }) {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadPets() {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/api/pets');
      setPets(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Unable to load pets.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadPets(); }, []);

  return <div className="home">
    <nav className="navbar"><a href="#" className="brand">🐾 Happy Paws</a><span>Find Your New Best Friend</span></nav>
    <section className="hero">
      <div className="hero-content"><span className="hero-tag">🐾 ADOPT • LOVE • CARE</span><h1>Give a Pet a Loving Home</h1><p>Meet your new best friend. Every pet deserves happiness, care and a family to call home.</p><a className="primary hero-button" href="#available-pets">Explore Pets ↓</a></div>
    </section>
    <section className="pets-section" id="available-pets">
      <div className="section-heading"><span className="eyebrow">FIND YOUR COMPANION</span><h2>Available Pets for Adoption</h2><p>Meet our adorable friends waiting for a loving family.</p></div>
      {loading && <p className="center">Loading pets...</p>}
      {error && <div className="error-panel"><p>{error}</p><button className="secondary" onClick={loadPets}>Try again</button></div>}
      {!loading && !error && (pets.length ? <div className="pet-grid">{pets.map(p => <PetCard key={p._id || p.id} pet={p} onAdopt={onAdopt} />)}</div> : <p className="center">No pets are currently available.</p>)}
    </section>
    <footer><h2>🐾 Happy Paws</h2><p>Making every adoption a happy beginning.</p><small>© 2026 Happy Paws. All Rights Reserved.</small></footer>
  </div>;
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
  if (selectedPet) return <Adoption pet={selectedPet} onBack={() => setSelectedPet(null)} />;
  return <Home onAdopt={setSelectedPet} />;
}
