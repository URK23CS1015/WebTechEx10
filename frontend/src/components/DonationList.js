import styled from 'styled-components';

export const List = styled.ul`
  max-width: 400px;
  margin: 10px auto;
  padding: 0;
  list-style: none;
`;

export const ListItem = styled.li`
  background-color: #ffffff;
  border-radius: 8px;
  padding: 14px 18px;
  margin-bottom: 12px;
  box-shadow: 0 1px 5px rgba(0,0,0,0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
`;

export const DeleteButton = styled.button`
  background: transparent;
  color: #dc3545;
  font-weight: 700;
  border: none;
  cursor: pointer;
  font-size: 14px;
  transition: color 0.3s ease;

  &:hover {
    color: #a71d2a;
  }
`;
