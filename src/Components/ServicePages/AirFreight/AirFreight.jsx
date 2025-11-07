// import AirFreightHome from "./AirFreightHome";
// import AirFreightFeatures from "./AirFreightFeatures";
// import { AirFrieghtMap } from "./AirFrieghtMap";
// import { AirFreightBento } from "./AirFreightBento";
// import { AirFreightContact } from "./AirFreightContact";
// import { AirFreightProcess } from "./AirFreightProcess";

// const AirFreight = () => {
//   return (
//     <div>
//       <AirFreightHome />
//       <AirFreightFeatures />
//       <AirFreightBento />
//       <AirFreightProcess />
//       <AirFrieghtMap onMapLoaded={onMapLoaded} />
//       <AirFreightContact />
//     </div>
//   );
// };

// export default AirFreight;

import { useState, useEffect } from "react";
import AirFreightHome from "./AirFreightHome";
// import AirFreightFeatures from "./AirFreightFeatures";
import { AirFrieghtMap } from "./AirFrieghtMap";
// import { AirFreightBento } from "./AirFreightBento";
// import { AirFreightContact } from "./AirFreightContact";
// import { AirFreightProcess } from "./AirFreightProcess";
import { PulseLoader } from "react-spinners";

const AirFreight = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Simulate slight delay while map assets load
    const timer = setTimeout(() => setMapLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <AirFreightHome />
      {/* <AirFreightFeatures />
      <AirFreightBento />
      <AirFreightProcess /> */}

      {!mapLoaded ? (
        <div className="flex justify-center items-center py-20">
          <PulseLoader color="#0284c7" size={15} />
        </div>
      ) : (
        <AirFrieghtMap />
      )}

      {/* <AirFreightContact /> */}
    </div>
  );
};

export default AirFreight;
