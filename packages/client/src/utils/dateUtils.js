import { format as fnsFormat } from 'date-fns';

export const formatDate = (date, pattern) => {
  return date ? fnsFormat(new Date(date), pattern) : date;
};
