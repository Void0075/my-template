export const getDashboard = (req, res) => {
    res.json({
        username: req.user.username,
        role: req.user.role,
        message: `Welcome to the dashboard, you are logged in as ${req.user.role}`
    });
};
