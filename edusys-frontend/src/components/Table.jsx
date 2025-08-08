import React from 'react';
import styled from 'styled-components';

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background-color: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.text};
`;

const TableHead = styled.thead`
  background-color: ${({ theme }) => theme.colors.background};
`;

const TableRow = styled.tr`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: ${({ theme }) => theme.colors.background};
  }
`;

const TableHeader = styled.th`
  padding: ${({ theme }) => theme.spacing.md};
  text-align: left;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.9rem;
`;

const TableCell = styled.td`
  padding: ${({ theme }) => theme.spacing.md};
`;

const Table = ({ columns, data }) => {
  return (
    <TableWrapper>
      <StyledTable>
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableHeader key={col.accessor}>{col.Header}</TableHeader>
            ))}
          </TableRow>
        </TableHead>
        <tbody>
          {data.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {columns.map((col) => (
                <TableCell key={col.accessor}>
                  {row[col.accessor]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </tbody>
      </StyledTable>
    </TableWrapper>
  );
};

export default Table;
