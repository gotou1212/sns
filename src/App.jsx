import Sidebar from "./components/Sidebar";
import Timeline from "./components/timeline/Timeline";
import Suggestion from "./components/Suggestion";
import PostModal from "./components/PostModal";
import { useLocation } from 'react-router';
import './App.css'; 

const App = () => {
  const location = useLocation();
  const isSearch = location.pathname === '/search';
  const searchQuery = isSearch ? new URLSearchParams(location.search).get('q') ?? '' : '';

  return (
    <div className="zennbu">
      <Sidebar />
      <Timeline searchQuery={searchQuery} isSearch={isSearch} />
      <Suggestion />
      <PostModal />
    
    </div>
  );
}

export default App;
