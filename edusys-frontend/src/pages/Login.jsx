import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import useAuthStore from '../store/authStore';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';

const LoginContainer = styled.div`
  width: 100%;
  max-width: 400px;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.875rem;
  margin-top: -${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const schema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const onSubmit = (data) => {
    // This is where you would normally make an API call.
    // For this mock, we'll use the email to determine the role.
    let mockToken = '';
    if (data.email.includes('admin')) {
      mockToken = 'admin-token';
    } else if (data.email.includes('director')) {
      mockToken = 'director-token';
    } else if (data.email.includes('professor')) {
      mockToken = 'professor-token';
    }

    if (mockToken) {
      login(mockToken);
      navigate('/');
    } else {
      // Handle invalid login credentials in a real app
      alert('Invalid credentials. Try an email containing "admin", "director", or "professor".');
    }
  };

  return (
    <LoginContainer>
      <Card>
        <Title>Login to EduSys</Title>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ marginBottom: '16px' }}>
            <Input {...register('email')} placeholder="Email" />
            {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
          </div>
          <div style={{ marginBottom: '16px' }}>
            <Input {...register('password')} type="password" placeholder="Password" />
            {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
          </div>
          <Button type="submit" style={{ width: '100%' }}>Login</Button>
        </form>
      </Card>
    </LoginContainer>
  );
};

export default Login;
