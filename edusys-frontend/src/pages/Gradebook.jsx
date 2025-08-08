import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const PageTitle = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background-color: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.text};
`;

const TableCell = styled.td`
  padding: ${({ theme }) => theme.spacing.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const EditableCell = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.xs};
  border: 1px solid transparent;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.background};
  }
`;

const SavingStatus = styled.div`
  text-align: right;
  margin-top: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.secondary};
  font-style: italic;
  height: 20px;
`;

// Mock Data
const initialGrades = [
  { id: 1, student: 'Alice Johnson', grade: 'A', attendance: 'Present' },
  { id: 2, student: 'Bob Williams', grade: 'B', attendance: 'Present' },
  { id: 3, student: 'Charlie Brown', grade: 'A-', attendance: 'Absent' },
];

const Gradebook = () => {
  const [grades, setGrades] = useState(initialGrades);
  const [savingStatus, setSavingStatus] = useState('All changes saved');

  useEffect(() => {
    setSavingStatus('Saving...');
    const timer = setTimeout(() => {
      // Simulate saving to the backend
      setSavingStatus('All changes saved');
    }, 1500); // Autosave delay

    return () => clearTimeout(timer);
  }, [grades]);

  const handleInputChange = (studentId, field, value) => {
    setSavingStatus('Unsaved changes');
    setGrades(prevGrades =>
      prevGrades.map(g =>
        g.id === studentId ? { ...g, [field]: value } : g
      )
    );
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageTitle>Gradebook & Attendance</PageTitle>
      <StyledTable>
        <thead>
          <tr>
            <TableCell as="th">Student</TableCell>
            <TableCell as="th">Grade</TableCell>
            <TableCell as="th">Attendance</TableCell>
          </tr>
        </thead>
        <tbody>
          {grades.map(g => (
            <tr key={g.id}>
              <TableCell>{g.student}</TableCell>
              <TableCell>
                <EditableCell
                  value={g.grade}
                  onChange={(e) => handleInputChange(g.id, 'grade', e.target.value)}
                />
              </TableCell>
              <TableCell>
                <EditableCell
                  value={g.attendance}
                  onChange={(e) => handleInputChange(g.id, 'attendance', e.target.value)}
                />
              </TableCell>
            </tr>
          ))}
        </tbody>
      </StyledTable>
      <SavingStatus>{savingStatus}</SavingStatus>
    </motion.div>
  );
};

export default Gradebook;
