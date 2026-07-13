const Task = require("../models/Task");


const getStatistics = async (req, res) => {

    try {

        const total = await Task.countDocuments({
            owner: req.user.id
        });


        const completed = await Task.countDocuments({
            owner: req.user.id,
            status: "Completed"
        });


        const pending = await Task.countDocuments({
            owner: req.user.id,
            status: "Pending"
        });


        const completionPercentage = total === 0
            ? 0
            : Math.round((completed / total) * 100);


        res.status(200).json({
            totalTasks: total,
            completedTasks: completed,
            pendingTasks: pending,
            completionPercentage: `${completionPercentage}%`
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


module.exports = {
    getStatistics
};