import Sidebar from "./components/Sidebar";
import Timeline from "./components/timeline/Timeline";
import Suggestion from "./components/Suggestion";
import PostModal from "./components/PostModal";
import { useState } from 'react';
import './App.css'; 

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="zennbu">
      <Sidebar />
      <Timeline searchQuery={searchQuery} />
      <Suggestion searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <PostModal />
    
    </div>
  );
}

export default App;
