import { useState } from 'react';
import type { Client } from './clientType';

interface ClientsProps {
  clients: Client[];
}

export default function ShowClients({ clients }: ClientsProps) {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  function handleUpdate(client: Client) {
    setSelectedClient(client);
  }

  return (
    <div className="clients-container">
      <h2>Clientes cadastrados</h2>

      <table className="clients-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td>{client.nome}</td>
              <td>{client.email}</td>
              <td>{client.telefone}</td>
              <td>
                <div className="client-actions">
                  <button
                    onClick={() => handleUpdate(client)}
                    className="edit-button"
                  >
                    Editar
                  </button>
                  <button className="delete-button">Excluir</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
