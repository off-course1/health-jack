import GlobalStyles from './styles/global';
import { SocketProvider } from './context/socket';
import PageController from './components/PageController';
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <>
      <SocketProvider>
        <PageController />
      </SocketProvider>
      <GlobalStyles />
      <ToastContainer position="bottom-left" style={{ fontSize: '1.5rem' }} />
    </>
  );
}

export default App;
