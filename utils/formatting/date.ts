import {formatInTimeZone, format as formatTz} from 'date-fns-tz';


const ONE_MINUTE_IN_MILLISECONDS = 60000;
const ONE_HOUR_IN_MILLISECONDS = 3600000;
const ONE_DAY_IN_MILLISECONDS = 86400000;
const ONE_WEEK_IN_MILLISECONDS = 604800000;
const ONE_MONTH_IN_MILLISECONDS = 2592000000;
const ONE_YEAR_IN_MILLISECONDS = 31536000000;
const TWO_DAYS_IN_MILLISECONDS = 172800000;

const defaultTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone; // Get user's local timezone as default

export const changeDateFormat = (string: string, extra?: string, timezone = defaultTimezone) => {
  try {
    if (!string) {
      return '-';
    }

    const date = new Date(string);
    //  parseISO(string);

    if (isNaN(date.getTime())) {
      return '-';
    }

    let formatString = "d'th' MMM, yyyy"; // Default format
    const getSuffix = () => {
      const day = date.getDate();

      let suffix = 'th';

      if (day === 1 || day === 21 || day === 31) {
        suffix = 'st';
      } else if (day === 2 || day === 22) {
        suffix = 'nd';
      } else if (day === 3 || day === 23) {
        suffix = 'rd';
      }

      return suffix;
    };
    const suffix = getSuffix();
    switch (extra) {
      case 'add_time':
        formatString = 'MMM yyyy, h:mm a';
        break;
      case 'monthandyear':
        formatString = 'MMM, yyyy';
        break;
      case 'month,day,year-no suffix':
        formatString = 'MMM d, yyyy';
        break;
      case 'monthandtime':
        formatString = 'MMMM d, h:mm a';
        break;
      case 'monthandday':
        formatString = 'MMM dd';
        break;
      case 'mm/dd/yyyy':
        formatString = 'MM/dd/yyyy';
        break;
      case 'mm-dd-yyyy':
        formatString = 'MM-dd-yyyy';
        break;
      case 'yyyy-mm-dd':
        formatString = 'yyyy-MM-dd';
        break;
      case 'timeZone offset':
        formatString = 'dd MMM yyyy | hh:mmaaa (OOOO) ';
        break;
      case 'timeZone offset comma':
        formatString = 'dd MMM yyyy, hh:mmaaa (OOOO) ';
        break;
      case 'monthFirst':
        formatString = `MMM d'${suffix}', yyyy`;
        break;
      default:
        formatString = `d'${suffix}' MMM, yyyy`;
        break;
    }

    let formattedDate;

    if (extra === 'timeZone offset comma' || extra === 'timeZone offset') {
      const formatString =
        extra === 'timeZone offset'
          ? 'dd MMM yyyy | hh:mmaaa (OOOO)'
          : 'dd MMM yyyy, hh:mmaaa (OOOO)';
      formattedDate = formatInTimeZone(string, timezone, formatString);
    } else if (extra == 'monthandtime') {
      const preFormattedDate = formatTz(date, formatString, {
        timeZone: timezone,
      }).replace(',', ' at');
      formattedDate = preFormattedDate;
    } else {
      formattedDate = formatTz(date, formatString, {timeZone: timezone});
    }

    return formattedDate;
  } catch (err) {
    console.error('Error formatting date:', err);
    return '-';
  }
};

export const dateOrTimeAgo = (time: string, extra?: string) => {
  const timeInMilliseconds = new Date(time).getTime();
  const todayInMilliseconds = Date.now();
  const timePassed = todayInMilliseconds - timeInMilliseconds;

  if (timePassed >= ONE_YEAR_IN_MILLISECONDS) {
    return `${Math.round(timePassed / (ONE_YEAR_IN_MILLISECONDS))} year${Math.round(timePassed / ONE_YEAR_IN_MILLISECONDS) == 1 ? '' : 's'} ago`;
  }
  else if (timePassed >= ONE_MONTH_IN_MILLISECONDS) {
    return `${Math.round(timePassed / ONE_MONTH_IN_MILLISECONDS)} month${Math.round(timePassed / ONE_MONTH_IN_MILLISECONDS) == 1 ? '' : 's'} ago`;
  }
  else if (timePassed >= ONE_WEEK_IN_MILLISECONDS) {
    return `${Math.round(timePassed / ONE_WEEK_IN_MILLISECONDS)} week${Math.round(timePassed / ONE_WEEK_IN_MILLISECONDS) == 1 ? '' : 's'} ago`;
  }
  else if (timePassed >= TWO_DAYS_IN_MILLISECONDS) {
    return `${Math.round(timePassed / ONE_DAY_IN_MILLISECONDS)} day${Math.round(timePassed / ONE_DAY_IN_MILLISECONDS) == 1 ? '' : 's'} ago`;
  }
  else if (timePassed >= ONE_DAY_IN_MILLISECONDS) {
    return 'Yesterday';
  }
  else if (timePassed > ONE_HOUR_IN_MILLISECONDS) {
    const hours = timePassed / ONE_HOUR_IN_MILLISECONDS;
    return `${Math.round(hours)} hour${Math.round(hours) == 1 ? '' : 's'} ago`;
  } else if (timePassed > ONE_MINUTE_IN_MILLISECONDS) {
    const m = timePassed / ONE_MINUTE_IN_MILLISECONDS;
    return `${Math.round(m)} minute${Math.round(m) == 1 ? '' : 's'} ago`;
  } else if (timePassed < ONE_MINUTE_IN_MILLISECONDS) {
    return `now`;
  } else {
    return changeDateFormat(time, extra);
  }
};

