export function addBusinessDays(startDate,days) {
  if (!(startDate instanceof Date)||Number.isNaN(startDate.getTime())) throw new TypeError('Некорректная начальная дата');
  if (!Number.isInteger(days)||days<0) throw new RangeError('Количество дней должно быть целым неотрицательным числом');
  const result=new Date(startDate); let added=0;
  while(added<days){ result.setDate(result.getDate()+1); const day=result.getDay(); if(day!==0&&day!==6) added++; }
  return result;
}
export function isPaymentOverdue(order,currentDate=new Date()) {
  if(!order||order.paymentMethod!=='bank_transfer'||order.paid) return false;
  return currentDate.getTime()>addBusinessDays(order.createdAt,5).getTime();
}
