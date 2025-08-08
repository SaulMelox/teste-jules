import React from 'react';
import styled from 'styled-components';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../components/Card';
import { motion } from 'framer-motion';

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ChartCard = styled(Card)`
  grid-column: span 2;
`;

const PageTitle = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

// Mock Data
const performanceData = [
  { name: 'Math', avg: 85 },
  { name: 'Science', avg: 92 },
  { name: 'History', avg: 78 },
  { name: 'English', avg: 88 },
  { name: 'Art', avg: 95 },
];

const attendanceData = [
  { name: 'Present', value: 880 },
  { name: 'Absent', value: 120 },
];

const COLORS = ['#0088FE', '#FF8042'];

const DirectorDashboard = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageTitle>Director's Dashboard</PageTitle>
      <DashboardGrid>
        <Card>
          <h3>Total Students</h3>
          <p style={{ fontSize: '2rem', fontWeight: '600' }}>1,000</p>
        </Card>
        <Card>
          <h3>Teacher-Student Ratio</h3>
          <p style={{ fontSize: '2rem', fontWeight: '600' }}>1:15</p>
        </Card>
        <Card>
          <h3>Avg. Attendance</h3>
          <p style={{ fontSize: '2rem', fontWeight: '600' }}>88%</p>
        </Card>

        <ChartCard>
          <h3>Subject Performance (Avg. Score)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="avg" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <Card>
          <h3>Overall Attendance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={attendanceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {attendanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </DashboardGrid>
    </motion.div>
  );
};

export default DirectorDashboard;
