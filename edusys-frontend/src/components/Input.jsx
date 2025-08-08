import React from 'react';
import styled from 'styled-components';

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 4px;
  background-color: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.typography.body};
  transition: border-color 0.2s ease-in-out;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.primary}33; // 20% opacity
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.secondary}33; // 20% opacity
    cursor: not-allowed;
  }
`;

const Input = React.forwardRef(({ ...props }, ref) => {
  return (
    <InputWrapper>
      <StyledInput ref={ref} {...props} />
    </InputWrapper>
  );
});

export default Input;
