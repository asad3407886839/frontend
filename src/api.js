// src/api.js
import axios from 'axios';

const API_URL = 'http://localhost:3000/contacts';

export const getContacts = () => axios.get(API_URL);
export const createContact = (contact) => axios.post(API_URL, contact);
export const updateContact = (id, contact) => axios.put(`${API_URL}/${id}`, contact);
export const deleteContact = (id) => axios.delete(`${API_URL}/${id}`);
