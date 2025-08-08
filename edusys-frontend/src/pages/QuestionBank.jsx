import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Table from '../components/Table';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const PageTitle = styled.h1``;

// Mock Data
const questionsData = [
  { id: 1, question: 'What is the capital of France?', type: 'Multiple Choice' },
  { id: 2, question: 'Explain the theory of relativity.', type: 'Essay' },
  { id: 3, question: 'Solve for x: 2x + 5 = 15', type: 'Short Answer' },
];

const tableColumns = [
  { Header: 'Question', accessor: 'question' },
  { Header: 'Type', accessor: 'type' },
];

const QuestionBank = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader>
        <PageTitle>Question Bank</PageTitle>
        <Button onClick={() => setIsModalOpen(true)}>Add Question</Button>
      </PageHeader>

      <Table columns={tableColumns} data={questionsData} />

      <Modal isOpen={isModalOpen} onRequestClose={() => setIsModalOpen(false)}>
        <h2>Add New Question</h2>
        <form>
          <div style={{ marginBottom: '16px' }}>
            <label>Question Text</label>
            <Input as="textarea" rows="4" placeholder="Enter the question..." />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label>Question Type</label>
            <Input placeholder="e.g., Multiple Choice" />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label>Upload Image (optional)</label>
            <Input type="file" />
          </div>
          <Button type="submit">Save Question</Button>
        </form>
      </Modal>
    </motion.div>
  );
};

export default QuestionBank;
