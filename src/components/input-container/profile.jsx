import { useState } from 'react';
import checkmarkSvg from '../../assets/icons/checkmark.svg';

function Profile({ setIsEditing }) {
  const [textarea, setTextarea] = useState('');

  const handleTextareaChange = (e) => {
    setTextarea(e.target.value);
  };
  return (
    <div className="edit-container profile-container">
      <div className="edit-profile">
        <h2>Edit Profile</h2>
        <form className="form">
          <div className="description-container">
            <label htmlFor="profile" className="description">
              Professional Profile
            </label>
            <textarea
              type="textArea"
              value={textarea}
              onChange={handleTextareaChange}
              id="profile"
              placeholder="Write a professional summary or objective statement that highlights your key qualifications and career goals..."
            />
          </div>
        </form>
      </div>
      <div className="done-btn-container">
        <button className="done-btn" onClick={() => setIsEditing(false)}>
          <span>
            <img src={checkmarkSvg} alt="checkmark logo" />
          </span>
          Done
        </button>
      </div>
    </div>
  );
}

export default Profile;
