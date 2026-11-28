
import { useState } from 'react';
import './App.css';

function App() {
  const [pets, setPets] = useState([
    {
      id: 1,
      name: 'Buddy',
      type: 'Dog',
      age: 3,
      owner: 'John',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500'
    },
    {
      id: 2,
      name: 'Luna',
      type: 'Cat',
      age: 2,
      owner: 'Mary',
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=500'
    },
    {
      id: 3,
      name: 'Max',
      type: 'Dog',
      age: 4,
      owner: 'James',
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500'
    }
  ]);

  const [name, setName] = useState('');
  const [type, setType] = useState('Dog');
  const [age, setAge] = useState('');
  const [owner, setOwner] = useState('');
  const [search, setSearch] = useState('');

  // Add pet
  const addPet = (e) => {
    e.preventDefault();

    if (!name.trim() || !owner.trim() || age === '' || Number(age) < 0) {
      alert('Please complete all fields.');
      return;
    }

    const newPet = {
      id: Date.now(),
      name,
      type,
      age: Number(age),
      owner,
      image: type === 'Cat'
        ? 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=500'
        : 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500'
    };

    setPets([...pets, newPet]);

    setName('');
    setType('Dog');
    setAge('');
    setOwner('');
  };

  // Delete pet
  const deletePet = (id) => {
    setPets(pets.filter((pet) => pet.id !== id));
  };

  // Search pet
  const filteredPets = pets.filter((pet) =>
    pet.name.toLowerCase().includes(search.toLowerCase()) ||
    pet.type.toLowerCase().includes(search.toLowerCase()) ||
    pet.owner.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <header className="header">
        <h1>🐾 Pet Care Management</h1>
        <p>Take care of your lovely pets!</p>
      </header>

      <main className="container">

        <div className="stats">
          <h2>Total Pets: {pets.length}</h2>
        </div>

        <section className="form-section">
          <h2>Register New Pet</h2>

          <form onSubmit={addPet}>

            <input
              type="text"
              placeholder="Pet Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option>Dog</option>
              <option>Cat</option>
              <option>Bird</option>
              <option>Rabbit</option>
            </select>

            <input
              type="number"
              placeholder="Pet Age"
              min="0"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />

            <input
              type="text"
              placeholder="Owner Name"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
            />

            <button type="submit">+ Add Pet</button>

          </form>
        </section>

        <section className="pets-section">

          <div className="pets-heading">
            <h2>My Pets</h2>

            <input
              type="text"
              placeholder="Search pet or owner..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="pet-list">

            {filteredPets.length > 0 ? (
              filteredPets.map((pet) => (

                <div className="pet-card" key={pet.id}>

                  <img src={pet.image} alt={pet.name} />

                  <div className="pet-info">
                    <h3>{pet.name}</h3>

                    <p>Type: {pet.type}</p>
                    <p>Age: {pet.age} years old</p>
                    <p>Owner: {pet.owner}</p>

                    <button
                      className="delete-btn"
                      onClick={() => deletePet(pet.id)}
                    >
                      Delete Pet
                    </button>
                  </div>

                </div>

              ))
            ) : (
              <p>No pets found.</p>
            )}

          </div>

        </section>

      </main>

      <footer>
        <p>© 2026 Pet Care Management App</p>
      </footer>

    </div>
  );
}

export default App;