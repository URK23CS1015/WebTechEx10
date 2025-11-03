import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { Container, Title, Subtitle } from './components/Layout';
import Form from './components/Form';
import Input from './components/Input';
import Button from './components/Button';
import { List, ListItem, DeleteButton } from './components/DonationList';

const baseURL = 'https://web-tech-ex10.vercel.app';

function App() {
  const [donations, setDonations] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  useEffect(() => {
    if (token) {
      setIsLoggedIn(true);
      fetchDonations();
    }
  }, [token]);

  const fetchDonations = async () => {
    try {
      const res = await axios.get(`${baseURL}/donations`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDonations(res.data);
    } catch (err) {
      if (err.response && err.response.status === 401) {
        logout();
      }
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return alert('Fill all registration fields');
    try {
      await axios.post(`${baseURL}/auth/register`, { name, email, password });
      alert('Registration successful! Please log in.');
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      alert(err.response?.data?.error || 'Registration failed');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert('Fill all login fields');
    try {
      const res = await axios.post(`${baseURL}/auth/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
      setIsLoggedIn(true);
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      alert(err.response?.data?.error || 'Login failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setIsLoggedIn(false);
    setDonations([]);
  };

  const handleSubmitDonation = async (e) => {
    e.preventDefault();
    if (!name || !amount) return alert('Fill all donation fields');
    try {
      await axios.post(`${baseURL}/donations/donate`, { name, amount: Number(amount) }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setName('');
      setAmount('');
      fetchDonations();
    } catch (err) {
      alert('Donation failed');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${baseURL}/donations/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchDonations();
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <Container>
      <Title>Donation Platform</Title>

      {!isLoggedIn ? (
        <>
          <Subtitle>Register</Subtitle>
          <Form onSubmit={handleRegister}>
            <Input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
            <Input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            <Input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            <Button color="#28a745" hoverColor="#218838" type="submit">Register</Button>
          </Form>

          <Subtitle>Login</Subtitle>
          <Form onSubmit={handleLogin}>
            <Input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            <Input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            <Button color="#007bff" hoverColor="#0069d9" type="submit">Login</Button>
          </Form>
        </>
      ) : (
        <>
          <Button color="#dc3545" hoverColor="#c82333" onClick={logout} style={{ marginBottom: '24px' }}>
            Logout
          </Button>

          <Subtitle>Make a Donation</Subtitle>
          <Form onSubmit={handleSubmitDonation}>
            <Input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required />
            <Input placeholder="Donation Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} required />
            <Button color="#007bff" hoverColor="#0069d9" type="submit">Donate</Button>
          </Form>

          <Subtitle>Donations</Subtitle>
          <List>
            {donations.map(d => (
              <ListItem key={d._id}>
                <span>{d.name} donated ${d.amount.toFixed(2)}</span>
                <DeleteButton onClick={() => handleDelete(d._id)}>Delete</DeleteButton>
              </ListItem>
            ))}
          </List>
        </>
      )}
    </Container>
  );
}

export default App;
