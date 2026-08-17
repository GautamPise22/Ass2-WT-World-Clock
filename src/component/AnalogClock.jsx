import { useEffect, useRef, useState } from "react";
import { getClockAngles, formatZoneLabel } from "../timeUtils";
import "./AnalogClock.css";


// Clock face geometry (must match the 280px face defined in AnalogClock.css)
const FACE_RADIUS = 140;
const NUMBER_RADIUS = 108;

function numberPosition(index) {
    const angleDeg = index * 30; // 12 numbers, 30deg apart
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = FACE_RADIUS + NUMBER_RADIUS * Math.sin(angleRad);
    const y = FACE_RADIUS - NUMBER_RADIUS * Math.cos(angleRad);
    return { x, y };
}


function AnalogClock({ zone }) {

    const [angles, setAngles] = useState(() => getClockAngles(zone));
    const frameRef = useRef(null);

    // Smoothly sweep the hands using requestAnimationFrame instead of
    // jumping once a second. This removes the choppy "tick" motion and
    // avoids the visible rewind glitch a CSS transition would cause
    // when the second hand wraps from 360deg back to 0deg.
    useEffect(() => {

        const tick = () => {
            setAngles(getClockAngles(zone));
            frameRef.current = requestAnimationFrame(tick);
        };

        frameRef.current = requestAnimationFrame(tick);

        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };

    }, [zone]);



    return (

        <div className="analog-container">

            <div className="clock-face">

                {/* Minute / hour ticks */}
                {[...Array(60)].map((_, index) => (
                    <span
                        key={`tick-${index}`}
                        className={`tick ${index % 5 === 0 ? "tick-major" : "tick-minor"}`}
                        style={{ transform: `rotate(${index * 6}deg)` }}
                    />
                ))}

                {/* Clock Numbers - positioned with trig so they stay upright */}

                {
                    [...Array(12)].map((_, index) => {

                        const number = index === 0 ? 12 : index;
                        const { x, y } = numberPosition(index);

                        return (

                            <span
                                key={number}
                                className="number"
                                style={{ left: `${x}px`, top: `${y}px` }}
                            >
                                {number}
                            </span>

                        );

                    })
                }



                {/* Hour Hand */}

                <div
                    className="hand hour-hand"
                    style={{
                        transform:
                        `translateX(-50%) rotate(${angles.hour}deg)`
                    }}
                />



                {/* Minute Hand */}

                <div
                    className="hand minute-hand"
                    style={{
                        transform:
                        `translateX(-50%) rotate(${angles.minute}deg)`
                    }}
                />



                {/* Second Hand */}

                <div
                    className="hand second-hand"
                    style={{
                        transform:
                        `translateX(-50%) rotate(${angles.second}deg)`
                    }}
                />



                <div className="center-dot"></div>


            </div>


            <h5 className="clock-title">
                Live Analog Clock
            </h5>

            {zone && (
                <p className="clock-zone-label">
                    {formatZoneLabel(zone)} <span className="zone-code">({zone})</span>
                </p>
            )}


        </div>

    );

}


export default AnalogClock;
