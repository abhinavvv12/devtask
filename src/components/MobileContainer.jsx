import "../styles/MobileContainer.css";

const MobileContainer = ({ children }) => {
  return (
    <div className="mobile-container">
      {children}
    </div>
  );
};

export default MobileContainer;