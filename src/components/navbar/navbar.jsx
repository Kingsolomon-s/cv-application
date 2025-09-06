import fileDownload from '../../assets/icons/file-download.svg';
import '../../styles/navbar.css';
function Navbar({ onDownload }) {
  return (
    <div className="nav-container">
      <nav className="navbar">
        <span className="logo">CV Builder</span>
        <button className="download-btn-nav" onClick={() => onDownload()}>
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
