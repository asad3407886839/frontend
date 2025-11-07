// ContactUs Detail
import React, { useEffect, useState } from 'react';

const UserInfo = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch('http://localhost:5000/contacts'); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setContacts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div className="w-full max-w-4xl p-6 mx-auto mt-8">
      <h2 className="mb-6 text-2xl font-bold text-black">User Information</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
          <thead>
            <tr className="text-sm leading-normal text-gray-600 uppercase bg-gradient-to-r from-yellow-400 to-yellow-600">
              <th className="px-6 py-3 text-left border-r border-gray-300">Name</th>
              <th className="px-6 py-3 text-left border-r border-gray-300">Email</th>
              <th className="px-6 py-3 text-left border-r border-gray-300">Contact</th>
              <th className="px-6 py-3 text-left border-r border-gray-300">Subject</th>       
              <th className="px-6 py-3 text-left border-r border-gray-300">Message</th>
              
            </tr>
          </thead>
          <tbody className="text-sm font-light text-gray-700">
            {contacts.map((contact, index) => (
              <tr
                key={index}
                className="text-black border-b border-gray-300 hover:bg-gray-100 font-md"
              >
                <td className="px-6 py-3 text-left border-r border-gray-300 whitespace-nowrap">
                  {contact.name}
                </td>
                <td className="px-6 py-3 text-left border-r border-gray-300 whitespace-nowrap">
                  {contact.email}
                </td>
                <td className="px-6 py-3 text-left border-r border-gray-300 whitespace-nowrap">
                  {contact.contact}
                </td>
                <td className="px-6 py-3 text-left border-r border-gray-300 whitespace-nowrap">
                  {contact.subject}
                </td>
                <td className="px-6 py-3 text-left border-r border-gray-300 whitespace-nowrap">
                  {contact.message}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserInfo;


