import { useState } from 'react';
import type { Client } from './clientType';
import { EditClientModal } from './EditClientModal';
import './Modal.css';

interface ClientsProps {
  clients: Client[];
  getClients: () => Promise<Client[]>;
}

export default function ShowClients({ clients, getClients }: ClientsProps) {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [open, setOpen] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [errorEdit, setErrorEdit] = useState('');
  const [errorDelete, setErrorDelete] = useState('');

  function handleUpdate(client: Client) {
    setSelectedClient(client);
    setOpen(true);
    setEmail(client.email);
    setNome(client.nome);
    setTelefone(client.telefone);
  }

  async function updateClient(client: Client) {
    if (!selectedClient) {
      return;
    }

    try {
      setErrorEdit('');
      const res = await fetch(`http://localhost:3001/clients/${client.id}`, {
        headers: {
          'Content-Type': 'application/json',
        },
        method: 'PATCH',
        body: JSON.stringify({
          nome,
          email,
          telefone,
        }),
      });
      if (!res.ok) {
        throw new Error('Error ao atualizar');
      }
      setOpen(false);
      getClients();
      return res.json();
    } catch (error) {
      console.log(error);
      setErrorEdit('Erro ao atualizar. Tente novamente!');
    }
  }

  async function handleDelete(clientId: string) {
    setErrorDelete('');
    try {
      const res = await fetch(`http://localhost:3001/clients/${clientId}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error('Error to delete');
      }
      getClients();
    } catch (error) {
      console.log(error);
      setErrorDelete('Erro ao deletar. Tente novamente!');
    }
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
                  <button
                    onClick={() => handleDelete(client.id)}
                    className="delete-button"
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {errorDelete ? errorDelete : ''}
      <EditClientModal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Editar Cliente"
      >
        <div className="client-data">
          {selectedClient && (
            <>
              {errorEdit ? errorEdit : ''}
              <p>
                <strong>Nome:</strong>{' '}
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.currentTarget.value)}
                />
              </p>

              <p>
                <strong>E-mail:</strong>{' '}
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.currentTarget.value)}
                />
              </p>

              <p>
                <strong>Telefone:</strong>{' '}
                <input
                  type="text"
                  value={telefone}
                  onChange={(e) => setTelefone(e.currentTarget.value)}
                />
              </p>
            </>
          )}
        </div>

        <div className="modal-actions">
          <button
            onClick={() => setOpen(false)}
            className="modal-cancel-button"
          >
            Cancelar
          </button>

          <button
            onClick={() => {
              if (selectedClient) {
                updateClient(selectedClient);
              }
            }}
            className="modal-confirm-button"
          >
            Confirmar
          </button>
        </div>
      </EditClientModal>
    </div>
  );
}
