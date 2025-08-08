import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';

const PageTitle = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const EditorToolbar = styled.div`
  background-color: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: none;
  border-radius: 4px 4px 0 0;
`;

const EditorContent = styled.div`
  background-color: ${({ theme }) => theme.colors.card};
  padding: ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 0 0 4px 4px;
  min-height: 300px;
  color: ${({ theme }) => theme.colors.text};
`;

const LessonPlans = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageTitle>Lesson Plans</PageTitle>
      <Card>
        <h3>Create/Edit Lesson Plan</h3>
        <EditorToolbar>
          <strong>B</strong> <em>I</em> <u>U</u>
        </EditorToolbar>
        <EditorContent contentEditable="true" suppressContentEditableWarning={true}>
          Start typing your lesson plan here...
        </EditorContent>
        <div style={{ marginTop: '16px', textAlign: 'right' }}>
          <Button>Save Plan</Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default LessonPlans;
