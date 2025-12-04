function logger(req, res, next) {
    const time = new Date().toISOString();

    console.log(`
===========================
${time}
${req.method}  ${req.originalUrl}
Body: ${JSON.stringify(req.body)}
Params: ${JSON.stringify(req.params)}
===========================
    `);

    next();
}

export {logger}