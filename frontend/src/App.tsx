import { useEffect, useState } from 'react';
import { CreateClient } from './client/CreateClient';
import ShowClients from './client/ShowClients';
import type { Client } from './client/clientType';
import './client/clients.css';

export default function App() {
  const [clients, setClients] = useState<Client[]>([]);

  async function getClients() {
    try {
      const response = await fetch('http://localhost:3001/clients');
      const data: Client[] = await response.json();
      setClients(data);
      return data;
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getClients();
  }, []);

  return (
    <main className="container">
      <h1>Gerenciamento de clientes</h1>

      <div className="clients-grid">
        <CreateClient getClients={getClients} />
        <ShowClients clients={clients} getClients={getClients} />
      </div>
    </main>
  );
}