export const dateOrTimeLeft = (time: string) => {
  const timeInMilliseconds = new Date(time).getTime();
  const todayInMilliseconds = Date.now();
  const timePassed = timeInMilliseconds - todayInMilliseconds;

  if (timePassed >= ONE_YEAR_IN_MILLISECONDS) {
    return `${Math.round(timePassed / (ONE_YEAR_IN_MILLISECONDS))} year${Math.round(timePassed / ONE_YEAR_IN_MILLISECONDS) == 1 ? '' : 's'} left`;
  }
  else if (timePassed >= ONE_MONTH_IN_MILLISECONDS) {
    return `${Math.round(timePassed / ONE_MONTH_IN_MILLISECONDS)} month${Math.round(timePassed / ONE_MONTH_IN_MILLISECONDS) == 1 ? '' : 's'} left`;
  }
  else if (timePassed >= ONE_WEEK_IN_MILLISECONDS) {
    return `${Math.round(timePassed / ONE_WEEK_IN_MILLISECONDS)} week${Math.round(timePassed / ONE_WEEK_IN_MILLISECONDS) == 1 ? '' : 's'} left`;
  }
  else if (timePassed >= ONE_DAY_IN_MILLISECONDS) {
    return `${Math.round(timePassed / ONE_DAY_IN_MILLISECONDS)} day${Math.round(timePassed / ONE_DAY_IN_MILLISECONDS) == 1 ? '' : 's'} left`;
  }
  else if (timePassed > ONE_HOUR_IN_MILLISECONDS) {
    const hours = timePassed / ONE_HOUR_IN_MILLISECONDS;
    return `${Math.round(hours)} hour${Math.round(hours) == 1 ? '' : 's'} left`;
  } else if (timePassed > ONE_MINUTE_IN_MILLISECONDS) {
    const minutes = timePassed / ONE_MINUTE_IN_MILLISECONDS;
    return `${Math.round(minutes)} minute${Math.round(minutes) == 1 ? '' : 's'} left`;
  } else {
    return "-"
  }
};
export const formatDateStringDayFirst = (numericValue: string) => {
  const day = numericValue.substr(0, 2);
  const month = numericValue.substr(2, 2);
  const year = numericValue.substr(4);

  let formattedDate = parseInt(day) >= 31 ? `31` : `${day}`;

  if (month.length > 0) {
    formattedDate += parseInt(month) >= 12 ? `/12` : `/${month}`;
  }

  if (year.length > 0) {
    formattedDate +=
      parseInt(year.slice(0, 4)) >= new Date().getFullYear()
        ? `/${new Date().getFullYear()}`
        : `/${year.slice(0, 4)}`;
  }

  return formattedDate;
};

export const formatTimeToAMPM = (time24: string) => {
  const [hourStr, minute] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';

  hour = hour % 12 || 12;

  return `${hour}:${minute}${ampm}`;
};


export const formatListingCreatedAtDate = (date?: string) => {
  if (!date) return "";
  const timePassedInMilliseconds = (new Date()).getTime() - (new Date(date)).getTime();
  const daysPassed = Math.max(1, Math.ceil(timePassedInMilliseconds / ONE_DAY_IN_MILLISECONDS));

  return `${daysPassed} Day${daysPassed > 1 ? 's' : ''}`;
}

export const formatNotificationDateTime = (date: string) => {
  try {
    const dateClass = new Date(date);
    const dateInMilliseconds = dateClass.getTime();
    const todayInMilliseconds = Date.now();
    const timePassed = todayInMilliseconds - dateInMilliseconds;

    if (timePassed >= 0 && timePassed < ONE_MINUTE_IN_MILLISECONDS) return 'now';
    else if (timePassed >= ONE_MINUTE_IN_MILLISECONDS && timePassed < ONE_HOUR_IN_MILLISECONDS) return `${Math.round(timePassed / ONE_MINUTE_IN_MILLISECONDS)} ${Math.round(timePassed / ONE_MINUTE_IN_MILLISECONDS) > 1 ? 'mins' : 'min'} ago`;
    else if (timePassed >= ONE_HOUR_IN_MILLISECONDS && timePassed < ONE_DAY_IN_MILLISECONDS) return (dateClass.getHours() < 10 ? '0' : '') + (dateClass.toLocaleTimeString().replace(/:\d\d /, ' '));
    else if (timePassed >= ONE_DAY_IN_MILLISECONDS) return changeDateFormat(date, timePassed >= ONE_YEAR_IN_MILLISECONDS ? 'month,day,year-no suffix' : "monthandday");
    else throw new Error("Could not get notifcation date");
  } catch (error) {
    console.error((error as Error).message);
    return "-";
  }
}