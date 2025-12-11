import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 200px;
  background: linear-gradient(to bottom right, #b37ece, var(--base-purple));
  box-shadow: 0px 3px 6px #00000029;
  border-radius: 15px 0px 0px 15px;
  font-size: var(--medium);
  color: white;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 25px 20px;
`;

export const FieldContainer = styled.div`
  display: flex;
  align-items: baseline;
  padding: 10px 0;
`;

export const CardValues = styled.label`
  font-size: var(--large);
  color: white;

  &:after {
    content: '✖';
    font-size: var(--medium);
    margin: 0 15px;
  }
`;
