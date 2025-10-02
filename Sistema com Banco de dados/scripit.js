function App() {
  const [form, setForm] = React.useState({
    cliente: '',
    unidade: '',
    codigo: '',
    hostname: '',
    ip: '',
    setor: '',
    sistema: '',
    antivirus: '',
    ram: '',
    office: '',
    processador: '',
    armazenamento: '',
    marca: '',
    licensas: '',
    status: ''
  });
  const [computers, setComputers] = React.useState([]);
  const [lastAction, setLastAction] = React.useState('');
  const [user] = React.useState('Admin'); // Usuário fixo para simplicidade

  const getBrasiliaDateTime = () => {
    return new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const currentDateTime = getBrasiliaDateTime();
    const payload = {
      ...form,
      criadoPor: user,
      criadoEm: currentDateTime,
      editadoPor: user,
      editadoEm: currentDateTime
    };

    try {
      const existing = computers.find(c => c.codigo === form.codigo);
      if (existing) {
        await fetch(`/api/computadores/${form.codigo}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        setLastAction(`Computador ${form.codigo} atualizado por ${user}`);
      } else {
        await fetch('/api/computadores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        setLastAction(`Computador ${form.codigo} adicionado por ${user}`);
      }
      loadComputers();
      handleClear();
    } catch (error) {
      console.error('Erro ao salvar:', error);
      setLastAction('Erro ao salvar computador');
    }
  };

  const loadComputers = async () => {
    try {
      const res = await fetch('/api/computadores');
      if (!res.ok) throw new Error('Erro ao carregar computadores');
      const data = await res.json();
      setComputers(data);
    } catch (error) {
      console.error('Erro ao carregar:', error);
      setLastAction('Erro ao carregar computadores');
    }
  };

  const handleClear = () => {
    setForm({
      cliente: '',
      unidade: '',
      codigo: '',
      hostname: '',
      ip: '',
      setor: '',
      sistema: '',
      antivirus: '',
      ram: '',
      office: '',
      processador: '',
      armazenamento: '',
      marca: '',
      licensas: '',
      status: ''
    });
  };

  const handleDelete = async (codigo) => {
    try {
      await fetch(`/api/computadores/${codigo}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });
      setLastAction(`Computador ${codigo} deletado por ${user}`);
      loadComputers();
    } catch (error) {
      console.error('Erro ao deletar:', error);
      setLastAction('Erro ao deletar computador');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleEdit = (computer) => {
    setForm(computer);
  };

  React.useEffect(() => {
    loadComputers();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Estoque de Computadores</h1>
      {lastAction && <p className="text-lg text-blue-600">{lastAction}</p>}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Adicionar/Editar Computador</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="cliente" value={form.cliente} onChange={handleInputChange} placeholder="Cliente" className="p-2 border rounded" />
          <input name="unidade" value={form.unidade} onChange={handleInputChange} placeholder="Unidade" className="p-2 border rounded" />
          <input name="codigo" value={form.codigo} onChange={handleInputChange} placeholder="Código" required className="p-2 border rounded" />
          <input name="hostname" value={form.hostname} onChange={handleInputChange} placeholder="Hostname" className="p-2 border rounded" />
          <input name="ip" value={form.ip} onChange={handleInputChange} placeholder="IP" className="p-2 border rounded" />
          <input name="setor" value={form.setor} onChange={handleInputChange} placeholder="Setor" className="p-2 border rounded" />
          <input name="sistema" value={form.sistema} onChange={handleInputChange} placeholder="Sistema" className="p-2 border rounded" />
          <input name="antivirus" value={form.antivirus} onChange={handleInputChange} placeholder="Antivírus" className="p-2 border rounded" />
          <input name="ram" value={form.ram} onChange={handleInputChange} placeholder="RAM" className="p-2 border rounded" />
          <input name="office" value={form.office} onChange={handleInputChange} placeholder="Office" className="p-2 border rounded" />
          <input name="processador" value={form.processador} onChange={handleInputChange} placeholder="Processador" className="p-2 border rounded" />
          <input name="armazenamento" value={form.armazenamento} onChange={handleInputChange} placeholder="Armazenamento" className="p-2 border rounded" />
          <input name="marca" value={form.marca} onChange={handleInputChange} placeholder="Marca" className="p-2 border rounded" />
          <input name="licensas" value={form.licensas} onChange={handleInputChange} placeholder="Licenças" className="p-2 border rounded" />
          <input name="status" value={form.status} onChange={handleInputChange} placeholder="Status" className="p-2 border rounded" />
        </div>
        <div className="mt-4 space-x-2">
          <button type="button" onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Salvar</button>
          <button type="button" onClick={handleClear} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Limpar</button>
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Lista de Computadores</h2>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 text-left">Cliente</th>
                <th className="p-2 text-left">Unidade</th>
                <th className="p-2 text-left">Código</th>
                <th className="p-2 text-left">Hostname</th>
                <th className="p-2 text-left">IP</th>
                <th className="p-2 text-left">Ações</th>
              </tr>
            </thead>
            <tbody>
              {computers.map(c => (
                <tr key={c.codigo} className="border-t">
                  <td className="p-2">{c.cliente}</td>
                  <td className="p-2">{c.unidade}</td>
                  <td className="p-2">{c.codigo}</td>
                  <td className="p-2">{c.hostname}</td>
                  <td className="p-2">{c.ip}</td>
                  <td className="p-2">
                    <button onClick={() => handleEdit(c)} className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600">Editar</button>
                    <button onClick={() => handleDelete(c.codigo)} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Deletar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));