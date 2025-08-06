import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';
import Customer from './pages/Customer/Customer';
import Transaction from './pages/Transaction/Transaction';
import Account from './pages/Account/Account';
import Transfer from './pages/Transfer/Transfer';
import NotFound from './pages/NotFound/NotFound';
import Layout from './layout/Layout';
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="account" element={<Account />} />
        <Route path="customer" element={<Customer />} />
        <Route path="transaction" element={<Transaction />} />
        <Route path="transfer" element={<Transfer />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}