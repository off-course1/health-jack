import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  align-items: center;

  .error {
    color: red;
    font-size: var(--small);
  }
`;

export const SelectPilar = styled.div`
  display: flex;
  flex-direction: column;
  > span {
    margin: 10px 0;
    color: var(--base-dark-gray);
    font-size: var(--medium);
  }
  > div {
    display: inherit;
    flex-wrap: wrap;
    > * {
      margin: 5px;
    }
  }
`;

export const TextfieldWrapper = styled.div`
  width: 100%;
  > div {
    margin: 40px 0 10px 0;
  }
`;

export const ButtonWrapper = styled.div`
  margin-top: 190px;
`;
