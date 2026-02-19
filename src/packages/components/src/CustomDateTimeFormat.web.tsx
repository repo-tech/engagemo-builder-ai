import moment from "moment";

export const dateTimeFormat = (date: any) => {
    return date
      ? moment(date).format("DD/MM/YYYY HH:MM A")
      : undefined;
  }