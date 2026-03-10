import { Sale } from "../../../global";

export function calculateTotals(sales: Sale[]) {
    //Sum the total amount
    const total = sales.reduce((sum, sale) => sum + sale.amount, 0);

    //Calculate percentages

    const percent15 = total * 0.15;
    const percent30 = total * 0.30;
    const percent50 = total * 0.50;

    return {
        total,
        percent15,
        percent30,
        percent50,
    };
}