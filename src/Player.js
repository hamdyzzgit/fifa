import React from 'react';
import Card from 'react-bootstrap/Card';

// Using 'props' as the argument makes the data flow visible
const Player = (props) => {
  const goldCardStyle = {
    width: '18rem',
    background: 'linear-gradient(145deg, #f0d57d, #c5a028)',
    border: '3px solid #00ffff', // Cyan border for FUT26 theme
    borderRadius: '20px',
    margin: '10px',
    color: '#000',
    fontWeight: 'bold'
  };

  return (
    <Card style={goldCardStyle}>
      <Card.Body>
        {/* Accessing data via props */}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '2.5rem', margin: 0 }}>{props.rating}</h2>
          <span style={{ fontSize: '1.2rem' }}>{props.position}</span>
        </div>
        
        <Card.Img src={props.imageUrl} style={{ height: '180px', objectFit: 'contain' }} />
        
        <Card.Title className="text-center" style={{ fontSize: '1.5rem', textTransform: 'uppercase' }}>
          {props.name}
        </Card.Title>

        <div style={{ display: 'flex', justifyContent: 'space-around', borderTop: '1px solid rgba(0,0,0,0.2)', paddingTop: '10px' }}>
          <div>
            <p>{props.pac} PAC</p>
            <p>{props.sho} SHO</p>
            <p>{props.pas} PAS</p>
          </div>
          <div style={{ borderLeft: '1px solid rgba(0,0,0,0.2)', paddingLeft: '20px' }}>
            <p>{props.dri} DRI</p>
            <p>{props.def} DEF</p>
            <p>{props.phy} PHY</p>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

// Explicitly defining Default Props
Player.defaultProps = {
  name: "Generic Player",
  rating: 0,
  position: "N/A",
  pac: 0, sho: 0, pas: 0, dri: 0, def: 0, phy: 0,
  imageUrl: ""
};

export default Player;