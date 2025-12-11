import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --base-purple: #5F249F;
    --base-yellow: #FFCD00;
    --base-orange: #ED9B33;
    --base-red: #F91717;
    --base-green: #6CC24A;
    --base-dark-gray: #63666A;
    --base-light-gray: #D9D9D6;

    --small: 1.6rem;
    --medium: 1.8rem;
    --large: 2.4rem;
    --xlarge: 14rem;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 62.5%;
  }

  body {
    font-family: Roboto;
  }

  #root {
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  main {
    flex-grow: 1;
  }

`;

export default GlobalStyles;
