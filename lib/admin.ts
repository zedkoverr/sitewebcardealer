import { headers } from 'next/headers';

export function isAdminRequest() {
  const token = headers().get('x-admin-token');
  return token && process.env.ADMIN_TOKEN && token === process.env.ADMIN_TOKEN;
}
