// src/UserProfile.jsx

function UserProfile() {
  // Variables for dynamic content
  const userName = "Alex Hernandez";
  const userBio = "UX Designer & Coffee Enthusiast based in Los Angeles.";
  const imageUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop";

  // Inline style objects
  const cardStyle = {
    maxWidth: '850px',
    margin: '40px auto',
    padding: '20px',
    borderRadius: '15px',
    backgroundColor: '#f7ca7c',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    textAlign: 'center',
    fontFamily: 'system-ui, sans-serif'
  };

  const imageStyle = {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid #ff5542'
  };

  return (
    <div style={cardStyle}>
      <img 
        src={imageUrl} 
        alt="Profile" 
        style={imageStyle} 
      />
      <h1 style={{ color: '#2c3e50', fontSize: '1.5rem', margin: '15px 0 5px' }}>
        {userName}
      </h1>
      <p style={{ color: '#363838', fontSize: '1rem', lineHeight: '1.4' }}>
        {userBio}
      </p>
    </div>
  );
}

export default UserProfile;