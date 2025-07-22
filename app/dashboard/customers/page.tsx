import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customers',
};
export default function Page() {
  return (
  <div className="h-screen relative">
      <p className="border-2 text-2xl font-bold text-red-700 absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2">
        Customer Page
      </p>
    </div>
)}