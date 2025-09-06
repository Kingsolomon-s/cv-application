import { icons } from '../../assets/icons/icons';

function Template({ svg, spanPara, data, isActive, onShow, onEdit, onAdd }) {
  return (
    <div className={isActive ? 'template grid' : 'template'} onClick={onShow}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span className="img-span">
            <img src={svg} alt={`${spanPara} Logo`} />
          </span>
          <span className="para">{spanPara}</span>
        </div>
        <span className="arrow-down">
          <img src={icons.arrowDown} alt="arrow down logo" />
        </span>
      </div>
      <div className="entry-container">
        {data.map((d) => (
          <div
            key={d.id}
            className="entry"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(d.id);
            }}
          >
            {d.jobTitle || d.projectTitle || d.school || 'New Entry'}
          </div>
        ))}

        <button
          className="entry-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
        >
          <span style={{ maxWidth: '25px', height: '25px' }}>
            <img src={icons.add} alt="add logo" />
          </span>
          Add Entry
        </button>
      </div>
    </div>
  );
}

export default Template;
