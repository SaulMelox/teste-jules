import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { UploadCloud, CheckCircle } from 'lucide-react';

const PageTitle = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const UploadBox = styled(Card)`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
`;

const ResultBox = styled(Card)`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  border-color: ${({ theme }) => theme.colors.success};
`;

const AIGrading = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [isGraded, setIsGraded] = useState(false);

  const handleGrade = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setIsGraded(true);
    }, 2000); // Simulate API call
  };

  if (isGraded) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <PageTitle>AI Grading Result</PageTitle>
        <ResultBox>
          <CheckCircle size={64} color="#28A745" />
          <h2>Grading Complete!</h2>
          <p>The test has been graded and scores have been recorded.</p>
        </ResultBox>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageTitle>AI-Powered Grading</PageTitle>
      <UploadBox>
        <UploadCloud size={64} style={{ marginBottom: '16px' }} />
        <h2>Upload Completed Tests</h2>
        <p>Upload a batch of scanned tests (PDF, JPG) for automatic grading.</p>
        <Input type="file" style={{ maxWidth: '300px', margin: '16px auto' }} />
        <Button onClick={handleGrade} disabled={isUploading}>
          {isUploading ? 'Grading in Progress...' : 'Start AI Grading'}
        </Button>
      </UploadBox>
    </motion.div>
  );
};

export default AIGrading;
