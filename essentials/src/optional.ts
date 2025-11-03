function generateError( msg: string): never {
  throw new Error(msg);
}

type UserWithOptional = {
  name: string;
  age: number;
  role?: 'Admin' | 'Guest';
}
const input = '';

const didProvideInput = input || false;