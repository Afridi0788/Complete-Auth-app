export default interface User {
  id: string;
  name?: string;
  email: string;
    password: string;
    image?: string;
  createdAt?: string;
    updatedAt?: string;
    enabled: boolean;
    provider: string;
}