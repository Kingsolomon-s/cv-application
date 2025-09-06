import { icons } from '../../assets/icons/icons';

function Profile({ setIsEditing, profileData, setProfileData }) {
  const handleTextareaChange = (e) => {
    setProfileData(e.target.value);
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
              value={profileData}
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
            <img src={icons.checkmark} alt="checkmark logo" />
          </span>
          Done
        </button>
      </div>
    </div>
  );
}

export default Profile;
