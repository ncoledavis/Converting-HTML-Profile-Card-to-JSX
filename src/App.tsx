import UserProfile from './UserProfile';
import dannyPhoto from './assets/danny-devito.jpg';

function App() {
  return (
    <div>
      <UserProfile
        name="Danny DeVito"
        email="danny@devito.com"
        photoUrl={dannyPhoto}
      />
    </div>
  );
}

export default App;
