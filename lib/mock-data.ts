export type TicketStatus = "open" | "progress" | "done";

export type Service = {
  id: string;
  name: string;
  value: string;
  active: boolean;
};

export type Technician = {
  id: string;
  name: string;
  initials: string;
  email: string;
  availability: string[];
};

export type Client = {
  id: string;
  name: string;
  initials: string;
  email: string;
};

export type Ticket = {
  id: string;
  title: string;
  description: string;
  service: string;
  value: string;
  status: TicketStatus;
  client: Client;
  technician: Technician;
  createdAt: string;
  updatedAt: string;
};

export const services: Service[] = [
  { id: "s1", name: "Instalação de software", value: "R$ 180,00", active: true },
  { id: "s2", name: "Manutenção de hardware", value: "R$ 120,00", active: true },
  { id: "s3", name: "Suporte de rede", value: "R$ 150,00", active: true },
  { id: "s4", name: "Recuperação de dados", value: "R$ 250,00", active: true },
  { id: "s5", name: "Configuração de e-mail", value: "R$ 80,00", active: false },
];

export const technicians: Technician[] = [
  {
    id: "t1",
    name: "Carlos Silva",
    initials: "CS",
    email: "carlos.silva@test.com",
    availability: ["08:00", "10:00", "13:00", "15:00"],
  },
  {
    id: "t2",
    name: "Ana Oliveira",
    initials: "AO",
    email: "ana.oliveira@test.com",
    availability: ["09:00", "11:00", "14:00", "16:00"],
  },
  {
    id: "t3",
    name: "Marcos Pereira",
    initials: "MP",
    email: "marcos.pereira@test.com",
    availability: ["08:00", "09:00", "10:00", "11:00"],
  },
];

export const clients: Client[] = [
  { id: "c1", name: "André Costa", initials: "AC", email: "andre.costa@client.com" },
  { id: "c2", name: "Julia Maria", initials: "JM", email: "julia.maria@client.com" },
  { id: "c3", name: "Alice Souza", initials: "AS", email: "alice.souza@client.com" },
  { id: "c4", name: "Marcelo Rocha", initials: "MR", email: "marcelo.rocha@client.com" },
];

export const tickets: Ticket[] = [
  {
    id: "00003",
    title: "Rede lenta",
    description: "A conexão com a internet está muito lenta no setor financeiro.",
    service: "Instalação de Rede",
    value: "R$ 180,00",
    status: "open",
    client: clients[0],
    technician: technicians[0],
    createdAt: "13/04/25 20:56",
    updatedAt: "13/04/25 20:56",
  },
  {
    id: "00004",
    title: "Backup não está funcionando",
    description:
      "O sistema de backup automático parou de funcionar. Última execução bem-sucedida foi há uma semana.",
    service: "Recuperação de Dados",
    value: "R$ 395,00",
    status: "open",
    client: clients[0],
    technician: technicians[0],
    createdAt: "12/04/25 09:12",
    updatedAt: "12/04/25 15:20",
  },
  {
    id: "00005",
    title: "PC não liga",
    description: "O computador da recepção não apresenta sinal ao ligar.",
    service: "Troca de peças",
    value: "R$ 350,00",
    status: "open",
    client: clients[2],
    technician: technicians[1],
    createdAt: "12/04/25 10:11",
    updatedAt: "12/04/25 10:11",
  },
  {
    id: "00006",
    title: "Atualização de software",
    description: "Precisa atualizar o ERP para a versão mais recente.",
    service: "Instalação de software",
    value: "R$ 150,00",
    status: "progress",
    client: clients[1],
    technician: technicians[0],
    createdAt: "11/04/25 14:00",
    updatedAt: "12/04/25 09:30",
  },
  {
    id: "00007",
    title: "Ponto de acesso off",
    description: "O access point do 2º andar está offline.",
    service: "Suporte de Rede",
    value: "R$ 180,00",
    status: "done",
    client: clients[3],
    technician: technicians[2],
    createdAt: "10/04/25 15:13",
    updatedAt: "11/04/25 16:00",
  },
];

export const ticketExtras = [
  { name: "Assinatura de backup", value: "R$ 120,00" },
  { name: "Formatação do PC", value: "R$ 75,00" },
];
