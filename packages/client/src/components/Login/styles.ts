import styled from 'styled-components';

export const BackGround = styled.div`
  display: flex;
  background: url(BackGround.png);
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  height: 100vh;
  width: 100vw;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
`;

export const Title = styled.p`
  font-weight: 900;
  font-style: italic;
  color: white;
  font-size: var(--xlarge);
  text-align: center;

  @media (max-width: 810px) {
    font-size: calc(var(--xlarge) - 7rem);
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  border-radius: 15px;
  background-color: rgba(160, 77, 191, 0.2);
  box-shadow: 2px 3px 6px rgba(0, 0, 0, 0.2);
  height: 600px;
  width: 465px;
  padding: 45px;
  backdrop-filter: blur(30px) brightness(120%) opacity(108%);
`;

export const FormTitle = styled.span`
  font-weight: 900;
  color: white;
  font-size: var(--large);
`;

export const Label = styled.label`
  color: white;
  font-weight: 500;
  font-size: var(--small);
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  > * {
    margin: 25px 0;
  }
`;

export const CheckBox = styled.div`
  display: inline-block;
  margin-bottom: 20px;
  > input {
    opacity: 0;
  }
  > input + label {
    position: relative;
    padding-left: 25px;
    cursor: pointer;
    &:before {
      content: '';
      position: absolute;
      left: -5px;
      width: 16px;
      height: 16px;
      border: 2px solid white;
      background: transparent;
      border-radius: 2px;
    }
    &:after {
      content: '✔';
      position: absolute;
      left: -3px;
      background: white;
      padding-bottom: 4px;
      width: 16px;
      height: 16px;
      font-size: 16px;
      font-weight: 800;
      font-style: normal;
      color: var(--base-purple);
    }
  }
  > input:not(:checked) + label {
    &:after {
      opacity: 0;
    }
  }
`;
