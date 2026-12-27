export { cn } from "cn";
import {format, parseISO} from "date-fns";

export function formatPrice(amount,currency="INR"){

const value= Number(amount);

if(!value) return "Free";

return new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency,
  maximumFractionDigits: 0,
}).format(amount);
}

export function formatEventDate(dateInput){
console.log(dateInput);
  const date= parseISO(dateInput);
console.log(date);
return format(date , "E, LLL dd, yyyy");


}