function validateTransaction(req, res, next) {
    const { amount, type, category, date } = req.body;

    if (amount == null || amount < 0) {
        const err = new Error("Amount is required and must be >= 0");
        err.statusCode = 400;
        return next(err);
    }

    if (!["credit", "debit"].includes(type)) {
        const err = new Error("Type must be either 'credit' or 'debit'");
        err.statusCode = 400;
        return next(err);
    }

    const categories = [
        "Food","Transport","Shopping","Salary","Rent",
        "Entertainment","Healthcare","Others"
    ];

    if (category && !categories.includes(category)) {
        const err = new Error("Invalid category");
        err.statusCode = 400;
        return next(err);
    }

    if (date && isNaN(Date.parse(date))) {
        return next({
            status: 400,
            message: "Date must be a valid ISO date"
        });
    }

    next();
}


export {validateTransaction}