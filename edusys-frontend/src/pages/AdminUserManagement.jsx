import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';
import { toast } from 'react-toastify';

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const PageTitle = styled.h1``;

const ErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.875rem;
  margin-top: -${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

// Mock Data
const usersData = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Director' },
  { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com', role: 'Professor' },
];

const tableColumns = [
  { Header: 'Name', accessor: 'name' },
  { Header: 'Email', accessor: 'email' },
  { Header: 'Role', accessor: 'role' },
];

// Form Schema
const userSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(8, 'Password must be at least 8 characters').required('Password is required'),
  role: yup.string().oneOf(['Admin', 'Director', 'Professor'], 'Role must be Admin, Director, or Professor').required('Role is required'),
});

// User Form Component
const UserForm = ({ onSubmit, onCancel }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(userSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div style={{ marginBottom: '16px' }}>
        <Input {...register('name')} placeholder="Full Name" />
        {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
      </div>
      <div style={{ marginBottom: '16px' }}>
        <Input {...register('email')} placeholder="Email Address" />
        {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
      </div>
      <div style={{ marginBottom: '16px' }}>
        <Input {...register('password')} type="password" placeholder="Password" />
        {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
      </div>
      <div style={{ marginBottom: '16px' }}>
        {/* In a real app, this would be a <select> or custom dropdown component */}
        <Input {...register('role')} placeholder="Role (Admin, Director, Professor)" />
        {errors.role && <ErrorMessage>{errors.role.message}</ErrorMessage>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save User</Button>
      </div>
    </form>
  );
};


const AdminUserManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddUser = (data) => {
    console.log('New user data:', data);
    // Here you would typically make an API call to create the user
    // and then refetch the user list or add the new user to the state.
    setIsModalOpen(false);
    toast.success(`User "${data.name}" created successfully!`);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader>
        <PageTitle>User Management</PageTitle>
        <Button onClick={() => setIsModalOpen(true)}>Add User</Button>
      </PageHeader>

      <Table columns={tableColumns} data={usersData} />

      <Modal isOpen={isModalOpen} onRequestClose={() => setIsModalOpen(false)}>
        <h2>Add New User</h2>
        <UserForm onSubmit={handleAddUser} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </motion.div>
  );
};

export default AdminUserManagement;
