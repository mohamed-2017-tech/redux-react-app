
import './App.css';
import CreatePost from './CreatePost';
import PostList from './PostList';

function App() {

  return (
    <div className="App">
      <header className="App-header">
        <CreatePost />
        <PostList />
      </header>
    </div>
  );
}

export default App;
