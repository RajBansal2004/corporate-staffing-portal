export const formatWorkedTime = (value = 0) => {

    const decimalHours = Number(value);

    if (isNaN(decimalHours) || decimalHours <= 0) {
        return "0m";
    }

    const hours = Math.floor(decimalHours);

    const minutes = Math.round((decimalHours - hours) * 60);

    if (hours === 0) {
        return `${minutes}m`;
    }

    if (minutes === 0) {
        return `${hours}h`;
    }

    return `${hours}h ${minutes}m`;

};