import { User } from '../types';

export const mockUsers: User[] = [
  {
    id: 1,
    name: "John Smith",
    email: "owner@salon.com",
    phone: "+1234567800",
    role: "owner",
    businessId: 1,
    avatar: "https://ui-avatars.com/api/?name=John+Smith&background=8B5CF6&color=fff"
  },
  {
    id: 2,
    name: "Jane Doe",
    email: "manager@salon.com",
    phone: "+1234567801",
    role: "manager",
    businessId: 1,
    locationId: 1,
    avatar: "https://ui-avatars.com/api/?name=Jane+Doe&background=EC4899&color=fff"
  },
  {
    id: 3,
    name: "Emma Wilson",
    email: "receptionist@salon.com",
    phone: "+1234567802",
    role: "receptionist",
    businessId: 1,
    locationId: 1,
    avatar: "https://ui-avatars.com/api/?name=Emma+Wilson&background=10B981&color=fff"
  }
];

export const findUserByEmail = (email: string): User | undefined => {
  return mockUsers.find(user => user.email.toLowerCase() === email.toLowerCase());
};

export const getMockUserByRole = (role: User['role']): User => {
  const user = mockUsers.find(u => u.role === role);
  return user || mockUsers[0];
};
