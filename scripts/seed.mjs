import { writeFileSync } from 'fs';

const count = parseInt(process.argv[2]) || 10;

const response = await fetch(`https://randomuser.me/api/?results=${count}&nat=br&noinfo`);
const { results } = await response.json();

function gerarCPF() {
  const n = () => Math.floor(Math.random() * 9);
  const nums = Array.from({ length: 9 }, n);
  const d1 = (nums.reduce((acc, v, i) => acc + v * (10 - i), 0) * 10) % 11 % 10;
  const d2 = ([...nums, d1].reduce((acc, v, i) => acc + v * (11 - i), 0) * 10) % 11 % 10;
  const cpf = [...nums, d1, d2].join('');
  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

function formatarTelefone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10
    ? `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`
    : phone;
}

const db = {
  users: results.map((u, i) => ({
    id: i + 1,
    name: `${u.name.first} ${u.name.last}`,
    email: u.email,
    phone: formatarTelefone(u.phone),
    phoneType: ['celular', 'telefone'][Math.floor(Math.random() * 2)],
    cpf: gerarCPF(),
  })),
};

writeFileSync('./db.json', JSON.stringify(db, null, 2));
console.log(`✅ db.json criado com ${db.users.length} usuários`);