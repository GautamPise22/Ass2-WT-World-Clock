import { useEffect, useState } from "react";
import {
    getCurrentTime,
    getCurrentDate,
    convertTo12Hour,
    formatZoneLabel
} from "../timeUtils";
import TimezoneSelect from "./TimezoneSelect";


function DigitalClock({ zone, onZoneChange }) {


    const [time, setTime] = useState("");

    const [date, setDate] = useState("");

    const [is24Hour, setIs24Hour] = useState(true);



    useEffect(() => {


        const updateClock = () => {


            const currentTime =
                getCurrentTime(zone);


            setTime(
                is24Hour
                ? currentTime
                : convertTo12Hour(currentTime)
            );


            setDate(
                getCurrentDate(zone)
            );


        };



        updateClock();


        const interval =
            setInterval(updateClock,1000);



        return () =>
            clearInterval(interval);



    },[is24Hour, zone]);




    return (

        <div className="card digital-card shadow-lg h-100">


            <div className="card-body text-center d-flex flex-column">


                <h4 className="card-title mb-3">

                    Digital Clock

                </h4>



                <div className="digital-time">

                    {time}

                </div>



                <p className="digital-date">

                    {date}

                </p>


                <p className="digital-zone">
                    {formatZoneLabel(zone)} <span className="zone-code">({zone})</span>
                </p>



                <div className="digital-controls mt-auto">

                    <div className="mb-3 text-start">

                        <label htmlFor="digital-tz" className="form-label small fw-semibold text-uppercase text-muted mb-1">
                            Timezone
                        </label>

                        <TimezoneSelect
                            id="digital-tz"
                            value={zone}
                            onChange={onZoneChange}
                        />

                    </div>

                    <button

                        className="btn btn-primary format-toggle-btn"

                        onClick={() =>
                            setIs24Hour(!is24Hour)
                        }

                    >

                        Switch to {is24Hour ? "12" : "24"} Hour

                    </button>

                </div>


            </div>


        </div>

    );

}


export default DigitalClock;
