import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../components/Card';
import Table from '../components/Table';
import Loader from '../components/Loader';
import { motion } from 'framer-motion';

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ChartCard = styled(Card)`
  grid-column: 1 / -1; // Span full width
`;

const PageTitle = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

// Mock Data
const growthData = [
  { name: 'Jan', users: 400, schools: 24 },
  { name: 'Feb', users: 300, schools: 26 },
  { name: 'Mar', users: 600, schools: 30 },
  { name: 'Apr', users: 800, schools: 35 },
  { name: 'May', users: 700, schools: 38 },
  { name: 'Jun', users: 900, schools: 42 },
];

const activityLog = [
  { id: 1, user: 'john.doe@example.com', action: 'Created new school "North High"', timestamp: '2023-10-27 10:00:00' },
  { id: 2, user: 'jane.doe@example.com', action: 'Updated user permissions for "teacher1"', timestamp: '2023-10-27 09:45:00' },
  { id: 3, user: 'admin@edusys.com', action: 'Deleted user "testuser"', timestamp: '2023-10-27 09:30:00' },
];

const tableColumns = [
  { Header: 'User', accessor: 'user' },
  { Header: 'Action', accessor: 'action' },
  { Header: 'Timestamp', accessor: 'timestamp' },
];

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // Simulate network delay
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div>
        <PageTitle><Loader height={40} width={300} /></PageTitle>
        <DashboardGrid>
          <Card><Loader count={2} /></Card>
          <Card><Loader count={2} /></Card>
          <Card><Loader count={2} /></Card>
          <ChartCard><Loader height={300} /></ChartCard>
          <Card style={{ gridColumn: '1 / -1' }}><Loader height={150} /></Card>
        </DashboardGrid>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageTitle>Administrator Dashboard</PageTitle>
      <DashboardGrid>
        <Card>
          <h3>Total Users</h3>
          <p style={{ fontSize: '2rem', fontWeight: '600' }}>1,250</p>
        </Card>
        <Card>
          <h3>Total Schools</h3>
          <p style={{ fontSize: '2rem', fontWeight: '600' }}>42</p>
        </Card>
        <Card>
          <h3>Active Sessions</h3>
          <p style={{ fontSize: '2rem', fontWeight: '600' }}>312</p>
        </Card>

        <ChartCard>
          <h3>System Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="users" stroke="#8884d8" activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="schools" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card style={{ gridColumn: '1 / -1' }}>
            <h3>Recent Activity</h3>
            <Table columns={tableColumns} data={activityLog} />
        </Card>
      </DashboardGrid>
    </motion.div>
  );
};

export default AdminDashboard;
