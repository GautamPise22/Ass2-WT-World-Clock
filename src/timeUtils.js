// Utility functions for World Clock Dashboard
// Handles time conversion, formatting and clock calculations


// Get current time for selected timezone
export function getCurrentTime(timeZone) {

    return new Date().toLocaleTimeString(
        "en-US",
        {
            timeZone: timeZone,
            hour12: false,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        }
    );

}



// Get complete date information
export function getCurrentDate(timeZone) {

    return new Date().toLocaleDateString(
        "en-US",
        {
            timeZone: timeZone,
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    );

}



// Convert time into 12 hour format
export function convertTo12Hour(time) {

    let [hour, minute, second] = time.split(":");

    hour = Number(hour);

    let period = hour >= 12 ? "PM" : "AM";

    hour = hour % 12 || 12;


    return `${String(hour).padStart(2, "0")}:${minute}:${second} ${period}`;

}



// Get the browser / device's local IANA timezone
export function getLocalTimeZone() {

    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
        return "UTC";
    }

}



// Read hour / minute / second (with millisecond precision when supported)
// for a given IANA timezone. Millisecond precision is what allows the
// analog clock hands to sweep smoothly instead of jumping once a second.
export function getZonedTimeParts(timeZone) {

    const now = new Date();
    const zone = timeZone || getLocalTimeZone();

    try {

        const formatter = new Intl.DateTimeFormat("en-US", {
            timeZone: zone,
            hour12: false,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            fractionalSecondDigits: 3
        });

        const parts = formatter.formatToParts(now).reduce((acc, part) => {
            acc[part.type] = part.value;
            return acc;
        }, {});

        return {
            hour: Number(parts.hour) % 24,
            minute: Number(parts.minute),
            second: Number(parts.second),
            ms: Number(parts.fractionalSecond || 0)
        };

    } catch {

        // Fallback for environments without fractionalSecondDigits support
        const time = getCurrentTime(zone);
        const [hour, minute, second] = time.split(":").map(Number);

        return {
            hour,
            minute,
            second,
            ms: now.getMilliseconds()
        };

    }

}



// Calculate analog clock hand rotation for a given timezone.
// Uses sub-second precision so the hands sweep smoothly (via
// requestAnimationFrame in the component) instead of ticking once a second.
export function getClockAngles(timeZone) {

    const { hour, minute, second, ms } = getZonedTimeParts(timeZone);

    const secondsFloat = second + ms / 1000;


    return {

        second:
            secondsFloat * 6,


        minute:
            minutes6(minute) + secondsFloat * 0.1,


        hour:
            (hour % 12) * 30 + minute * 0.5 + secondsFloat * (0.5 / 60)

    };

}

function minutes6(minute) {
    return minute * 6;
}



// Available default world time zones
export const defaultTimeZones = [

    {
        city: "Mumbai",
        country: "India",
        zone: "Asia/Kolkata",
        emoji: "🇮🇳"
    },

    {
        city: "London",
        country: "United Kingdom",
        zone: "Europe/London",
        emoji: "🇬🇧"
    },

    {
        city: "New York",
        country: "USA",
        zone: "America/New_York",
        emoji: "🇺🇸"
    },


    {
        city: "Tokyo",
        country: "Japan",
        zone: "Asia/Tokyo",
        emoji: "🇯🇵"
    },


    {
        city: "Sydney",
        country: "Australia",
        zone: "Australia/Sydney",
        emoji: "🇦🇺"
    },


    {
        city: "Dubai",
        country: "UAE",
        zone: "Asia/Dubai",
        emoji: "🇦🇪"
    }

];



// Curated fallback list used only if the browser doesn't support
// Intl.supportedValuesOf('timeZone') (older Safari/WebKit builds).
const FALLBACK_TIME_ZONES = [
    "UTC",
    "Pacific/Midway", "Pacific/Honolulu", "America/Anchorage",
    "America/Los_Angeles", "America/Tijuana", "America/Vancouver",
    "America/Denver", "America/Phoenix", "America/Chicago",
    "America/Mexico_City", "America/New_York", "America/Toronto",
    "America/Bogota", "America/Lima", "America/Caracas",
    "America/Santiago", "America/Sao_Paulo", "America/Argentina/Buenos_Aires",
    "Atlantic/Azores", "Europe/London", "Europe/Dublin", "Europe/Lisbon",
    "Europe/Madrid", "Europe/Paris", "Europe/Amsterdam", "Europe/Brussels",
    "Europe/Berlin", "Europe/Rome", "Europe/Zurich", "Europe/Vienna",
    "Europe/Warsaw", "Europe/Prague", "Europe/Budapest", "Europe/Athens",
    "Europe/Bucharest", "Europe/Helsinki", "Europe/Kyiv", "Europe/Istanbul",
    "Europe/Moscow", "Africa/Casablanca", "Africa/Lagos", "Africa/Cairo",
    "Africa/Johannesburg", "Africa/Nairobi", "Asia/Jerusalem", "Asia/Beirut",
    "Asia/Dubai", "Asia/Riyadh", "Asia/Tehran", "Asia/Baku", "Asia/Karachi",
    "Asia/Kolkata", "Asia/Kathmandu", "Asia/Dhaka", "Asia/Yangon",
    "Asia/Bangkok", "Asia/Jakarta", "Asia/Ho_Chi_Minh", "Asia/Shanghai",
    "Asia/Hong_Kong", "Asia/Taipei", "Asia/Singapore", "Asia/Kuala_Lumpur",
    "Asia/Manila", "Asia/Seoul", "Asia/Tokyo", "Australia/Perth",
    "Australia/Adelaide", "Australia/Darwin", "Australia/Brisbane",
    "Australia/Sydney", "Australia/Melbourne", "Pacific/Guam",
    "Pacific/Auckland", "Pacific/Fiji"
];



// All selectable IANA timezones for manual selection dropdowns.
// Uses the browser's built-in list when available for maximum accuracy,
// and falls back to a curated list of common zones otherwise.
export function getAllTimeZones() {

    try {
        if (typeof Intl.supportedValuesOf === "function") {
            const zones = Intl.supportedValuesOf("timeZone");
            if (zones && zones.length) return zones;
        }
    } catch {
        // fall through to fallback list
    }

    return FALLBACK_TIME_ZONES;

}



// Group a flat list of IANA zones by their region prefix
// (e.g. "Asia", "Europe") for friendlier <optgroup> dropdowns.
export function groupTimeZonesByRegion(zones) {

    const groups = {};

    zones.forEach((zone) => {

        const [region, ...rest] = zone.split("/");
        const label = rest.length ? region.replace(/_/g, " ") : "Other";

        if (!groups[label]) groups[label] = [];
        groups[label].push(zone);

    });

    return groups;

}



// Turn "America/Argentina/Buenos_Aires" into "Argentina / Buenos Aires"
export function formatZoneLabel(zone) {

    return zone
        .split("/")
        .slice(1)
        .join(" / ")
        .replace(/_/g, " ") || zone;

}



// Format alarm time
export function formatAlarmTime(hour, minute) {

    let h = Number(hour);

    let period = h >= 12 ? "PM" : "AM";


    h = h % 12 || 12;


    return `${String(h).padStart(2,"0")}:${String(minute).padStart(2,"0")} ${period}`;

}
