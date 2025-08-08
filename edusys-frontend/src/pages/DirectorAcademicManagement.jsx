import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Table from '../components/Table';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const PageTitle = styled.h1``;

const SearchWrapper = styled.div`
  width: 100%;
  max-width: 300px;
`;

// Mock Data
const academicData = [
  { id: 1, student: 'Alice Johnson', class: 'Grade 5', subject: 'Math', grade: 'A' },
  { id: 2, student: 'Bob Williams', class: 'Grade 5', subject: 'Math', grade: 'B' },
  { id: 3, student: 'Charlie Brown', class: 'Grade 6', subject: 'Science', grade: 'A-' },
  { id: 4, student: 'Diana Prince', class: 'Grade 6', subject: 'Science', grade: 'C' },
];

const tableColumns = [
  { Header: 'Student', accessor: 'student' },
  { Header: 'Class', accessor: 'class' },
  { Header: 'Subject', accessor: 'subject' },
  { Header: 'Grade', accessor: 'grade' },
];

const DirectorAcademicManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const filteredData = useMemo(() => {
    if (!searchTerm) return academicData;
    return academicData.filter(item =>
      item.student.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader>
        <PageTitle>Academic Management</PageTitle>
        <div style={{ display: 'flex', gap: '16px' }}>
          <SearchWrapper>
            <Input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchWrapper>
          <Button onClick={() => setIsExportModalOpen(true)}>Export Data</Button>
        </div>
      </PageHeader>

      <Table columns={tableColumns} data={filteredData} />

      <Modal isOpen={isExportModalOpen} onRequestClose={() => setIsExportModalOpen(false)}>
        <h2>Export Data</h2>
        <p>Export options will go here (e.g., select columns, format).</p>
        <Button onClick={() => alert('Exporting!')}>Export</Button>
      </Modal>
    </motion.div>
  );
};

export default DirectorAcademicManagement;
