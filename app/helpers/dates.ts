// const today = new Date();
const daysOfWeek = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export function formatDate(date: number | Date): string {
  const today = new Date();
  const givenDate = new Date(date);

  const isToday =
    today.getFullYear() === givenDate.getFullYear() &&
    today.getMonth() === givenDate.getMonth() &&
    today.getDate() === givenDate.getDate();

  return isToday ? 'Today' : getRelativeDate(givenDate, today);
}

function getRelativeDate(date: Date, today: Date): string {
  const passedInDate = new Date(date);
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const aWeekAgo = today;
  aWeekAgo.setDate(today.getDate() - 7);
  const newDate = new Date();
  let result = passedInDate.toLocaleDateString();
  // if the passed date is less than a week ago, return the day of the week. else return the date as a string
  if (aWeekAgo < passedInDate && passedInDate < newDate) {
    for (let i = 1; i < 6; i++) {
      newDate.setDate(passedInDate.getDate() - i);
      result =
        newDate.toLocaleDateString() === yesterday.toLocaleDateString()
          ? 'yesterday'
          : daysOfWeek[passedInDate.getDay()];
    }
  }
  return result; //
}

getRelativeDate(new Date('2024-07-29'), new Date());
