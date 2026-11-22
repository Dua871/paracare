import React from 'react';
import Navbar from './Navbar';

const AuthenticatedLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
  </>
);

export default AuthenticatedLayout;
