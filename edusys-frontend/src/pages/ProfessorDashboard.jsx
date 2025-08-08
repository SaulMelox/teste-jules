import React from 'react';
import styled from 'styled-components';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../components/Card';
import { motion } from 'framer-motion';
import { BookOpen, FileText, ClipboardCheck } from 'lucide-react';

const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ShortcutCard = styled(Card)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  h3 {
    margin-top: ${({ theme }) => theme.spacing.sm};
  }
`;

const PageTitle = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

// Mock Data
const performanceData = [
  { name: 'Week 1', yourAvg: 88, classAvg: 85 },
  { name: 'Week 2', yourAvg: 92, classAvg: 87 },
  { name: 'Week 3', yourAvg: 85, classAvg: 86 },
  { name: 'Week 4', yourAvg: 95, classAvg: 90 },
];

const ProfessorDashboard = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageTitle>Professor's Dashboard</PageTitle>
      <DashboardGrid>
        <ShortcutCard as={motion.div} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <BookOpen size={48} />
          <h3>Lesson Plans</h3>
        </ShortcutCard>
        <ShortcutCard as={motion.div} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <FileText size={48} />
          <h3>Question Bank</h3>
        </ShortcutCard>
        <ShortcutCard as={motion.div} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <ClipboardCheck size={48} />
          <h3>Gradebook</h3>
        </ShortcutCard>

        <Card style={{ gridColumn: '1 / -1' }}>
          <h3>Your Performance vs. Class Average</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="yourAvg" name="Your Average" stroke="#8884d8" />
              <Line type="monotone" dataKey="classAvg" name="Class Average" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </DashboardGrid>
    </motion.div>
  );
};

export default ProfessorDashboard;
