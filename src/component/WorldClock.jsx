import { useEffect, useState } from "react";
import {
    getCurrentTime,
    getCurrentDate,
    defaultTimeZones,
    formatZoneLabel
} from "../timeUtils";
import TimezoneSelect from "./TimezoneSelect";



function WorldClock() {


    const [clocks, setClocks] = useState(
        defaultTimeZones
    );


    const [timeData, setTimeData] = useState({});

    const [showAddForm, setShowAddForm] = useState(false);

    const [newZone, setNewZone] = useState("Asia/Singapore");

    const [newCity, setNewCity] = useState("");



    useEffect(() => {


        const updateTimes = () => {


            const updated = {};


            clocks.forEach((clock)=>{


                updated[clock.zone] = {

                    time:
                    getCurrentTime(clock.zone),


                    date:
                    getCurrentDate(clock.zone)

                };


            });



            setTimeData(updated);


        };



        updateTimes();



        const timer =
            setInterval(
                updateTimes,
                1000
            );



        return () =>
            clearInterval(timer);



    },[clocks]);





    const removeClock = (zone)=>{


        setClocks(

            clocks.filter(
                item =>
                item.zone !== zone
            )

        );

    };






    const addClock = (e)=>{

        e.preventDefault();

        if (!newZone) return;

        const exists =
            clocks.some(
                item =>
                item.zone === newZone
            );

        if (exists) {
            setShowAddForm(false);
            return;
        }

        const city = newCity.trim() || formatZoneLabel(newZone) || newZone;

        setClocks([
            ...clocks,
            {
                city,
                country: newZone.split("/")[0].replace(/_/g, " "),
                zone: newZone,
                emoji: "🌐"
            }
        ]);

        setNewCity("");
        setShowAddForm(false);

    };




    return (


        <div className="container mt-4">


            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">


                <h3 className="section-title mb-0">

                    🌎 World Time Zones

                </h3>


                <button

                    className="btn btn-success"

                    onClick={() => setShowAddForm((s) => !s)}

                    type="button"

                >

                    {showAddForm ? "Cancel" : "+ Add Time Zone"}

                </button>


            </div>


            {showAddForm && (

                <form className="add-zone-form shadow-sm mb-4" onSubmit={addClock}>

                    <div className="row g-3 align-items-end">

                        <div className="col-md-6">

                            <label htmlFor="new-zone" className="form-label small fw-semibold text-uppercase text-muted mb-1">
                                Select any timezone
                            </label>

                            <TimezoneSelect
                                id="new-zone"
                                value={newZone}
                                onChange={setNewZone}
                            />

                        </div>

                        <div className="col-md-4">

                            <label htmlFor="new-city" className="form-label small fw-semibold text-uppercase text-muted mb-1">
                                Display name (optional)
                            </label>

                            <input
                                id="new-city"
                                type="text"
                                className="form-control"
                                placeholder="e.g. Singapore Office"
                                value={newCity}
                                onChange={(e) => setNewCity(e.target.value)}
                            />

                        </div>

                        <div className="col-md-2">

                            <button className="btn btn-primary w-100" type="submit">
                                Add
                            </button>

                        </div>

                    </div>

                </form>

            )}




            <div className="row g-4">


                {

                clocks.map((clock)=>{


                    return (

                    <div

                    className="col-md-6 col-lg-4"

                    key={clock.zone}

                    >


                    <div className="card world-card shadow h-100">


                        <div className="card-body text-center">


                            <h4>

                                {clock.emoji}

                                {" "}

                                {clock.city}

                            </h4>


                            <p className="text-muted">

                                {clock.country}

                            </p>



                            <h2 className="world-time">


                                {
                                timeData[clock.zone]
                                ?.time
                                }


                            </h2>



                            <p className="world-date">


                                {
                                timeData[clock.zone]
                                ?.date
                                }


                            </p>





                            <small className="zone-code">

                                {clock.zone}

                            </small>




                            <br/>



                            <button

                            className="btn btn-outline-danger mt-3"

                            onClick={()=>
                            removeClock(clock.zone)
                            }

                            >

                                Remove

                            </button>



                        </div>

                    </div>

                    </div>

                    );

                })

                }


            </div>


        </div>

    );


}



export default WorldClock;
