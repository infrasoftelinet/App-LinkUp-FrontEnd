import moment from 'moment'

export const formatDate = (date: string, withTime = true) => {
  const formaDate = 'DD/MM/YYYY';
  const formatTime = 'HH:mm';
  if (withTime) {
    return moment(date).format(`${formaDate} ${formatTime}`)
  }
  return moment(date).format(`${formaDate}`)
}