import { useHj } from '../../context/socket';
import Header from '../Header';
import Login from '../Login';
import NewVoting from '../NewVoting';
import VoteScreen from '../Vote';
import VotingSummary from '../VotingSummary';

export default function PageController() {
  const { page, room, user, disconnect, newSessionVote } = useHj();
  const pages = {
    login: <Login />,
    newVoting: <NewVoting onSubmit={newSessionVote} />,
    votingSummary: <VotingSummary />,
    vote: <VoteScreen />,
  };
  if (page === 'login') return <Login />;

  return (
    <>
      <Header
        room={room.name}
        owner={user.id === room.owner.id}
        userName={user.name}
        onClose={disconnect}
      />
      <main>{pages[page]}</main>
    </>
  );
}
