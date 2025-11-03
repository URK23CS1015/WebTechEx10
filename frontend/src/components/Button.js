import styled from 'styled-components';

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background-color: ${(props) => props.color || '#007BFF'};
  color: white;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.25s ease;

  &:hover {
    background-color: ${(props) => props.hoverColor || '#0056b3'};
  }
`;

export default Button;
