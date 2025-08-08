import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Card from '../components/Card';

const PageTitle = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const BuilderLayout = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const QuestionList = styled(Card)`
  width: 300px;
  flex-shrink: 0;
`;

const TestCanvas = styled(Card)`
  flex-grow: 1;
  min-height: 400px;
  border-style: dashed;
`;

const DraggableQuestion = styled(motion.div)`
  background-color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 4px;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  cursor: grab;

  &:active {
    cursor: grabbing;
  }
`;

const TestBuilder = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageTitle>Test Builder</PageTitle>
      <BuilderLayout>
        <QuestionList>
          <h3>Available Questions</h3>
          <DraggableQuestion drag>What is 2 + 2?</DraggableQuestion>
          <DraggableQuestion drag>Describe photosynthesis.</DraggableQuestion>
          <DraggableQuestion drag>Who wrote "Hamlet"?</DraggableQuestion>
        </QuestionList>
        <TestCanvas>
          <h3>Your Test</h3>
          <p>Drag questions here from the left panel.</p>
        </TestCanvas>
      </BuilderLayout>
    </motion.div>
  );
};

export default TestBuilder;
