import MobileContainer from "../components/MobileContainer";
import "../styles/ProfilePage.css";
import profile from "../assets/b454fe21-628a-4409-9998-8eec20a8bb3d.png";

const ProfilePage = () => {
  return (
    <MobileContainer>
      <div className="profile-page">

        <div className="profile-header">
          <h3>Account Settings</h3>
        </div>

        <div className="profile-content">

          <div className="profile-info">

            <div className="profile-image-container">

              <img
                src={profile}
                alt="Profile"
                className="profile-image"
              />

              <div className="camera-icon">
                📷
              </div>

            </div>

            <div className="profile-details">
              <h4>Marry Doe</h4>
              <p>MarryDoe@gmail.com</p>
            </div>

          </div>

          <p className="profile-description">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
            Dolore Magna Aliquyam Erat, Sed Diam.
          </p>

        </div>

      </div>
    </MobileContainer>
  );
};

export default ProfilePage;