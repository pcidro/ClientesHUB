import { useState, type FormEvent } from 'react';
import './clients.css';
import type { Client } from './clientType';

export function CreateClient({
  getClients,
}: {
  getClients: () => Promise<Client[]>;
}) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  async function handleSubmit(e: FormEvent) {
    try {
      e.preventDefault();
      const response = await fetch('http://localhost:3001/clients', {
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'POST',
        body: JSON.stringify({ nome: nome, email: email, telefone: telefone }),
      });
      if (!response.ok) {
        throw new Error('Erro ao criar cliente');
      }
      const data: Client[] = await response.json();
      getClients();
      return data;
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="client-card">
      <h2>Cadastrar cliente</h2>
      <p>Preencha os dados do novo cliente.</p>

      <form onSubmit={handleSubmit} className="client-form">
        <div className="form-group">
          <label htmlFor="create-name">Nome</label>
          <input
            value={nome}
            onChange={(e) => setNome(e.currentTarget.value)}
            id="create-name"
            type="text"
            placeholder="Nome completo"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="create-email">E-mail</label>
          <input
            id="create-email"
            value={email}
            onChange={(e) => setEmail(e.currentTarget.value)}
            type="email"
            placeholder="cliente@email.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="create-phone">Telefone</label>
          <input
            value={telefone}
            onChange={(e) => setTelefone(e.currentTarget.value)}
            id="create-phone"
            type="tel"
            placeholder="(11) 99999-9999"
            required
          />
        </div>

        <button type="submit" className="btn-create">
          Cadastrar cliente
        </button>
      </form>
    </div>
  );
}
