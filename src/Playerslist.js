import React from 'react';
import Player from './Player';
import Players from './Players';

const Playerslist = () => {
    return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {Players.map((item, index) => 
        <Player 
          key={index}
          name={item.name} 
          rating={item.rating}
          position={item.position}
          pac={item.pac}
          sho={item.sho}
          pas={item.pas}
          dri={item.dri}
          def={item.def}
          phy={item.phy}
          imageUrl={item.imageUrl}
        />
        )}
    </div>
  );
};

export default Playerslist;