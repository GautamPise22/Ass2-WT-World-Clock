import { useCallback, useEffect, useState } from "react";
import { formatAlarmTime } from "../timeUtils";


function Alarm() {


    const [alarms, setAlarms] = useState(
        () => {

            const saved =
            localStorage.getItem("worldClockAlarms");

            return saved
            ? JSON.parse(saved)
            : [];

        }
    );


    const [alarmTime, setAlarmTime] = useState("");

    const [alarmName, setAlarmName] = useState("");




    useEffect(()=>{


        localStorage.setItem(
            "worldClockAlarms",
            JSON.stringify(alarms)
        );


    },[alarms]);






    const triggerAlarm = useCallback((alarm)=>{


        if(
            Notification.permission === "granted"
        ){

            new Notification(
                "⏰ World Clock Alarm",
                {
                    body:
                    alarm.name ||
                    "Your alarm is ringing!"
                }
            );


        }
        else{

            alert(
                `⏰ ${alarm.name || "Alarm"}`
            );

        }



        setAlarms(prev=>

            prev.map(item=>

                item.id === alarm.id

                ?

                {
                    ...item,
                    triggered:true
                }

                :

                item

            )

        );


    },[]);




    useEffect(()=>{


        const checker = setInterval(()=>{


            const now =
            new Date();



            const current =
            `${String(now.getHours())
            .padStart(2,"0")}:${String(now.getMinutes())
            .padStart(2,"0")}`;



            alarms.forEach((alarm)=>{


                if(
                    alarm.time === current &&
                    !alarm.triggered
                ){

                    triggerAlarm(alarm);


                }


            });



        },1000);



        return ()=>
        clearInterval(checker);



    },[alarms, triggerAlarm]);






    const addAlarm = ()=>{


        if(!alarmTime)
            return;



        const newAlarm = {


            id:
            Date.now(),


            time:
            alarmTime,


            name:
            alarmName,


            triggered:false


        };



        setAlarms([

            ...alarms,

            newAlarm

        ]);



        setAlarmName("");

        setAlarmTime("");



        if(
            Notification.permission !==
            "granted"
        ){

            Notification.requestPermission();

        }


    };






    const deleteAlarm=(id)=>{


        setAlarms(

            alarms.filter(
                alarm =>
                alarm.id !== id
            )

        );


    };





    return (


        <div className="card alarm-card shadow-lg mt-4">


            <div className="card-body">


                <h3 className="mb-4">

                    ⏰ Alarm Manager

                </h3>





                <div className="row g-3">



                    <div className="col-md-5">


                        <input

                        type="time"

                        className="form-control"

                        value={alarmTime}

                        onChange={
                            e=>
                            setAlarmTime(
                                e.target.value
                            )
                        }

                        />


                    </div>





                    <div className="col-md-5">


                        <input

                        type="text"

                        className="form-control"

                        placeholder="Alarm description"

                        value={alarmName}

                        onChange={
                            e=>
                            setAlarmName(
                                e.target.value
                            )
                        }

                        />


                    </div>





                    <div className="col-md-2">


                        <button

                        className="btn btn-primary w-100"

                        onClick={addAlarm}

                        >

                            Add

                        </button>


                    </div>



                </div>





                <hr/>





                {

                alarms.length === 0

                ?

                <p className="text-muted">

                    No alarms created

                </p>


                :


                alarms.map((alarm)=>(


                    <div

                    key={alarm.id}

                    className="alert alert-info d-flex justify-content-between align-items-center"

                    >



                        <div>


                            <strong>

                                {alarm.name ||
                                "Alarm"}

                            </strong>


                            <br/>


                            {formatAlarmTime(
                                alarm.time.split(":")[0],
                                alarm.time.split(":")[1]
                            )}



                        </div>





                        <button

                        className="btn btn-danger"

                        onClick={()=>
                            deleteAlarm(
                                alarm.id
                            )
                        }

                        >

                            Delete

                        </button>



                    </div>



                ))


                }



            </div>


        </div>


    );


}



export default Alarm;