import './UserProfile.css';

interface UserProfileProps {
  name: string;
  email: string;
  photoUrl: string;
}

function UserProfile({ name, email, photoUrl }: UserProfileProps) {
  return (
    <div className="profile-card">
      <h2>User Profile</h2>
      <img src={photoUrl} alt="User Photo" className="photo" />
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <a href={`mailto:${email}`}>Send Email</a>
    </div>
  );
}

export default UserProfile;
