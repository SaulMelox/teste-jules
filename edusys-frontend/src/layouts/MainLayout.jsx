import React, { Suspense } from 'react';
import styled from 'styled-components';
import { Outlet, useNavigate, NavLink } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import Button from '../components/Button';
import Loader from '../components/Loader';

const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
`;

const Sidebar = styled.aside`
  width: 250px;
  background-color: ${({ theme }) => theme.colors.card};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  padding: ${({ theme }) => theme.spacing.md};
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex-grow: 1;
  padding: ${({ theme }) => theme.spacing.lg};
  background-color: ${({ theme }) => theme.colors.background};
`;

const Logo = styled.h2`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
`;

const StyledNavLink = styled(NavLink)`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  padding: ${({ theme }) => theme.spacing.sm};
  border-radius: 4px;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background};
  }

  &.active {
    background-color: ${({ theme }) => theme.colors.primary};
    color: white;
  }
`;

const UserInfo = styled.div`
  margin-top: auto;
  padding-top: ${({ theme }) => theme.spacing.md};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const MainLayout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <LayoutContainer>
      <Sidebar>
        <div>
          <Logo>EduSys</Logo>
          <Nav>
            {user?.role === 'Admin' && (
              <>
                <StyledNavLink to="/admin" end>Dashboard</StyledNavLink>
                <StyledNavLink to="/admin/users">Users</StyledNavLink>
              </>
            )}
            {user?.role === 'Director' && (
              <>
                <StyledNavLink to="/director" end>Dashboard</StyledNavLink>
                <StyledNavLink to="/director/academic">Academic</StyledNavLink>
              </>
            )}
            {user?.role === 'Professor' && (
              <>
                <StyledNavLink to="/professor" end>Dashboard</StyledNavLink>
                <StyledNavLink to="/professor/lessons">Lesson Plans</StyledNavLink>
                <StyledNavLink to="/professor/questions">Question Bank</StyledNavLink>
                <StyledNavLink to="/professor/tests">Test Builder</StyledNavLink>
                <StyledNavLink to="/professor/grading">AI Grading</StyledNavLink>
                <StyledNavLink to="/professor/gradebook">Gradebook</StyledNavLink>
              </>
            )}
          </Nav>
        </div>
        <UserInfo>
          {user && <p>Welcome, {user.role}!</p>}
          <Button onClick={handleLogout} variant="secondary" style={{ width: '100%' }}>
            Logout
          </Button>
        </UserInfo>
      </Sidebar>
      <MainContent>
        <Suspense fallback={<Loader height="80vh" />}>
          <Outlet />
        </Suspense>
      </MainContent>
    </LayoutContainer>
  );
};

export default MainLayout;
