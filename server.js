app.use(async (req, res) => {
    try {
        const url = `${MOCK_BASE_URL}${req.originalUrl}`;

        const response = await axios({
            method: req.method,
            url: url,
            data: req.body,
            headers: req.headers
        });

        res.status(response.status).json(response.data);
    } catch (error) {
        res.status(error.response?.status || 500).json({
            error: "Proxy error",
            details: error.message
        });
    }
});