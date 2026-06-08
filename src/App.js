import logo from './logo.svg';
import './App.css';
import CreatePost from './CreatePost';
import PostList from './PostList';

function App() {
  const posts = [
    { id: 1, title: 'Post 1', content: 'Content 1' },
    { id: 2, title: 'Post 2', content: 'Content 2' },
  ];
  return (
    <div className="App">
      <header className="App-header">
        <CreatePost />
        <PostList posts={posts} />
      </header>
    </div>
  );
}

export default App;
