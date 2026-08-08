import moment from "moment";

const currentDate = () => {
  return moment().utcOffset("-04:00");
};

const currentDateFormated = () => {
  return currentDate().format("YYYY-MM-DD");
};

const getCurrentMothRange = (): { dateInit: string; dateEnd: string } => {
  return {
    dateEnd: currentDate().format("YYYY-MM-DD"),
    dateInit: currentDate().subtract(30, "days").format("YYYY-MM-DD"),
  };
};

const getDateRangeFromCurrent = (range: number): { dateInit: string; dateEnd: string } => {
  return {
    dateEnd: currentDate().format("YYYY-MM-DD"),
    dateInit: currentDate().subtract(range, "days").format("YYYY-MM-DD"),
  };
};

const getDateRangeFromDate = (date: string, range: number, type: 'days'|'months'|'years'): { dateInit: string; dateEnd: string } => {
  const dateInit = moment(date)
  const dateEnd = moment(date).add(range, type)
  return {
    dateEnd: dateEnd.format("YYYY-MM-DD"),
    dateInit: dateInit.format("YYYY-MM-DD"),
  };
};

/*
* Return a list of dates between two dates
* @param {string} dateInit - Date in format YYYY-MM-DD
* @param {string} dateEnd - Date in format YYYY-MM-DD
* @return {string[]} - List of dates in format YYYY-MM-DD
*/
const getDateList = (dateInit: string, dateEnd: string): string[] => {

  const dateList: string[] = [];
  let dateI = moment(dateInit);
  const dateE = moment(dateEnd);

  while (dateI.isSameOrBefore(dateE)) {
    dateList.push(dateI.format("YYYY-MM-DD"));
    dateI = dateI.add(1, "days");
  }

  return dateList;
}

export default {
  currentDate,
  getCurrentMothRange,
  getDateRangeFromCurrent,
  getDateRangeFromDate,
  getDateList,
  currentDateFormated
};
