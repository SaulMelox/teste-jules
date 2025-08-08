import React, { Suspense } from 'react';
import styled from 'styled-components';
import { Outlet } from 'react-router-dom';
import Loader from '../components/Loader';

const LayoutContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background};
`;

const PublicLayout = () => {
  return (
    <LayoutContainer>
      <Suspense fallback={<Loader height="80vh" />}>
        <Outlet />
      </Suspense>
    </LayoutContainer>
  );
};

export default PublicLayout;
