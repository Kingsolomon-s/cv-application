import fileDownload from '../../assets/icons/file-download.svg';
import '../../styles/navbar.css';
function Navbar() {
  return (
    <div className="nav-container">
      <nav className="navbar">
        <span className="logo">CV Builder</span>
        <button className="download-btn">
          Download{' '}
          <span>
            <img src={fileDownload} alt="file download logo" />
          </span>
        </button>
      </nav>
    </div>
  );
}

export default Navbar;
